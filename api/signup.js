import { validateSignup } from '../lib/signupValidate.js';

const MAX_BODY_BYTES = 20_000;

function send(res, status, payload) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(payload);
}

function clientIp(req) {
  const header = req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || '';
  const value = Array.isArray(header) ? header[0] : String(header);
  const ip = value.split(',')[0].trim();
  return ip || null;
}

function coerceJson(body) {
  if (body == null) return null;
  if (typeof body === 'string') {
    const trimmed = body.trim();
    if (!trimmed) return {};
    if (trimmed.length > MAX_BODY_BYTES) {
      const error = new Error('payload_too_large');
      throw error;
    }
    try {
      return JSON.parse(trimmed);
    } catch {
      return null;
    }
  }
  if (typeof Buffer !== 'undefined' && Buffer.isBuffer(body)) {
    return coerceJson(body.toString('utf8'));
  }
  if (typeof body === 'object') return body;
  return null;
}

function readRaw(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('payload_too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function readJson(req) {
  if (Object.prototype.hasOwnProperty.call(req, 'body')) {
    return coerceJson(req.body);
  }
  const raw = await readRaw(req);
  return coerceJson(raw);
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

async function forwardSignup(record) {
  const target = process.env.SIGNUP_WEBHOOK_URL;
  if (!target) return;

  if (!isHttpUrl(target)) {
    console.error(JSON.stringify({ event: 'signup_webhook_invalid_url' }));
    return;
  }

  try {
    const response = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(JSON.stringify({
        event: 'signup_webhook_failed',
        status: response.status,
      }));
    }
  } catch (err) {
    console.error(JSON.stringify({
      event: 'signup_webhook_error',
      message: err instanceof Error ? err.message : 'unknown',
    }));
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  try {
    const body = await readJson(req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return send(res, 400, { ok: false, error: 'Request body must be JSON.' });
    }

    const result = validateSignup(body);
    if (!result.ok) {
      const order = ['firstName', 'phone', 'email', 'smsConsent'];
      const key = order.find((field) => result.errors[field]);
      return send(res, 400, { ok: false, error: result.errors[key] });
    }

    const record = {
      ...result.value,
      consentedAt: new Date().toISOString(),
      ip: clientIp(req),
    };

    console.log(JSON.stringify({ event: 'mih_ai_signal_signup', ...record }));
    await forwardSignup(record);
    return send(res, 200, { ok: true });
  } catch (err) {
    if (err instanceof Error && err.message === 'payload_too_large') {
      return send(res, 413, { ok: false, error: 'Request is too large.' });
    }
    console.error(JSON.stringify({
      event: 'mih_ai_signal_signup_error',
      message: err instanceof Error ? err.message : 'unknown',
    }));
    return send(res, 500, { ok: false, error: 'Something went wrong. Please try again.' });
  }
}
