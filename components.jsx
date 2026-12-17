export function Header({ tone = 'solid' }) {
  return (
    <header className={tone === 'overlay' ? 'topbar topbar-overlay' : 'topbar'}>
      <div className="topbar-inner">
        <a className="logo" href="/">MIH AI Signal</a>
        <a className="topbar-link" href="/#signup">Get the texts</a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>Maggio MIH, LLC</span>
        <span className="dot" aria-hidden="true">·</span>
        <a href="/privacy">Privacy Policy</a>
        <span className="dot" aria-hidden="true">·</span>
        <a href="/terms">Terms</a>
        <span className="dot" aria-hidden="true">·</span>
        <span>Reply STOP to opt out.</span>
      </div>
    </footer>
  );
}

export function NotFound() {
  return (
    <>
      <Header />
      <main className="legal">
        <h1>Page not found</h1>
        <p>That address is not part of MIH AI Signal.</p>
        <p><a href="/">Go to the signup page</a></p>
      </main>
      <Footer />
    </>
  );
}
