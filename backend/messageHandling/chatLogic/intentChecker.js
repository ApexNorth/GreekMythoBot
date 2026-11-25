const { intents } = require('./intents');

// This is to identify a users message
// looks for any combination, 'Hi' triggers on 'History'...not good 
function checkIntent(message) {
    message = message.toLowerCase();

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