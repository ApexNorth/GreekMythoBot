/**
 * @module frontend/src/components/Footer
 * @description Footer on every page, with links to About, Privacy and Terms (FE-38).
 */

import {Link} from 'react-router-dom';
import './Footer.css';

/** Footer shown on every page: links to About, Privacy and Terms, and what the site is. */
function Footer(){
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="About The Descent">
        <Link to="/about">About</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
      </nav>
      <p className="footer-note">The Descent · A Bournemouth University student project, 2026</p>
    </footer>
  );
}

export default Footer;
