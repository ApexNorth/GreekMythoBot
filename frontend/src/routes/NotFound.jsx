/**
 * @module frontend/src/routes/NotFound
 * @description "Lost in Tartarus": the page for addresses the site doesn't have (FE-39).
 */

import {Link} from 'react-router-dom';
import InfoPage from '../components/InfoPage.jsx';
import tartarus from '../assets/gods/tartarus.webp';
import './NotFound.css';

/**
 * Shown for any address the site doesn't have, instead of a blank page (NFR-06).
 * Themed as Tartarus, the pit beneath the underworld. isLoggedIn adds a way back to the Pantheon.
 */
function NotFound({isLoggedIn = false}){
  return (
    <InfoPage title="Lost in Tartarus">
      <img
        className="not-found-picture"
        src={tartarus}
        alt="Tartarus, a dark primordial god of the deepest abyss"
        width="180"
        height="210"
      />
      <p>
        You&apos;ve wandered into Tartarus, the deepest pit beneath the underworld, where Zeus locked away
        the Titans. Even the gods get lost sometimes.
      </p>
      <p>
        We couldn&apos;t find that page: the address might be mistyped, or the page may have moved.
      </p>
      {/* Ways out: home for everyone, the Pantheon for players who are logged in */}
      <p className="not-found-actions">
        <Link to="/" className="not-found-button">Climb back to Olympus</Link>
        {isLoggedIn && <Link to="/travel">Or visit the Pantheon</Link>}
      </p>
    </InfoPage>
  );
}

export default NotFound;
