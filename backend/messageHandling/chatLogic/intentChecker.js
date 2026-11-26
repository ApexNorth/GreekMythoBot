const { intents, intentWeights } = require('./intents');

// This is to identify the intent of a users message

function checkIntent(message) {
    message = message.toLowerCase();

    const matchedIntents = [];

    // Looping through itent objects, and the words inside each intent
    for (const [intent, keywords] of Object.entries(intents)) {
        for (const keyword of keywords) {
            // word boundaries ('history' doesn't trigger 'hi')
            const word = new RegExp(`\\b${keyword}\\b`);

            if(word.test(message)) {
                matchedIntents.push(intent);
                break; // stops adding same intent twice
            }
        }
    }
    
    // return null if no matches
    if (matchedIntents.length === 0) {
        return null;
    };

    // loop to decide highest intent weight
    let highestWeight = 0;
    let highestIntent = '';

    for (const intent of matchedIntents) {
        const weight = intentWeights[intent];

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