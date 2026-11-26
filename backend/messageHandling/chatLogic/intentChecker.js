const { intents } = require('./intents');

// This is to identify the intent of a users message
// looks for any combination, 'Hi' triggers on 'History'...not good 
function checkIntent(message) {
    message = message.toLowerCase();

    // Looping through itent objects, the words inside each intent
    for (const [intent, keywords] of Object.entries(intents)) {
        for (const keyword of keywords) {
            if (message.includes(keyword)) {
                return intent;
            }
        }
    }
    return null
}




module.exports = {
    checkIntent
};