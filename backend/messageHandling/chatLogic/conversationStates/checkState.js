const { conversationStates } = require('./conversationStates');

function checkState (message, currentState) {
    message = message.toLowerCase();

    const state = conversationStates[currentState];

    if (!state) {
        return null;
    }

    // Looping through itent objects, and the words inside each intent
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
    checkState
}