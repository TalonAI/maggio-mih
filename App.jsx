import Landing from './Landing.jsx';
import Privacy from './Privacy.jsx';
import Terms from './Terms.jsx';
import { NotFound } from './components.jsx';

const TITLES = {
  '/': 'MIH AI Signal | Practical AI by Text from Paul Maggio',
  '/privacy': 'Privacy Policy | MIH AI Signal',
  '/terms': 'Terms | MIH AI Signal',
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const path = normalizePath(window.location.pathname);
  document.title = TITLES[path] || 'Page not found | MIH AI Signal';

  if (path === '/') return <Landing />;
  if (path === '/privacy') return <Privacy />;
  if (path === '/terms') return <Terms />;
  return <NotFound />;
}
