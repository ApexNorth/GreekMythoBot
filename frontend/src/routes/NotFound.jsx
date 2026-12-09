import {Link} from 'react-router-dom';
import InfoPage from '../components/InfoPage.jsx';

/** Shown for any address the site doesn't have, instead of a blank page (NFR-06). */
function NotFound(){
  return (
    <InfoPage title="Page not found">
      <p>
        Even the gods get lost sometimes. We couldn&apos;t find that page: the address might be mistyped, or the
        page may have moved.
      </p>
      <p><Link to="/">Go back to the homepage</Link></p>
    </InfoPage>
  );
}

export default NotFound;
