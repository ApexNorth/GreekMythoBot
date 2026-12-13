/**
 * @module backend/db
 * @description Contains all the SQL queries for the database.
 */

const path = require('path');
const Database = require('better-sqlite3');
//const db = new Database('./chatbot.db') //Enter database name.


const dbPath = path.join(__dirname, 'chatbot.db');
const db = new Database(dbPath, { fileMustExist: true });

//const dbPath = path.join(__dirname, 'chatbot.db');
console.log(dbPath);

/** Holds all the queries related to the user. */
const user = {
  userEmail: db.prepare(`
  SELECT EXISTS(
    SELECT 1 FROM user WHERE userEmail = ?
) AS matched;
`),
  userInfo: db.prepare(`
SELECT userID, username, avatar, userPassword
FROM user
WHERE userEmail = ?;
`),
  getUserPassword: db.prepare(`
SELECT userPassword
FROM user
WHERE userID = ?;
`),
  addUser: db.prepare(`
INSERT INTO user (username, userPassword, userEmail, dateOfBirth, created) VALUES
(?, ?, ?, ?, ?);
`),
  addRelationships: db.prepare(`
INSERT INTO userRelationship (userID, godID, favor)
SELECT ?, godID, 80 FROM god;
`),
  updateFavor: db.prepare(`
UPDATE userRelationship SET favor = MAX(0, MIN(100, ?)) WHERE userID = ? AND godID = ?;
`),
  updateOfferingsMade: db.prepare(`  
UPDATE userRelationship SET offeringsMade = ? WHERE userID = ? AND godID = ?;
`),
  userRelationship: db.prepare(`
SELECT godName, favor, offeringsMade
FROM userRelationship AS ur
JOIN god AS g
ON g.godID = ur.godID
WHERE ur.userID = ? AND ur.godID = ?;
`),
  userRelationships: db.prepare(`
SELECT godName, favor, offeringsMade
FROM userRelationship AS ur
JOIN god as g
ON g.godID = ur.godID
WHERE ur.userID = ?;
`),
  updateRelationship: db.prepare(`
UPDATE userRelationship SET favor = MAX(0, MIN(100, ?)), offeringsMade = ?
WHERE userID = ? AND godID = ?;
`),
  userProfile: db.prepare(`
SELECT g.giftID, g.giftName, CAST(g.giftValue AS INTEGER) AS giftValue, gg.groupName, COUNT(*) AS giftCount
FROM profile AS p
JOIN gifts AS g ON g.giftID = p.giftID
JOIN giftGroup AS gg ON gg.groupID = g.giftGroupID
WHERE p.userID = ?
GROUP BY g.giftID, g.giftName, gg.groupName
ORDER BY g.giftName;
`),
  userFullProfile: db.prepare(`
SELECT g.giftName, god.godName, ur.favor
FROM profile AS p
JOIN gifts AS g
ON g.giftID = p.giftID
JOIN userRelationship AS ur
ON ur.userID = p.userID
JOIN god
ON god.godID = ur.godID
WHERE p.userID = ?;
`),
  userHistory: db.prepare(`
SELECT sender, message, timestamp
FROM chatHistory AS ch
WHERE userID = ? AND godID = ?;
`),
  addMessage: db.prepare(`
INSERT INTO chatHistory (sender, message, timestamp, userID, godID)
VALUES (? , ? , ? , ? , ?);
`),
  changeUsername: db.prepare(`
UPDATE user SET username = ?
WHERE userID = ? AND userPassword = ?;
`),
  changeEmail: db.prepare(`
UPDATE user SET userEmail = ?
WHERE userID = ? AND userPassword = ?;
`),
  changePassword: db.prepare(`
UPDATE user SET userPassword = ?
WHERE userID = ? AND userPassword = ?;
`),
  changeAvatar: db.prepare(`
UPDATE user SET avatar = ? WHERE userID = ?
`),
  getUser: db.prepare(`
SELECT username, dateOfBirth, avatar
FROM user
WHERE userID = ?;
`),
  getConversationHistory: db.prepare(`
SELECT sender AS role, message AS content
FROM chatHistory
WHERE userID = ? AND godID = ?
ORDER BY messageID DESC
LIMIT 10;
`),
  deleteChats: db.prepare(`
DELETE FROM chatHistory WHERE userID = ?;
`),
  deleteRelationships: db.prepare(`
    DELETE FROM userRelationship WHERE userID = ?;
`),
  deleteGifts: db.prepare(`
DELETE FROM profile WHERE userID = ?;
`),
  deleteUserRow: db.prepare(`
    DELETE FROM user WHERE userID = ?;
`),
};

/**
 * Wrapper function, creates a new user and adds 
 * relationship levels with all gods
 */
user.createUser = db.transaction((username, pass, email, dob, date) => {
  const result = user.addUser.run(username, pass, email, dob, date);
  user.addRelationships.run(result.lastInsertRowid);
  return result;
});

/**
 * Wrapper function, deletes user and all details
 * from database
 */
user.deleteUser = db.transaction((userID) => {
  user.deleteChats.run(userID);
  user.deleteRelationships.run(userID);
  user.deleteGifts.run(userID);
  return user.deleteUserRow.run(userID);
});

/** Holds the queries related to the gods.*/
const god = {
  godNames: db.prepare(`
SELECT godName
FROM god;
`),
  godInfo: db.prepare(`
SELECT godID, godName, godDesc, godPersonality, godDomain, godTolerance, groupName 
FROM god
JOIN giftGroup AS gg
ON gg.groupID = god.giftGroupID;
`),
  getGod: db.prepare(`
SELECT godID, godName, godDesc, godPersonality, godDomain, godTolerance, groupName 
FROM god
JOIN giftGroup AS gg
ON gg.groupID = god.giftGroupID
WHERE god.godID = ?;
`)
}

/** Holds all the queries related to the gifts.*/
const gift = {
  gifts: db.prepare(`
SELECT g.giftName, g.giftValue, gg.groupName 
FROM gifts AS g
JOIN giftGroup AS gg
ON gg.groupID = g.giftGroupID
`),
  gift: db.prepare(`
SELECT g.giftName, g.giftValue, gg.groupName 
FROM gifts AS g
JOIN giftGroup AS gg
ON gg.groupID = g.giftGroupID
WHERE giftID = ?;
`),
  giftGroups: db.prepare(`
SELECT groupName
FROM giftGroup;
`),
  giftGroup: db.prepare(`
SELECT groupName
FROM giftGroup
WHERE groupID = ?;
`),
  addGift: db.prepare(`
INSERT INTO profile VALUES
(?, ?)
`),
  randomGift: db.prepare(`
SELECT g.giftID, g.giftName, CAST(g.giftValue AS INTEGER) AS giftValue, gg.groupName
FROM gifts AS g
JOIN giftGroup AS gg
ON gg.groupID = g.giftGroupID
ORDER BY RANDOM()
LIMIT 1;
`),
  removeGift: db.prepare(`
DELETE FROM profile
WHERE rowid = (
	SELECT rowid FROM profile
	WHERE userID = ? AND giftID = ?
	LIMIT 1
);
`)
}

module.exports = {user, god, gift};
