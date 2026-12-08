const { intents } = require('./defaultIntents');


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

module.exports = {
    checkIntent
};