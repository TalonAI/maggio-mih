import { Footer, Header } from './components.jsx';

export default function Terms() {
  return (
    <>
      <Header />
      <main className="legal">
        <h1>Terms</h1>
        <p className="legal-kicker">SMS Terms for MIH AI Signal · Effective December 17, 2026</p>
        <p>
          MIH AI Signal is a text program from Maggio MIH, LLC, written by Paul Maggio. By checking the consent box and submitting your number, you agree to these terms.
        </p>

        <h2>The program</h2>
        <p>
          MIH AI Signal sends 2 practical AI texts per week. Tuesday is for work. Friday is for personal and family. Each text is a short set of things you can read, click, or listen to.
        </p>

        <h2>Price</h2>
        <p>
          The first 50 members get a free 2-month beta. After that, MIH AI Signal is an optional $5/month. Beta members keep $5/month locked as founding members. Consent to receive texts is not a condition of any purchase.
        </p>

        <h2>Message frequency</h2>
        <p>You will receive 2 messages per week.</p>

        <h2>Message and data rates</h2>
        <p>Message and data rates may apply.</p>

        <h2>Opt out</h2>
        <p>Reply STOP to cancel. You can also email <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a>.</p>

        <h2>Help</h2>
        <p>
          Reply HELP for help, or email <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a>.
        </p>

        <h2>Carriers</h2>
        <p className="callout">Carriers are not liable for delayed or undelivered messages.</p>

        <h2>Privacy</h2>
        <p>
          We never share or sell your number or email. See the <a href="/privacy">Privacy Policy</a> for what we collect and the carrier no-sharing terms.
        </p>

        <h2>Contact</h2>
        <p>
          Maggio MIH, LLC<br />
          <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
