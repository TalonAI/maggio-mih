import { useState } from 'react';
import { Footer, Header } from './components.jsx';
import { CONSENT_TEXT, validateClient } from './lib/signupValidate.js';

const SAMPLES = [
  {
    text: '1. TRY [Personal, 2 min]: Got a confusing medical lab result, insurance EOB, or contractor quote? Snap a photo in ChatGPT and ask: "Explain this in plain English, flag anything unusual, and give me 3 questions to ask."',
    href: 'https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq',
  },
  {
    text: "2. CLICK [Work, 3 min]: Driving or walking? Tap the voice icon in ChatGPT and talk through tomorrow's priorities out loud. The transcript stays in the chat so you can drop it into your to-do list.",
    href: 'https://help.openai.com/en/articles/8400625-voice-mode-faq',
  },
  {
    text: "3. LISTEN [Work or Personal]: Upload a long report or PDF to Google's NotebookLM and generate an Audio Overview. Two AI hosts walk through it like a podcast on your commute.",
    href: 'https://support.google.com/notebooklm/answer/16212820?hl=en',
  },
];

const STEPS = [
  'Sign up with your cell.',
  'Save my contact card from the welcome text so messages show "Paul Maggio".',
  'Get two texts a week: Tuesday for work, Friday for personal and family.',
];

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">{error}</p>
      ) : null}
    </div>
  );
}

function SignupCard() {
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState('idle');

  function clearError(key) {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validateClient({ firstName, phone, email, smsConsent });
    setErrors(nextErrors);
    setFormError('');

    const firstInvalid = ['firstName', 'phone', 'email', 'smsConsent'].find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          phone,
          email,
          smsConsent: true,
          consentText: CONSENT_TEXT,
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setStatus('idle');
        setFormError(payload?.error || 'Something went wrong. Please try again.');
        return;
      }
      setStatus('done');
    } catch {
      setStatus('idle');
      setFormError('Something went wrong. Please try again.');
    }
  }

  return (
    <div className="signup-card" id="signup">
      {status === 'done' ? (
        <div className="confirm" role="status">
          <p className="confirm-title">You're in.</p>
          <p>
            You're on the beta list for MIH AI Signal. Watch for a welcome text from Paul Maggio with my contact card once our text line goes live.
          </p>
        </div>
      ) : (
        <form className="signup-form" noValidate onSubmit={onSubmit}>
          <Field id="firstName" label="First name" error={errors.firstName}>
            <input
              id="firstName"
              name="given-name"
              type="text"
              autoComplete="given-name"
              autoCapitalize="words"
              maxLength={60}
              required
              value={firstName}
              aria-invalid={errors.firstName ? 'true' : 'false'}
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              onChange={(event) => {
                setFirstName(event.target.value);
                clearError('firstName');
              }}
            />
          </Field>

          <Field id="phone" label="Cell number" error={errors.phone}>
            <input
              id="phone"
              name="tel"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={32}
              required
              placeholder="(719) 555-0142"
              value={phone}
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              onChange={(event) => {
                setPhone(event.target.value);
                clearError('phone');
              }}
            />
          </Field>

          <Field
            id="email"
            label="Email (optional, for the web/email archive)"
            error={errors.email}
          >
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={254}
              spellCheck={false}
              placeholder="name@email.com"
              value={email}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                clearError('email');
              }}
            />
          </Field>

          <div className="consent-block">
            <label className="consent" htmlFor="smsConsent">
              <input
                id="smsConsent"
                name="smsConsent"
                type="checkbox"
                checked={smsConsent}
                required
                aria-invalid={errors.smsConsent ? 'true' : 'false'}
                aria-describedby={errors.smsConsent ? 'smsConsent-error' : undefined}
                onChange={(event) => {
                  setSmsConsent(event.target.checked);
                  clearError('smsConsent');
                }}
              />
              <span>{CONSENT_TEXT}</span>
            </label>
            {errors.smsConsent ? (
              <p id="smsConsent-error" className="field-error" role="alert">{errors.smsConsent}</p>
            ) : null}
          </div>

          {formError ? <p className="field-error" role="alert">{formError}</p> : null}

          <button className="submit" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending...' : 'Send me the texts'}
          </button>
        </form>
      )}

      <p className="disclosure">
        Reply STOP to opt out, HELP for help. We never share or sell your number or email.{' '}
        <span className="disclosure-links">
          <a href="/privacy">Privacy Policy</a>
          {' · '}
          <a href="/terms">Terms</a>
        </span>
      </p>
    </div>
  );
}

