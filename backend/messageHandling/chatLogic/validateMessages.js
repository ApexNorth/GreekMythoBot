

/** Function to validate a user message (not empty, not a string, not greater than 200 chars) */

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


/** Function for same checks on LLM response */

function validateLLMResponse (godResponse) {
    if (typeof godResponse !== 'string' || // response is a string
        godResponse.trim() === '' || // response is empty
        godResponse.length > 200) { // response is over 200 chars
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