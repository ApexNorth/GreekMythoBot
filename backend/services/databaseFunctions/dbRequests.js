/**
 * @module backend/services/databaseFunctions/dbRequests
 * @description Database reads and writes for Gods, users and messages
 */

const { user, god } = require('../../db.js');


/**
 * Retrieves the selected God's details from the database.
 * Converts all strings to lowercase as required by other
 * functions
 * 
 * @param {number} godID - The Gods unique identifier 
 * @returns {Object | null}
 * The selected Gods details, or null if the God cannot be
 * found.
 */
function getGodDetails (godID) {
    const godDetails = god.getGod.get(godID);

    if (!godDetails) return null;
    
    for (const key in godDetails) {
        if (typeof godDetails[key] === 'string') {
            godDetails[key] = godDetails[key].toLowerCase();
        }
    }
    return godDetails;
};



/**
 * Retrieves the users details from the database and calculates
 * their current age using their date of birth.
 * 
 * @param {number} userID - Users unique identifier 
 * @returns {{name: string, age: number} | null}
 * The users name and age, or null if the user cannot be found
 */
function getUserDetails (userID) {
    const userDetails = user.getUser.get(userID);
    
    if (!userDetails) return null;

    return {
        name: userDetails.username,
        age: calculateAge(userDetails.dateOfBirth)
    };
};



/**
 * Calculates the users current age in years using their date of birth.
 * Accounts for whether or not their birthday has occured this year.
 * 
 * @param {string} dateOfBirth - Users date of birth (YYYY-MM-DD) 
 * @returns {number} The users age in years
 */
function calculateAge (dateOfBirth) {
    const today = new Date();

    // Converting string to Date
    const birthday = new Date(dateOfBirth + 'T00:00:00');

    let age = today.getFullYear() - birthday.getFullYear();

    const monthDifference = today.getMonth() - birthday.getMonth();

    // Subtract one year if the users birthday has not happened yet this year
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthday.getDate())) {
        age--;
    };

    return age;
};



/**
 * Retrieves the users current favour score with the selected God.
 * 
 * @param {number} userID - Users unique identifier 
 * @param {number} godID - Gods unique identifier
 * @returns {number | null}
 * The users favour score (0-100), or null if the score is 
 * unavailable
 */
function getFavourScore (userID, godID) {
    const relationship = user.userRelationship.get(userID, godID);

    // returns score or null if undefined
    return relationship?.favor ?? null;
};



/**
 * Retrieves up to 10 of the most recent messages between the user and
 * the selected God for LLM conversation context. Returns messages in 
 * chronological order.
 * 
 * @param {number} userID - Users unique identifier 
 * @param {number} godID - Gods unique identifier
 * @returns {Array<{role: string, content: string}>}
 * Returns an array of conversation messages, or an empty array if no
 * history exists
 */
function getConversationHistory (userID, godID) {
    const history = user.getConversationHistory.all(userID, godID);

    return history.reverse()
};



/**
 * Saves a conversation message to the database with the current
 * timestamp. Called by the chat route to store user and God
 * messages.
 * 
 * @param {number} userID - Users unique identifier
 * @param {number} godID - Gods unique identifier
 * @param {string} sender - Sender of the message (user or assistant)
 * @param {string} message - Content of the message
 * @returns {void}
 */
function saveMessage(userID, godID, sender, message) {
    const time = new Date().toISOString();

    user.addMessage.run(
        sender, message, time, userID, godID
    );
};


module.exports = {
    saveMessage,
    getGodDetails,
    getUserDetails,
    getFavourScore,
    getConversationHistory
}
