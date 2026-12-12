/**
 * @module frontend/src/components/InfoPage
 * @description Layout for the reading pages (About, Privacy, Terms, Page not found).
 */

import {useEffect} from 'react';
import CardCorners from './CardCorners.jsx';
import GoldDivider from './GoldDivider.jsx';
import './InfoPage.css';

/**
 * Layout for the reading pages (About, Privacy, Terms, Page not found): one navy card with a gold title
 * on top of Mount Olympus. updated = the "Last updated" date, shown under the title if given.
 */
function InfoPage({title, updated = '', children}){
  // A link in the footer is at the bottom of the page, so start the new page at the top
  // (straight away: the homepage's smooth scrolling would otherwise glide up slowly)
  useEffect(() => {
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }, [title]);

  return (
    <main id="main" className="info-page">
      <article className="info-card">
        <CardCorners/>
        <h1>{title}</h1>
        <GoldDivider/>
        {updated && <p className="info-updated">Last updated: {updated}</p>}
        {children}
      </article>
    </main>
  );
}

export default InfoPage;
