require('dotenv').config();

/**Loading OpenAI module */ 
const OpenAI = require('openai');

/** Creates client if API key is available, otherwise returns null */
const openai = process.env.apiKey
    ? new OpenAI({
        apiKey: process.env.apiKey,
        maxRetries: 0,
        timeout: 5000
    })
    : null;

const model = 'gpt-5.5';


async function sendMessage(completedPrompt) {
    /** return null if API client unavailable */
    if (!openai) {
        console.error('OpenAI API key is missing');
        return null;
    }

    try {
        /** Send the prompt */
        const response = await openai.responses.create({
            model: model,
            instructions: completedPrompt.instructions,
            input: completedPrompt.input
        });

        return response;

    /** Catch errors and return null */
    } catch (error) {
        console.error('ChatGPT error:', error.message);
        return null;
    }
}

module.exports = {
    openai,
    model,
    sendMessage
};