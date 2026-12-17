export const CONSENT_TEXT =
  'Yes, text me. I agree to receive recurring automated text messages from Maggio MIH (Paul Maggio) at the number above, 2 messages per week. Consent is not a condition of any purchase. Msg & data rates may apply.';

export const SOURCE = 'maggio-mih.com';

export function normalizeFirstName(value) {
  const name = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (!name || name.length > 60) return null;
  if (!/^[\p{L}][\p{L}\p{M}\s'.-]*$/u.test(name)) return null;
  return name;
}

export function normalizeUsPhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  const national = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(national)) return null;
  return `+1${national}`;
}

export function normalizeEmail(value) {
  if (value == null) return '';
  const email = String(value).trim();
  if (!email) return '';
  if (email.length > 254) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

export function validateClient(input) {
  const errors = {};
  const rawName = String(input.firstName ?? '').trim();
  if (!rawName) errors.firstName = 'First name is required.';
  else if (!normalizeFirstName(rawName)) errors.firstName = 'Use letters in your first name.';

  if (!normalizeUsPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit US cell number.';
  }

  if (normalizeEmail(input.email) === null) {
    errors.email = 'Enter a valid email, or leave it blank.';
  }

  if (input.smsConsent !== true) {
    errors.smsConsent = 'Check the box to agree to texts.';
  }

  return errors;
}

export function validateSignup(input) {
  const errors = {};
  const firstName = normalizeFirstName(input?.firstName);
  const phone = normalizeUsPhone(input?.phone);
  const email = normalizeEmail(input?.email);

  if (!firstName) errors.firstName = 'First name is required.';
  if (!phone) errors.phone = 'Enter a valid 10-digit US phone number.';
  if (email === null) errors.email = 'Enter a valid email or leave it blank.';
  if (input?.smsConsent !== true || input?.consentText !== CONSENT_TEXT) {
    errors.smsConsent = 'SMS consent is required.';
  }

  const ok = Object.keys(errors).length === 0;
  return {
    ok,
    errors,
    value: ok
      ? {
          firstName,
          phone,
          email: email || null,
          smsConsent: true,
          consentText: CONSENT_TEXT,
          source: SOURCE,
        }
      : null,
  };
}
