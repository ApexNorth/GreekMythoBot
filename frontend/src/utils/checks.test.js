/**
 * Unit tests for the form checks in checks.js (Register, Log in, Reset password).
 * The expected messages come from FE-03 (a clear message when something is wrong) and the
 * testing log (R4 email, R5 password rules, R6 passwords match). Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {checkEmail, checkNewPassword, checkConfirmPassword} from './checks.js';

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
