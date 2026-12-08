const { sharedStates } = require('./sharedConversationIntents');
const { godResponses } = require('../godResponses/godResponses')


/**
 * Identifies the users intent within the current conversation state through
 * keyword matching. Searches God specific conversation states first, followed 
 * by shared conversation states if no unique state found. Cleans the message
 * before returning the first matching intent.
 * 
 * @param {string} message - The users current message
 * @param {string} currentState - The current conversation state
 * @param {string} godName - Name of the current God
 * @returns {string | null}
 * Returns the first matching intent, or null if the conversation state
 * does not exist or no matching intent is found.
 */
function checkStateIntent (message, currentState, godName) {
    //  Cleaning the message
    message = message.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();

    // Look for state in uniqueStates, then sharedStates
    const state = godResponses[godName]?.uniqueStates?.[currentState] ?? sharedStates[currentState];

    if (!state) {
        return null;
    }

    // Looping through intent objects, and the words inside each intent
    for (const [intent, keywords] of Object.entries(state)) {
        for (const keyword of keywords) {
            // word boundaries ('history' doesn't trigger 'hi')
            const word = new RegExp(`\\b${keyword}\\b`);

            if(word.test(message)) {
                return intent;
            }
        }
    }
    return null;
};

module.exports = {
    checkStateIntent
}