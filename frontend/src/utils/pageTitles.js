/**
 * @module frontend/src/utils/pageTitles
 * @description Works out the browser tab title for every page address (NFR-15).
 */

// The browser tab's title for each page, e.g. "Log in · The Descent" (WCAG 2.4.2: every page has a title
// that says what it is, which also helps people with several tabs open and screen reader users).
import quizzes from '../data/quizzes.js';

export const SITE_NAME = 'The Descent';

// Pages with a fixed address
const fixedTitles = {
  '/registration': 'Sign up',
  '/login': 'Log in',
  '/forgot-password': 'Forgot password',
  '/reset-password': 'Choose a new password',
  '/about': 'About',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms of Use',
  '/travel': 'The Pantheon',
  '/profile': 'Your profile',
  '/chat': 'Chat',
};

/** A god's name from the address, e.g. 'zeus' -> 'Zeus', or null if there is no such god. */
function godName(id){
  const key = String(id).toLowerCase();
  if (!Object.hasOwn(quizzes, key)) {return null;}
  return key.charAt(0).toUpperCase() + key.slice(1);
}

/** The page's name for an address, e.g. '/quiz/zeus' -> "Zeus's quiz". Unknown addresses give 'Page not found'. */
export function pageName(pathname){
  const path = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (path === '/') {return null;}
  if (Object.hasOwn(fixedTitles, path)) {return fixedTitles[path];}
  const [, section, id, extra] = path.split('/');
  const name = extra === undefined ? godName(id) : null;
  if (name && section === 'chat') {return `${name}'s chat`;}
  if (name && section === 'quiz') {return `${name}'s quiz`;}
  if (name && section === 'god') {return name;}
  return 'Page not found';
}

/** The full tab title, e.g. "Log in · The Descent". The homepage is just "The Descent". */
export function titleForPath(pathname){
  const name = pageName(pathname);
  return name ? `${name} · ${SITE_NAME}` : SITE_NAME;
}
