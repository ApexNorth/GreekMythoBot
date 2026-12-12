/**
 * @module frontend/src/utils/demoServer
 * @description Pretend server for trying pages without the real one.
 */

/**
 * Pretend server for trying pages without the real one (USE_FAKE_SERVER in each page).
 * It only lives in memory: refreshing the page starts it again.
 * Field names match Alex's database (godName, favor, giftName, groupName).
 * The Quiz page always uses the real server now (George, 7 Dec: everything has to match the server).
 * TODO BACKEND: not needed once every page uses the real server.
 */
import {avatars} from '../data/avatars.js';

// Demo starting point for the Profile page
const demo = {
  username: 'Demo Player',
  avatar: 0, // like user.avatar in the database: a number, 0 = owl
  favour: {Zeus: 64},
  gifts: [
    {giftName: 'Worn Copper Coin', groupName: 'Coins'},
    {giftName: 'Faded Papyrus Note', groupName: 'Scrolls'},
    {giftName: 'Smooth River Pebble', groupName: 'Stones'},
    {giftName: 'Frankincense Resin Bundle', groupName: 'Incense'},
  ],
};

/**
 * Waits like a real server (1 second unless told otherwise), then replies with makeReply(test).
 * Add ?test=offline (server can't be reached) or ?test=junk (broken reply) to the address.
 */
function reply(makeReply, wait = 1000){
  const test = new URLSearchParams(window.location.search).get('test');
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (test === 'offline') {reject(new Error('Server offline'));}
      else if (test === 'junk') {resolve('not a real reply');}
      else {resolve(makeReply(test));}
    }, wait);
  });
}

/** Pretend GET /api/profile. Add ?test=new for a player who hasn't met any gods yet. */
export function getProfile(){
  return reply((test) => ({
    ok: true,
    username: demo.username,
    avatar: test === 'new' ? 0 : demo.avatar,
    relationships: test === 'new'
      ? []
      : Object.entries(demo.favour).map(([godName, favor]) => ({godName, favor})),
    gifts: test === 'new' ? [] : [...demo.gifts],
  }));
}

/**
 * Pretend POST /api/user/changeAvatar (Alex's route): saves the picture's number (0-5).
 * Replies like the real route: {updated: true, avatar} or {updated: false, error}.
 */
export function saveAvatar(avatar){
  return reply(() => {
    if (!avatars.some((item) => item.number === avatar)) {return {updated: false, error: 'Not one of the pictures'};}
    demo.avatar = avatar;
    return {updated: true, avatar};
  }, 600);
}

/**
 * Pretend request to delete the player's account (BE-05). The real server would queue the deletion
 * and email the player when it's done. Replies {requested: true}.
 */
export function requestAccountDeletion(){
  return reply(() => ({requested: true}), 800);
}
