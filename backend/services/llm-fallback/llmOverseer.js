/**
 * @module backend/services/llm-fallback/llmOverseer
 * @description Runs the LLM fallback with retries and validation
 */

const { sendMessage } = require('./apiConnection');
const { buildPrompt } = require('./promptBuilder');
const { getFallbackResponse } = require('../chatLogic/godResponses/fallbackResponses')
const { validateLLMResponse } = require('../chatLogic/validateMessages')


/**
 * Handles the LLM prompt generation and response.
 * Build the prompt, attempts to receive a valid response from
 * the LLM, and returns a fallback response if both LLM attempts
 * are unsuccesful or prompt construction fails
 * 
 * @param {Object} god - The selected gods details
 * @param {number} god.godID - The God's unique identifier
 * @param {string} god.godName - Name of the God
 * @param {string} god.godDesc - Description of the God
 * @param {string} god.godDomain - Domain of the God
 * @param {string} god.godPersonality - Personality traits of the God
 * @param {number} userID - Current users unique identifier
 * @param {number} favourScore - Users favour score with the God (0-100)
 * @returns {Promise<{message: string, nextState: null, godState: null, quizState: null}>}
 * Returns the validated LLM response or a predefined fallback response
 */
async function runLLM(god, userID, favourScore) {
    const completedPrompt = buildPrompt(god, userID, favourScore);

    // If prompt fails to build, fallback
    if (completedPrompt === null) {
        return getFallbackResponse(god.godName);
    };

    // Attempt LLM twice, then fallback
    const maxAttempts = 2;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {

        const godResponse = await sendMessage(completedPrompt);

        if (godResponse === null) {
            continue;
        };

        if (!validateLLMResponse(godResponse.output_text)) {
            continue;
        };

        return {
            message: godResponse.output_text,
            nextState: null,
            godState: null,
            quizState: null
        };
    };

    return getFallbackResponse(god.godName);
};


module.exports = {
    runLLM
};