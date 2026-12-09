/**
 * Shared wordmark, navigation, and footer for the archive and Wiki Explorer.
 */
import {
  CALENDAR_PATH,
  LINK_SUBMISSION_PATH,
  OFFICIAL_SIGNAL_GROUP_URL,
  SHOWCASE_SUBMISSION_PATH,
  WIKI_PATH_PREFIX,
} from "../../app/constants.js";
import RouteLink from "../../components/RouteLink.jsx";
import SovereignWordmark from "../brand/SovereignWordmark.jsx";

/** Internal destinations in the shared header, in display order. */
export const NAV_LINKS = [
  { to: WIKI_PATH_PREFIX, label: "Wiki" },
  { to: LINK_SUBMISSION_PATH, label: "Links" },
  { to: SHOWCASE_SUBMISSION_PATH, label: "Showcase" },
  { to: CALENDAR_PATH, label: "Calendar" },
];

/**
 * True when `activePath` is the nav destination or one of its sub-routes
 * (so every `/wiki/<slug>` page keeps the Wiki link marked current).
 * @param {string | undefined} activePath
 * @param {string} to
 */
export function isActiveNavPath(activePath, to) {
  if (!activePath) return false;
  return activePath === to || activePath.startsWith(`${to}/`);
}

/**
 * Renders the shared archive shell.
 * @param {{ children: import("react").ReactNode, onOpenRoute: Function, shellClassName?: string, activePath?: string }} props
 */
export default function ArchiveShell({ children, onOpenRoute, shellClassName = "", activePath }) {
  return (
    <div className={["shell", shellClassName].filter(Boolean).join(" ")}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="topbar">
        <div className="topbar-left">
          <h1 className="sr-only">Sovereign AI Club</h1>
          <RouteLink to="/" onOpenRoute={onOpenRoute} className="brand brand-link">
            <SovereignWordmark compact />
          </RouteLink>
        </div>
        <nav className="topbar-right" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <RouteLink
              key={to}
              to={to}
              onOpenRoute={onOpenRoute}
              className="topbar-link"
              aria-current={isActiveNavPath(activePath, to) ? "page" : undefined}
            >
              {label}
            </RouteLink>
          ))}
          <a href={OFFICIAL_SIGNAL_GROUP_URL} className="topbar-link" target="_blank" rel="noreferrer"
            aria-label="Join the official public Signal group">
            Signal group
          </a>
        </nav>
      </header>

      {children}

      <footer className="footer">
        <SovereignWordmark compact />
        <div className="footer-links">
          <a href={OFFICIAL_SIGNAL_GROUP_URL} target="_blank" rel="noreferrer">
            Official public Signal group
          </a>
          <a
            href="https://github.com/AustinKelsay/sovereign-ai-club"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
