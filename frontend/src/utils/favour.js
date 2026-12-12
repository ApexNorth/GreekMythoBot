/**
 * @module frontend/src/utils/favour
 * @description Keeps favour between 0 and 100 and saves Zeus's favour changes to the server.
 */

import { updateFavor, updateRelationship } from '../../../backend/dbquery.js';

/** Lowest and highest favour a god can have with a player. */
export const MIN_FAVOUR = 0;
export const MAX_FAVOUR = 100;

/** Keeps a favour value a whole number between 0 and 100. */
export function capFavour(value){
  return Math.round(Math.min(MAX_FAVOUR, Math.max(MIN_FAVOUR, value)));
}

/** Reads the god's current favour with the player from the server (Alex's route replies [{godName, favor}]), or null. */
async function loadCurrentFavour(userID, godID){
  const response = await fetch(`/api/user/userRelationship?userID=${userID}&godID=${godID}`);
  if (!response.ok) {return null;}
  const rows = await response.json();
  const favor = Array.isArray(rows) && rows[0] ? rows[0].favor : null;
  return Number.isFinite(favor) ? favor : null;
}

/**
 * Changes a god's favour by `change` (e.g. +5 or -3) and saves it with Alex's updateFavor route.
 * Reads the latest favour first, so a value loaded earlier on the page can't overwrite a newer one.
 * The result is always kept between 0 and 100.
 *
 * @param {number} userID - The logged in player
 * @param {number} godID - The god whose favour changes
 * @param {number} change - How much to add (negative to take away)
 * @returns {Promise<number | null>} The new favour, or null if it couldn't be loaded or saved
 */
export async function applyFavourChange(userID, godID, change){
  if (userID === null || userID === undefined || !Number.isFinite(change)) {return null;}

  const current = await loadCurrentFavour(userID, godID);
  if (current === null) {return null;}

  const favor = capFavour(current + change);
  const saved = await updateFavor({favor, userID, godID});

  return saved ? favor : null;
}
/**
 * Retrieves the player's current favour and number
 * of offerings made to a god.
 */
export async function loadRelationship(userID, godID) {
  if (userID == null) return null;

  const response = await fetch(
    `/api/user/userRelationship?userID=${userID}&godID=${godID}`
  );

  if (!response.ok) return null;

  const rows = await response.json();
  const relationship = rows[0];

  if (!relationship) return null;

  return {
    favor: relationship.favor,
    offeringsMade: relationship.offeringsMade ?? 0
  };
}
/**
 * Updates divine favour and increments the number
 * of offerings made after a gift is given.
 */
export async function applyOfferingChange(userID, godID, change) {
  const current = await loadRelationship(userID, godID);

  if (
    !current ||
    !Number.isFinite(current.favor) ||
    !Number.isInteger(current.offeringsMade) ||
    !Number.isFinite(change)
  ) {
    return null;
  }

  const favor = capFavour(current.favor + change);
  const offeringsMade = current.offeringsMade + 1;

  const saved = await updateRelationship({
    favor,
    offeringsMade,
    userID,
    godID
  });

  return saved ? { favor, offeringsMade } : null;
}