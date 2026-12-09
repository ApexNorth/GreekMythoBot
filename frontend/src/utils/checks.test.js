/**
 * Unit tests for the form checks in checks.js (Register, Log in, Reset password).
 * The expected messages come from FE-03 (a clear message when something is wrong) and the
 * testing log: R3 email, R4 username, R5 password rules, R6 passwords match, R7 date of birth
 * and minimum age 13, R2/L2 empty boxes. Run them with: npm test
 */
import {describe, test, expect, beforeEach, afterEach, vi} from 'vitest';
import {
  checkEmail, checkNewPassword, checkConfirmPassword, checkPassword,
  checkUsername, todayAsText, checkDateOfBirth, checkCaptcha,
} from './checks.js';

const BAD_EMAIL = "That doesn't look like an email. Try something like name@example.com.";

describe('checkEmail', () => {
  test('accepts a normal email', () => {
    expect(checkEmail('name@example.com')).toBe('');
  });

  test('accepts an email with dots in the name and the domain', () => {
    expect(checkEmail('first.last@mail.example.co.uk')).toBe('');
  });

  test('asks for an email when the box is empty', () => {
    expect(checkEmail('')).toBe('Please enter your email.');
  });

  test('treats spaces only as empty', () => {
    expect(checkEmail('   ')).toBe('Please enter your email.');
  });

  // Each of these is a different way of not looking like name@place.domain
  test.each([
    ['no @ sign', 'name.example.com'],
    ['nothing before the @', '@example.com'],
    ['no dot in the domain', 'name@example'],
    ['two @ signs', 'name@@example.com'],
    ['a space inside', 'my name@example.com'],
  ])('rejects an email with %s', (_reason, email) => {
    expect(checkEmail(email)).toBe(BAD_EMAIL);
  });
});

describe('checkNewPassword', () => {
  test('accepts a password that follows every rule', () => {
    expect(checkNewPassword('Olympus!1')).toBe('');
  });

  test('asks for a password when the box is empty', () => {
    expect(checkNewPassword('')).toBe('Please choose a password.');
  });

  // Boundary: the rule is "at least 8 characters", so 7 must fail and 8 must pass
  test('rejects 7 characters, even when the other rules are met', () => {
    expect(checkNewPassword('Abcde!f')).toBe('Your password needs at least 8 characters.');
  });

  test('accepts exactly 8 characters', () => {
    expect(checkNewPassword('Abcdef!g')).toBe('');
  });

  test('asks for a capital letter', () => {
    expect(checkNewPassword('olympus!1')).toBe('Add at least one capital letter (A-Z).');
  });

  test('asks for a small letter', () => {
    expect(checkNewPassword('OLYMPUS!1')).toBe('Add at least one small letter (a-z).');
  });

  test('asks for a symbol', () => {
    expect(checkNewPassword('Olympus12')).toBe('Add at least one symbol, like ! ? . or #.');
  });

  test('counts a space as a symbol', () => {
    expect(checkNewPassword('Mount Olympus')).toBe('');
  });

  test('gives only the first problem when several rules are broken', () => {
    // Arrange: too short AND no capital AND no symbol
    const password = 'abc';

    // Act
    const message = checkNewPassword(password);

    // Assert: the player is told about the length first
    expect(message).toBe('Your password needs at least 8 characters.');
  });
});

describe('checkConfirmPassword', () => {
  test('accepts two passwords that match', () => {
    expect(checkConfirmPassword('Olympus!1', 'Olympus!1')).toBe('');
  });

  test('asks the player to type the password again when the box is empty', () => {
    expect(checkConfirmPassword('Olympus!1', '')).toBe('Please type your password again.');
  });

  test('says when the passwords are different', () => {
    expect(checkConfirmPassword('Olympus!1', 'Olympus!2')).toBe("The passwords don't match.");
  });

  test('treats capital and small letters as different', () => {
    expect(checkConfirmPassword('Olympus!1', 'olympus!1')).toBe("The passwords don't match.");
  });
});

