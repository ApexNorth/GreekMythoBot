/**
 * @module frontend/src/utils/serverReplies
 * @description Reads the server's replies safely, so odd or broken data never breaks a page (NFR-12).
 */

// Turns the server's replies into what the chat, Quiz and Profile pages show. Anything missing, the wrong
// type or out of range is left out or replaced, so a strange reply can't break a page (NFR-12).
// Kept in one file so they can be unit tested (serverReplies.test.js).
import godIds from '../data/godIds.js';
import {avatarFromNumber} from '../data/avatars.js';
import quizzes from '../data/quizzes.js';

/** Zeus's favour from the server's reply, kept between 0 and 100, or null if it isn't a number (NFR-12). */
export function readFavour(reply){
  const value = Array.isArray(reply) && reply[0] ? reply[0].favor : null;
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : null;
}

/**
 * The god whose quiz Zeus offered in a chat reply (Nick's quizState, e.g. 'athena'), or null if
 * there isn't one or we have no quiz for that god, so the chat never shows a broken quiz link.
 */
export function readQuizGod(reply){
  if (!reply || typeof reply.quizState !== 'string') {return null;}
  const god = reply.quizState.trim().toLowerCase();
  return Object.hasOwn(quizzes, god) ? god : null;
}

/** The gift from the server's reward reply, or null if the reply doesn't make sense (NFR-12). */
export function readRewardGift(reply){
  if (!reply || reply.inserted !== true || !reply.gift || typeof reply.gift.name !== 'string') {return null;}
  return {name: reply.gift.name, group: reply.gift.group};
}

/**
 * The gods the player has met: the ones whose picture appeared while Zeus talked about them.
 * Accepts names ('Athena' / 'athena') or godIDs (3). Returns a list of lowercase names, or null if the server didn't say.
 * TODO BACKEND: the profile reply needs metGods (Nick, agreed 7 Dec); until then the page doesn't show met / not met.
 */
export function readMetGods(list){
  if (!Array.isArray(list)) {return null;}
  const names = Object.keys(godIds);
  return list
    .map((item) => (typeof item === 'number' ? names.find((name) => godIds[name] === item) : String(item).toLowerCase()))
    .filter((name) => names.includes(name));
}

/** Turns the server's reply into the profile the page shows, or null if the reply doesn't make sense (NFR-12). */
export function readProfile(reply){
  if (!reply || reply.ok !== true) {return null;}

  // Keep only relationships that have a god name and a number, kept between 0 and 100
  const levels = {};
  if (Array.isArray(reply.relationships)){
    reply.relationships.forEach((item) => {
      if (item && typeof item.godName === 'string' && Number.isFinite(item.favor)){
        levels[item.godName.toLowerCase()] = Math.min(100, Math.max(0, item.favor));
      }
    });
  }

  // Keep only gifts that have a name (giftName, groupName and giftValue come from the database)
  const gifts = Array.isArray(reply.gifts)
    ? reply.gifts
      .filter((gift) => gift && typeof gift.giftName === 'string' && gift.giftName !== '')
      .map((gift) => ({
        name: gift.giftName,
        type: typeof gift.groupName === 'string' ? gift.groupName : '',
        value: Number.isFinite(gift.giftValue) ? gift.giftValue : null,
      }))
    : [];

  return {
    username: typeof reply.username === 'string' ? reply.username : '',
    avatar: avatarFromNumber(reply.avatar),
    levels,
    metGods: readMetGods(reply.metGods),
    gifts,
  };
}
