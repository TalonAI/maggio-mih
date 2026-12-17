# MIH AI Signal

Landing page for Paul Maggio's twice-weekly practical AI text feed. The site is a Vite + React app on Vercel. Signups post to `api/signup.js`.

## Signup capture

`POST /api/signup` checks the first name, a 10-digit US cell number, an optional email, and unchecked-by-default SMS consent. Every accepted signup is written to the Vercel function logs as structured JSON, even before a webhook is connected.

To also forward each signup to Google Sheets (Apps Script), Make, Zapier, or Kit:

1. Open the Vercel project for this site.
2. Go to Settings, then Environment Variables.
3. Add `SIGNUP_WEBHOOK_URL` with the HTTPS endpoint that should receive the signup.
4. Redeploy so the function picks up the variable.

The webhook receives:

```json
{
  "firstName": "Ada",
  "phone": "+12025550199",
  "email": "ada@example.com",
  "smsConsent": true,
  "consentText": "Yes, text me. ...",
  "consentedAt": "2026-12-17T20:00:00.000Z",
  "source": "maggio-mih.com",
  "ip": "203.0.113.4"
}
```

The function returns `{ "ok": true }` after the signup is logged. If the webhook is down, the failure is written to the logs and the signup is not discarded.

## Local development

```bash
npm ci
npm run dev
npm run build
```
