import { Footer, Header } from './components.jsx';

export default function Privacy() {
  return (
    <>
      <Header />
      <main className="legal">
        <h1>Privacy Policy</h1>
        <p className="legal-kicker">Maggio MIH, LLC · Effective December 17, 2026</p>
        <p>
          Maggio MIH, LLC ("we") operates MIH AI Signal, the twice-weekly practical AI text from Paul Maggio. This policy explains what we collect when you sign up at maggio-mih.com, how we use it, and how you can opt out.
        </p>
        <p>
          Questions: <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a>
        </p>

        <h2>What we collect</h2>
        <p>When you join MIH AI Signal, we collect:</p>
        <ul>
          <li>First name</li>
          <li>Mobile phone number</li>
          <li>Email address, if you choose to provide one</li>
          <li>The timestamp and IP address of your SMS consent</li>
        </ul>

        <h2>How we use it</h2>
        <p>
          We use this information to send MIH AI Signal texts and, if you gave us an email, to send the optional web and email archive. We also use it to record your consent and to handle STOP and HELP requests.
        </p>

        <h2>No sharing or selling of mobile information</h2>
        <p className="callout">
          No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information sharing to subcontractors in support services, such as customer service or SMS delivery, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
        </p>
        <p>We do not sell your phone number or your email.</p>

        <h2>How to opt out</h2>
        <p>
          Reply STOP to any MIH AI Signal text to cancel. You can also email <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a> and ask to be removed.
        </p>
        <p>
          Reply HELP for help, or email <a href="mailto:pmaggio@maggio-mih.com">pmaggio@maggio-mih.com</a>. Message frequency is 2 messages per week. Message and data rates may apply.
        </p>
      </main>
      <Footer />
    </>
  );
}
