/**
 * Unit tests for serverReplies.js: how the chat, Quiz and Profile pages read the server's replies.
 * Each reader gets a good reply and broken ones (missing, wrong type, out of range), because
 * NFR-12 says the pages must not break on unexpected data from the server. The good replies
 * have the same shape as Alex's and Nick's routes. Run them with: npm test
 */
import {describe, test, expect} from 'vitest';
import {readFavour, readRewardGift, readMetGods, readProfile, readQuizGod} from './serverReplies.js';

describe('readFavour (GET /api/user/userRelationship)', () => {
  test('reads the favour from a normal reply', () => {
    expect(readFavour([{godName: 'Zeus', favor: 64}])).toBe(64);
  });

  test('keeps favour between 0 and 100', () => {
    expect(readFavour([{favor: 150}])).toBe(100);
    expect(readFavour([{favor: -5}])).toBe(0);
  });

  test.each([
    ['an empty list', []],
    ['nothing', null],
    ['an error message', {error: 'Something went wrong'}],
    ['a single row that isn\'t in a list', {favor: 50}],
    ['favour written as text', [{favor: '50'}]],
    ['favour that isn\'t a number', [{favor: NaN}]],
  ])('gives null for %s', (_reason, reply) => {
    expect(readFavour(reply)).toBeNull();
  });
});

describe('readRewardGift (POST /api/gift/quizReward)', () => {
  test('reads the gift from a normal reply', () => {
    // Arrange: a reply in the shape Alex's route sends
    const reply = {inserted: true, gift: {id: 3, name: 'Golden Laurel Wreath', value: 40, group: 'Regalia'}};

    // Act
    const gift = readRewardGift(reply);

    // Assert: the page only needs the name and the group
    expect(gift).toEqual({name: 'Golden Laurel Wreath', group: 'Regalia'});
  });

  test.each([
    ['the server saying it couldn\'t save the gift', {inserted: false, error: 'No gifts left'}],
    ['"inserted" written as text', {inserted: 'true', gift: {name: 'Golden Laurel Wreath'}}],
    ['no gift in the reply', {inserted: true}],
    ['a gift with no name', {inserted: true, gift: {id: 3}}],
    ['a gift name that is a number', {inserted: true, gift: {name: 42}}],
    ['nothing', null],
  ])('gives null for %s', (_reason, reply) => {
    expect(readRewardGift(reply)).toBeNull();
  });
});

describe('readMetGods', () => {
  test('reads god names, whatever the capitals', () => {
    expect(readMetGods(['Athena', 'poseidon'])).toEqual(['athena', 'poseidon']);
  });

  test('reads godIDs from the database (3 = Athena, 5 = Poseidon)', () => {
    expect(readMetGods([3, 5])).toEqual(['athena', 'poseidon']);
  });

  test('leaves out gods that don\'t exist', () => {
    expect(readMetGods(['Athena', 'Bob', 99])).toEqual(['athena']);
  });

  test('an empty list means no gods met yet', () => {
    expect(readMetGods([])).toEqual([]);
  });

  test('gives null when the server didn\'t say (the page then hides met / not met)', () => {
    expect(readMetGods(undefined)).toBeNull();
    expect(readMetGods('athena')).toBeNull();
  });
});

describe('readProfile (GET /api/user/profile)', () => {
  test('reads a normal reply', () => {
    // Arrange: a reply in the shape Alex's route sends
    const reply = {
      ok: true,
      username: 'George',
      avatar: 5,
      relationships: [{godName: 'Zeus', favor: 64}],
      gifts: [{giftID: 18, giftName: 'Golden Laurel Wreath', giftValue: 40, groupName: 'Regalia', giftCount: 1}],
      metGods: ['Athena'],
    };

    // Act
    const profile = readProfile(reply);

    // Assert
    expect(profile).toEqual({
      username: 'George',
      avatar: 'phoenix',
      levels: {zeus: 64},
      metGods: ['athena'],
      gifts: [{name: 'Golden Laurel Wreath', type: 'Regalia', value: 40}],
    });
  });

  test.each([
    ['nothing', null],
    ['ok: false', {ok: false, error: 'No such player'}],
    ['no ok at all', {username: 'George'}],
  ])('gives null for %s, so the page shows its error message', (_reason, reply) => {
    expect(readProfile(reply)).toBeNull();
  });

  test('a new player with no lists gets an empty profile instead of an error', () => {
    expect(readProfile({ok: true})).toEqual({
      username: '', avatar: 'owl', levels: {}, metGods: null, gifts: [],
    });
  });

  test('leaves out favour rows that make no sense and keeps favour between 0 and 100', () => {
    const profile = readProfile({ok: true, relationships: [
      {godName: 'Zeus', favor: 140},
      {godName: 'Athena', favor: '50'},
      {favor: 30},
      null,
    ]});
    expect(profile.levels).toEqual({zeus: 100});
  });

  test('leaves out gifts with no name and copes with a missing group or value', () => {
    const profile = readProfile({ok: true, gifts: [
      {giftName: 'Faded Papyrus Note'},
      {giftName: ''},
      {groupName: 'Regalia'},
    ]});
    expect(profile.gifts).toEqual([{name: 'Faded Papyrus Note', type: '', value: null}]);
  });

  test('a gift value written as text is left out instead of shown wrongly', () => {
    const profile = readProfile({ok: true, gifts: [{giftName: 'Cut Ruby Ring', giftValue: '18'}]});
    expect(profile.gifts[0].value).toBeNull();
  });

  test('a username that isn\'t text becomes empty, and an unknown picture becomes the owl', () => {
    const profile = readProfile({ok: true, username: 42, avatar: 9});
    expect(profile.username).toBe('');
    expect(profile.avatar).toBe('owl');
  });
});

describe('readQuizGod (quizState in a chat reply, POST /api/chat/message)', () => {
  test('reads the god whose quiz Zeus offered', () => {
    // Arrange: Nick's reply after the player picks Athena
    const reply = {message: 'Magnificent!', nextState: null, godState: 'athena', quizState: 'athena'};

    // Act
    const god = readQuizGod(reply);

    // Assert
    expect(god).toBe('athena');
  });

  test('works for a Titan and a Primordial too', () => {
    expect(readQuizGod({quizState: 'kronos'})).toBe('kronos');
    expect(readQuizGod({quizState: 'ouranos'})).toBe('ouranos');
  });

  test('copes with capitals and spaces', () => {
    expect(readQuizGod({quizState: ' Athena '})).toBe('athena');
  });

  test.each([
    ['a normal reply with no quiz', {message: 'Hello', quizState: null}],
    ['no quizState at all', {message: 'Hello'}],
    ['a god we have no quiz for', {quizState: 'bob'}],
    ['a name that would trick a plain lookup', {quizState: 'constructor'}],
    ['a number', {quizState: 3}],
    ['nothing', null],
  ])('gives null for %s, so no quiz button appears', (_reason, reply) => {
    expect(readQuizGod(reply)).toBeNull();
  });
});
