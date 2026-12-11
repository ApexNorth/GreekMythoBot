/**
 * @module backend/services/llm-fallback/apiConnection
 * @description OpenAI client setup and sending prompts to the API
 */

require('dotenv').config();

// Loading OpenAI module
const OpenAI = require('openai');

// Creates client if API key is available, otherwise assigns null
// Disable automatic retries and set a timeout of 5 seconds
const openai = process.env.apiKey
    ? new OpenAI({
        apiKey: process.env.apiKey,
        maxRetries: 0,
        timeout: 5000
    })
    : null;

const model = 'gpt-5.5';


/**
 * Sends the completed prompt to the OpenAI API and retrieves
 * the response. Returns null if the API client is unavailable
 * or the request fails.
 * 
 * @param {Object} completedPrompt - The completed prompt object
 * @param {string} completedPrompt.instructions - The system prompt
 * @param {Array<{role: string, content: string}>} completedPrompt.input - Completed conversation history and users original message
 * @returns {Promise<Object|null>}
 * The OpenAI response object, or null if the request is unsuccesful
 */
async function sendMessage(completedPrompt) {
    // return null if API client unavailable
    if (!openai) {
        console.error('OpenAI API key is missing');
        return null;
    }

    try {
        const response = await openai.responses.create({
            model: model,
            instructions: completedPrompt.instructions,
            input: completedPrompt.input
        });

        return response;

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