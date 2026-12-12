/**
 * @module frontend/src/utils/checks
 * @description Form checks for email, username, password, date of birth and captcha, each returning an error message or ''.
 */

// Form checks for Register, Log in and Reset password, kept in one file so they can be unit tested
// (checks.test.js). Each one returns an error message to show under the box, or '' if it's fine.

/** Returns an error message for the email, or '' if it's fine. */
export function checkEmail(value){
  if (value.trim() === '') {return 'Please enter your email.';}
  // Must look like name@place.domain with no spaces
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {return "That doesn't look like an email. Try something like name@example.com.";}
  return '';
}

/** Checks a password someone is choosing (Register, Reset password) is strong enough. */
export function checkNewPassword(value){
  if (value === '') {return 'Please choose a password.';}
  if (value.length < 8) {return 'Your password needs at least 8 characters.';}
  if (!/[A-Z]/.test(value)) {return 'Add at least one capital letter (A-Z).';}
  if (!/[a-z]/.test(value)) {return 'Add at least one small letter (a-z).';}
  if (!/[^A-Za-z0-9]/.test(value)) {return 'Add at least one symbol, like ! ? . or #.';}
  return '';
}

/** Returns an error message if the two passwords are different, or '' if they match. */
export function checkConfirmPassword(password, confirmPassword){
  if (confirmPassword === '') {return 'Please type your password again.';}
  if (password !== confirmPassword) {return "The passwords don't match.";}
  return '';
}

/** Log in only checks the password isn't empty, or ''. The server checks if it's right. */
export function checkPassword(value){
  if (value === '') {return 'Please enter your password.';}
  return '';
}

/** Returns an error message for the username, or '' if it's fine. */
export function checkUsername(value){
  if (value.trim() === '') {return 'Please choose a username.';}
  if (value.length < 3 || value.length > 20) {return 'Your username needs 3 to 20 characters.';}
  if (!/^[A-Za-z0-9_]+$/.test(value)) {return 'Use only letters, numbers and _ (no spaces).';}
  return '';
}

/** Returns today's date as 'YYYY-MM-DD' (the same format a date box gives us). */
export function todayAsText(){
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Returns an error message for the date of birth ('YYYY-MM-DD'), or '' if it's fine. */
export function checkDateOfBirth(value){
  if (value === '') {return 'Please enter your date of birth.';}
  if (value > todayAsText()) {return 'That date is in the future. Check it and try again.';}
  if (value < '1900-01-01') {return 'Please check the year you were born.';}
  // Players must be 13 or older (team decision, so we don't need a parent's consent under UK rules)
  const today = todayAsText();
  const thirteenYearsAgo = (Number(today.slice(0, 4)) - 13) + today.slice(4);
  if (value > thirteenYearsAgo) {return 'Sorry, you need to be 13 or older to join The Descent.';}
  return '';
}

/** Returns an error message if the captcha is empty, or ''. The server checks if it's right. */
export function checkCaptcha(value){
  if (value.trim() === '') {return 'Please type the code you see above.';}
  return '';
}