describe('checkPassword (Log in)', () => {
  test('asks for the password when the box is empty', () => {
    expect(checkPassword('')).toBe('Please enter your password.');
  });

  test('accepts any password that isn\'t empty, because only the server knows if it is right', () => {
    expect(checkPassword('anything')).toBe('');
  });
});

describe('checkUsername', () => {
  test('accepts letters, numbers and _', () => {
    expect(checkUsername('Hermes_1')).toBe('');
  });

  test('asks for a username when the box is empty or only has spaces', () => {
    expect(checkUsername('')).toBe('Please choose a username.');
    expect(checkUsername('   ')).toBe('Please choose a username.');
  });

  // Boundaries: the rule is 3 to 20 characters, so test just inside and just outside both ends
  test.each([
    ['2 characters', 'Ze', 'Your username needs 3 to 20 characters.'],
    ['3 characters', 'Zeu', ''],
    ['20 characters', 'a'.repeat(20), ''],
    ['21 characters', 'a'.repeat(21), 'Your username needs 3 to 20 characters.'],
  ])('%s', (_reason, username, expected) => {
    expect(checkUsername(username)).toBe(expected);
  });

  test.each([
    ['a space', 'Zeus King'],
    ['a symbol', 'Zeus!'],
    ['a letter with an accent', 'Zoë_1'],
  ])('rejects a username with %s', (_reason, username) => {
    expect(checkUsername(username)).toBe('Use only letters, numbers and _ (no spaces).');
  });
});

describe('checkCaptcha', () => {
  test('asks for the code when the box is empty or only has spaces', () => {
    expect(checkCaptcha('')).toBe('Please type the code you see above.');
    expect(checkCaptcha('  ')).toBe('Please type the code you see above.');
  });

  test('accepts any code, because the server checks if it is right', () => {
    expect(checkCaptcha('Lo2fOu')).toBe('');
  });
});

// The date checks depend on today's date, so these tests pretend today is 9 December 2026
describe('dates (today is 9 December 2026)', () => {
  beforeEach(() => {
    vi.useFakeTimers({toFake: ['Date']});
    vi.setSystemTime(new Date(2026, 11, 9, 12, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('todayAsText gives the date the way a date box does', () => {
    expect(todayAsText()).toBe('2026-12-09');
  });

  test('todayAsText adds a 0 to single-digit months and days', () => {
    // Arrange: a day in March
    vi.setSystemTime(new Date(2026, 2, 5, 12, 0));

    // Act
    const today = todayAsText();

    // Assert
    expect(today).toBe('2026-03-05');
  });

  test('asks for a date of birth when the box is empty', () => {
    expect(checkDateOfBirth('')).toBe('Please enter your date of birth.');
  });

  test('refuses a date in the future (tomorrow)', () => {
    expect(checkDateOfBirth('2026-12-10')).toBe('That date is in the future. Check it and try again.');
  });

  // Boundary: 1 January 1900 is the earliest date allowed
  test('refuses 31 December 1899', () => {
    expect(checkDateOfBirth('1899-12-31')).toBe('Please check the year you were born.');
  });

  test('accepts 1 January 1900', () => {
    expect(checkDateOfBirth('1900-01-01')).toBe('');
  });

  // Boundary: the minimum age is 13 (R7), so the day someone turns 13 is the edge
  test('accepts someone who turns 13 today', () => {
    expect(checkDateOfBirth('2013-12-09')).toBe('');
  });

  test('refuses someone who turns 13 tomorrow (still 12 today)', () => {
    expect(checkDateOfBirth('2013-12-10')).toBe('Sorry, you need to be 13 or older to join The Descent.');
  });

  test('refuses a baby born today', () => {
    expect(checkDateOfBirth('2026-12-09')).toBe('Sorry, you need to be 13 or older to join The Descent.');
  });

  test('accepts an older teenager', () => {
    expect(checkDateOfBirth('2010-05-01')).toBe('');
  });
});
