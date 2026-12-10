/**
 * Unit tests for pageTitles.js: every page gets a tab title that says what it is (WCAG 2.4.2),
 * gods' pages use the god's name, and odd addresses never give a strange title. Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {titleForPath, pageName, SITE_NAME} from './pageTitles.js';

describe('titleForPath', () => {
  test('the homepage is just the site name', () => {
    expect(titleForPath('/')).toBe('The Descent');
  });

  test.each([
    ['/registration', 'Sign up · The Descent'],
    ['/login', 'Log in · The Descent'],
    ['/forgot-password', 'Forgot password · The Descent'],
    ['/reset-password', 'Choose a new password · The Descent'],
    ['/about', 'About · The Descent'],
    ['/privacy', 'Privacy Policy · The Descent'],
    ['/terms', 'Terms of Use · The Descent'],
    ['/travel', 'The Pantheon · The Descent'],
    ['/profile', 'Your profile · The Descent'],
  ])('%s is "%s"', (path, title) => {
    expect(titleForPath(path)).toBe(title);
  });

  test.each([
    ['/chat/zeus', "Zeus's chat · The Descent"],
    ['/quiz/athena', "Athena's quiz · The Descent"],
    ['/god/kronos', 'Kronos · The Descent'],
  ])('a god page: %s is "%s"', (path, title) => {
    expect(titleForPath(path)).toBe(title);
  });

  test('every page title ends with the site name', () => {
    expect(titleForPath('/quiz/nyx').endsWith(` · ${SITE_NAME}`)).toBe(true);
  });
});

describe('pageName with unusual addresses', () => {
  test('a slash on the end makes no difference', () => {
    expect(pageName('/login/')).toBe('Log in');
  });

  test('capital letters in a god name still work', () => {
    expect(pageName('/quiz/ZEUS')).toBe("Zeus's quiz");
  });

  // Addresses the site doesn't have must say so, not show a made-up god
  test.each(['/quiz/batman', '/god/', '/chat/zeus/extra', '/nothing-here', '/god/constructor'])('%s is "Page not found"', (path) => {
    expect(pageName(path)).toBe('Page not found');
  });

  test('no address at all is the homepage', () => {
    expect(pageName(undefined)).toBe(null);
    expect(pageName('')).toBe(null);
  });
});
