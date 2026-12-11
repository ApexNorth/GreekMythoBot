/**
 * @module backend/services/chatLogic/responseBuilder
 * @description Favour levels and builders for predefined God replies
 */

const { godResponses } = require("./godResponses/godResponses")


/**
 * Categorises the users favour score into a favour level.
 * 
 * @param {number} favourScore - Users favour score with the God
 * @returns {'low' | 'medium' | 'high' | null}
 * Returns the corresponding favour level, or null if <= 0
 */
function getFavourLevel(favourScore) {
    if (favourScore <= 0) {
        return null
    }
    else if (favourScore <= 33) {
        return 'low'
    }
    else if (favourScore <= 66) {
        return 'medium'
    }
    else {
        return 'high'
    }
}



/**
 * Retrieves a predefined response based on the selected God, recognised
 * intent and users favour level. Randomly selects a message if multiple
 * are available.
 * 
 * @param {string} godName - Name of the selected God 
 * @param {string} intent - The recognised user intent
 * @param {string} favourLevel - Users favour level (low, medium, or high)
 * @returns {{message: string, nextState: string | null, godState: string | null, quizState: string | null}}
 * Returns the selected response, the next conversation state, and a God state
 * for extra images
 */
function buildResponse(godName, intent, favourLevel) {
    const response =  godResponses[godName].defaultResponses[intent][favourLevel];

    const message = Array.isArray(response.message) ? response.message[Math.floor(Math.random() * response.message.length)] : response.message;

    return {
        message,
        nextState: response.nextState ?? null,
        godState: response.godState ?? null,
        quizState: response.quizState ?? null
    };
};



/**
 * Retrieves a predefined conversation branch response based on the
 * selected God, current conversation state, recognised intent, and
 * users favour level. Randomly selects a message if multiple are 
 * available.
 * 
 * @param {string} godName - Name of the selected God
 * @param {string} conversationState - The current conversation state
 * @param {string} intent - The recognised conversation intent
 * @param {string} favourLevel - Users favour level (low, medium, or high)
 * @returns {{message: string, nextState: string | null, godState: string | null, quizState: string | null}}
 * Returns the selected response, the next conversation state, and a God state
 * for extra images
 */

function buildConversationResponse(godName, conversationState, intent, favourLevel) {
    const response = godResponses[godName].conversationFlows[conversationState][intent][favourLevel];
    
    const message = Array.isArray(response.message) ? response.message[Math.floor(Math.random() * response.message.length)] : response.message;

    return {
        message,
        nextState: response.nextState ?? null,
        godState: response.godState ?? null,
        quizState: response.quizState ?? null
    };
}


module.exports = {
    getFavourLevel,
    buildResponse,
    buildConversationResponse
};