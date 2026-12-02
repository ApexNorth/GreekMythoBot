const { intents } = require('./intents');

/** This function identifies an intent from the users message */

function checkIntent(message) {
    /** cleaning message, lowercase, removing punctuation, replaces multiple spaces with 1 space, and trims */
    message = message.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ').trim();


    const matchedIntents = [];

    /** Looping through itent objects, and the words inside each intent */
    for (const [intent, data] of Object.entries(intents)) {
        for (const keyword of data.keywords) {
            /** word boundaries ('history' doesn't trigger 'hi') */
            const word = new RegExp(`\\b${keyword}\\b`);

            if(word.test(message)) {
                matchedIntents.push(intent);
                break; /** stops adding same intent twice */
            }
        }
    }
    
    /** Returns null if no matches */
    if (matchedIntents.length === 0) {
        return null;
    };

    /** Loop to decide highest weight */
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

module.exports = {
    checkIntent
};