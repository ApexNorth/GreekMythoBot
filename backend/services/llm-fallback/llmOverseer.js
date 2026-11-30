const { sendMessage } = require('./apiConnection');
const { buildPrompt } = require('./promptBuilder');
const { getFallbackResponse } = require('../chatLogic/godResponses/fallbackResponses')
const { validateLLMResponse } = require('../chatLogic/validateMessages')


/** One function to run LLM */

async function runLLM(god, userID, favourScore) {

    /** Build the prompt */ 
    const completedPrompt = buildPrompt(god, userID, favourScore);

    /** If prompt fails to build, fallback */
    if (completedPrompt === null) {
        return getFallbackResponse(god.godName);
    };

    /** Attempt LLM twice, then fallback */
    const maxAttempts = 2;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {

        /** Contact LLM */
        const godResponse = await sendMessage(completedPrompt);

        /** Response is not empty */
        if (godResponse === null) {
            continue;
        };

        /** Validate response */
        if (!validateLLMResponse(godResponse.output_text)) {
            continue;
        };

        return {
            message: godResponse.output_text,
            nextState: null
        };
    };

    return getFallbackResponse(god.godName);
};


module.exports = {
    runLLM
};