function SampleIssue() {
  return (
    <div className="sample">
      <h2>See exactly what you'll get</h2>
      <p className="dek">A real sample issue, as it lands on your phone.</p>
      <article className="bubble" aria-label="Sample text from Paul Maggio">
        <p className="bubble-from">Paul Maggio | Sample | Work + Personal</p>
        <ul>
          {SAMPLES.map((item) => (
            <li key={item.href}>
              <p>{item.text}</p>
              <a href={item.href} target="_blank" rel="noopener noreferrer">{item.href}</a>
            </li>
          ))}
        </ul>
        <p className="bubble-reply">Reply with the one task you'd hand to AI this week.</p>
      </article>
    </div>
  );
}

export default function Landing() {
  return (
    <>
      <section className="hero">
        <div className="hero-base" aria-hidden="true" />
        <div className="hero-chapel" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <Header tone="overlay" />

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">MIH: MAKE IT HAPPEN</p>
            <p className="brand">MIH AI Signal</p>
            <h1>
              Practical AI.<br />
              Two texts a week.<br />
              Done in 5 minutes.
            </h1>
            <div className="lede">
              <p className="lede-lead">
                Cut through the AI noise and keep the real signal. No selling, no hype, no clickbait.
              </p>
              <p>
                Two or three quick hits, straight to your phone from Paul Maggio. Tuesday is for work. Friday is for personal and family. Click, watch or read. Done.
              </p>
            </div>
            <ul className="values">
              <li>
                <strong>No noise.</strong> Only what you can use this week.
              </li>
              <li>
                <strong>A trusted source.</strong> Only what you really need, so you don't feel left behind and don't feel like you're drinking from a firehose.
              </li>
              <li>
                <strong>From a person you know.</strong> Texts come from "Paul Maggio", saved in your contacts. Built for owners, consultants, parents, people who run things.
              </li>
            </ul>
            <p className="offer">
              Free for the first 50 people, for two months. After that, $5/month. Beta members keep $5/month locked as founding members.
            </p>
          </div>

          <div className="hero-action">
            <SignupCard />
          </div>
        </div>
      </section>

      <section className="sample-band">
        <div className="sample-grid">
          <SampleIssue />
        </div>
      </section>

      <section className="fit">
        <div className="band-inner">
          <h2>Is this for you?</h2>
          <p className="fit-lead">
            You stay sharp on AI in five minutes a week, without spending hours digging through X, YouTube, or hype newsletters.
          </p>
          <div className="fit-grid">
            <article className="fit-card">
              <h3>Who this is for</h3>
              <ul>
                <li>Capable, tech-comfortable adults who run real businesses, teams, or busy households.</li>
                <li>You already use AI (or are comfortable trying it), and you know it matters.</li>
                <li>You don't have time to track every new model, tool, or headline, and you don't want to fall behind.</li>
                <li>You want a trusted peer to filter the week down to two or three things you can use right away.</li>
              </ul>
            </article>
            <article className="fit-card fit-card-not">
              <h3>Who it's not for</h3>
              <ul>
                <li>AI hobbyists, developers, or people already reading five AI newsletters a day.</li>
                <li>Anyone chasing "make $10k/month with AI" clickbait or get-rich-quick prompts.</li>
                <li>People looking for a 45-minute lecture, a sales funnel, or a $997 course.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map((step, index) => (
              <li key={step}>
                <span className="step-num">{index + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band who">
        <div className="band-inner who-inner">
          <h2>Who's behind this</h2>
          <p className="name">Paul Maggio</p>
          <p className="creds">COO. Air Force veteran. Founder of Maggio MIH (Make It Happen).</p>
          <p>
            MIH stands for Make It Happen: find the friction, cut the noise, and move. I run my own workday on AI for meetings, research, email, and follow-ups.
          </p>
          <p>
            No hype, no clickbait, no hard sell. Just the few things that actually save time so you can make it happen in business and life. Every item is checked by me before it goes out.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
