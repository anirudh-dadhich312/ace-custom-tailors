# Enabling Forgot-Password Email (Strapi / Render)

The forgot-password and reset-password flows are fully implemented in the
frontend and hit Strapi's built-in endpoints. The only missing piece is **email
delivery**: Strapi had no email provider, so `POST /api/auth/forgot-password`
returns `ok` but no email is sent.

This is now wired for SMTP via `@strapi/provider-email-nodemailer` in
`config/plugins.ts`. It activates automatically once the SMTP env vars below are
set on the Strapi service (Render). Until then, nothing changes and the flow
degrades gracefully (the UI tells users to contact the shop).

## 1. Add SMTP env vars on Render

In the Render dashboard → the Strapi service → **Environment**, add:

```
SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USERNAME=resend
SMTP_PASSWORD=<your RESEND_API_KEY>
EMAIL_FROM=no-reply@acecustomtailors.com
```

- We recommend **Resend** because the Next.js app already uses it. Any SMTP host
  works (SendGrid, Mailgun, Gmail SMTP, etc.) — just change the host/port/creds.
- `EMAIL_FROM` must be an address on a **domain verified in Resend**
  (`acecustomtailors.com`). An unverified sender will be rejected.
- Redeploy the service after adding the vars (Render usually redeploys on save).

## 2. Point the reset link at the frontend

The reset email must link to the frontend `/reset-password?code=...` page (that
page is already built and reads the `code` query param).

In **Strapi Admin → Settings → Users & Permissions plugin → Advanced settings**,
set **"Reset password page"** to:

```
https://ace-custom-tailors.vercel.app/reset-password
```

Strapi appends `?code=<token>` automatically. (Use your production domain if it
differs.)

## 3. Verify

1. Go to `/forgot-password`, enter a real account's email.
2. Check that the reset email arrives (check spam).
3. Click the link → `/reset-password?code=...` → set a new password → sign in.

## Notes

- The API intentionally returns the same success response for known and unknown
  emails (so it can't be used to enumerate accounts). "No email received" for a
  valid account almost always means the sender domain isn't verified or the
  reset-password page URL (step 2) wasn't set.
- Local dev: leave the SMTP vars unset — Strapi runs without the email provider.
