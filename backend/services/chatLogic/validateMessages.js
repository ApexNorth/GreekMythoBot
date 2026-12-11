/**
 * @module backend/services/chatLogic/validateMessages
 * @description Checks that user messages and LLM replies are valid
 */

/**
 * Validates an incoming user message. Checks that
 * the message is a string, is not empty or
 * whitespace only, and does not exceed 200 chars.
 * 
 * @param {unknown} userMessage - The incoming user message
 * @returns {boolean} True if the message is valid, otherwise false
 */
function validateUserMessage(userMessage) {
    if (typeof userMessage !== 'string' ||
        userMessage.trim() === '' || 
        userMessage.length > 200) {
        return false;
    }
    else {
        return true;
    }
}



/**
 * Validates the response from the LLM. Checks that the 
 * response is a string, is not empty or whitespace only,
 * and does not exceed 250 chars.
 * 
 * @param {unknown} godResponse - The response received form the LLM 
 * @returns {boolean} True if the message is valid, otherwise false
 */
function validateLLMResponse (godResponse) {
    if (typeof godResponse !== 'string' ||
        godResponse.trim() === '' ||
        godResponse.length > 250) {
        return false;
    }
    else {
        return true;
    }
}

module.exports = {
    validateUserMessage,
    validateLLMResponse
}