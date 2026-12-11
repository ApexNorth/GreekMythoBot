/**
 * @module backend/services/chatLogic/intentRecognition/intentCheckers
 * @description Keyword matching to find the intent of a user message
 */

const { intents } = require('./defaultIntents');
const { sharedStates } = require('./sharedConversationIntents');
const { godResponses } = require('../godResponses/godResponses');

/**
 * Identifies the intent of the users message through keyword matching.
 * Cleans the message before comparing it against predefined intent
 * keywords. If multiple intents are matched, selects the intent with
 * the highest weight.
 * 
 * @param {string} message - Users current message
 * @returns {string | null}
 * Returns the highest matching intent, or null if no intent identified
 */
function checkIntent(message) {
    message = message.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();

    const matchedIntents = [];

    // Looping through intents object
    for (const [intent, data] of Object.entries(intents)) {
        for (const keyword of data.keywords) {
            // word boundaries ('history' doesn't trigger 'hi')
            const word = new RegExp(`\\b${keyword}\\b`);

            if(word.test(message)) {
                matchedIntents.push(intent);
                break; // stops adding same intent twice
            }
        }
    }
    
    if (matchedIntents.length === 0) {
        return null;
    };

    // Loop to decide highest weight (some intents have a weight of 0)
    let highestWeight = -1;
    let highestIntent = null;

    for (const intent of matchedIntents) {
        const weight = intents[intent].weight;

        if (weight > highestWeight) {
            highestWeight = weight;
            highestIntent = intent;
        };
    };

    return highestIntent;
};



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
    checkIntent,
    checkStateIntent,
    checkSecondaryIntent
};