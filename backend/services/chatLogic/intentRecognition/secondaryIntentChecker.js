const { sharedStates } = require('./sharedConversationIntents');
const { godResponses } = require('../godResponses/godResponses');


/**
 * Identifies an intent from the users message by searching shared
 * and God specific conversation states when no current state or
 * default intent produces a response.
 * 
 * Allows users to access the conversation branches directly and 
 * in turn makes the messaging system more robust.
 * 
 * Cleans the message before keyword matching and skips yes and no
 * intents.
 * 
 * @param {string} message - Current message from the user
 * @param {string} godName - Name of the current God
 * @returns {{state: string, intent: string} | null}
 * Returns the first matching conversation state and intent, or null if
 * none found.
 */
function checkSecondaryIntent(message, godName) {
    // Cleaning the message
    message = message.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();

    // Combining all God states into one object
    const states = {
        ...godResponses[godName].uniqueStates,
        ...sharedStates
    };

    // Iterate through the states
    for (const [stateName, state] of Object.entries(states)) {
        // Skipping accidental quiz triggers
        if (stateName.includes('Quiz')) continue;
        // In each state, iterate through the intents
        for (const [intent, keywords] of Object.entries(state)) {
                // skip 'yes' and 'no' due to trigger words in specific branches
                if (intent === 'yes' || intent === 'no') {
                    continue;
                };
            
            // Iterate through keywords until a match is found
            for (const keyword of keywords) {   
                const word = new RegExp(`\\b${keyword}\\b`);

                if (word.test(message)) {
                    return {
                        state: stateName,
                        intent: intent
                    };
                }
            }
        }
    }
    return null;
};

module.exports = {
    checkSecondaryIntent
};