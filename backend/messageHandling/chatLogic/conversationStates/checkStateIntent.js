const { sharedStates } = require('./sharedStates');
const { godResponses } = require('../godResponses/godResponses')

/** Function to find a response based on the state */

function checkStateIntent (message, currentState, godName) {
    /**  cleaning message, lowercase, removing punctuation, trimming */
    message = message.toLowerCase().replace(/['’]/g, '').replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();

    /**  Look for state in uniqueStates, then sharedStates*/
    const state = godResponses[godName]?.uniqueStates?.[currentState] ?? sharedStates[currentState];

    if (!state) {
        return null;
    }

    /** Looping through itent objects, and the words inside each intent */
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