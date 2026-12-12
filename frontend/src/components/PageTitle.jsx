/**
 * @module frontend/src/components/PageTitle
 * @description Sets the browser tab's title for the page you're on (NFR-15).
 */

import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {titleForPath} from '../utils/pageTitles.js';

/** Sets the browser tab's title to match the page you're on, e.g. "Log in · The Descent". Shows nothing. */
function PageTitle(){
  const {pathname} = useLocation();

  useEffect(() => {
    document.title = titleForPath(pathname);
  }, [pathname]);

  return null;
}

export default PageTitle;
