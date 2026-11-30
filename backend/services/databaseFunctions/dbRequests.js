const { user, god } = require('../../db.js');


/** Function to access a Gods details */
function getGodDetails (godID) {
    const godDetails = god.getGod.get(godID);

    if (!godDetails) return null;
    
    /**Converting values to lower case */
    for (const key in godDetails) {
        if (typeof godDetails[key] === 'string') {
            godDetails[key] = godDetails[key].toLowerCase();
        }
    }
    return godDetails;
};


/** Get name and DOB */
function getUserDetails (userID) {
    const userDetails = user.getUser.get(userID);
    
    if (!userDetails) return null;

    return {
        name: userDetails.username,
        age: calculateAge(userDetails.dateOfBirth)
    };
};


/** Function to calculate age in years */
function calculateAge (dateOfBirth) {
    const today = new Date();

    /** Converting string to Date */
    const birthday = new Date(dateOfBirth + 'T00:00:00');

    /** Subtracting years */
    let age = today.getFullYear() - birthday.getFullYear();

    /** Difference between months */
    const monthDifference = today.getMonth() - birthday.getMonth();

    /** Month < 0 hasn't happened yet, or month is the same but today is earlier then birthday.
     * Subtract 1 from age if any satisfied */
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthday.getDate())) {
        age--;
    };

    return age;
};


/** Function to access a users favour score */
function getFavourScore (userID, godID) {
    const relationship = user.userRelationship.get(userID, godID);

    /** returns score or null if undefined */
    return relationship?.favor ?? null;
};


/** Gets the last 10 messages (if possible) for LLM context */
function getConversationHistory (userID, godID) {
    const history = user.getConversationHistory.all(userID, godID);

    /** returns an array of objects */
    return history.reverse()
};


/** Function to save a message to DB, used in chat.js route */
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
