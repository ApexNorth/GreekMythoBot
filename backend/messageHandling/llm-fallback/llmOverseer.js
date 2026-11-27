const { sendMessage } = require('./apiConnection');
const { buildPrompt } = require('./promptBuilder');
const { saveUserMessage, saveGodResponse } = require('../databaseFunctions/dbRequests')
const { getFallbackResponse } = require('./fallbackResponses')
const { checkLLMResponse } = require('../chatLogic/validateMessages')

// Gets the message from server.js

// sends userID, godID and message to dbConnection
// dbConnection saves conversation history
// dbConnection gets - gods name, personality, favour score, previous 5 messages

// sends information to promptBuilder

// promptBuilder returns prompt

// Sends to openai using apiConnection.js

// response received, send to replyCheck

// replyCheck true = send to server.js, update db
// replyCheck false = fallbackPlaceholder.js



// Call here to database functions, then send object into runLLM
// function promptDBRequest(userID, godID)

async function runLLM(promptData) {

    // Build prompt
    const completedPrompt = buildPrompt(promptData);

    // attempt LLM twice, then fallback
    const maxAttempts = 2;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        // contact LLM
        const godResponse = await sendMessage(completedPrompt);

        // check API response
        if (godResponse === null) {
            continue;
        }

        // check LLM response
        if (!checkLLMResponse(godResponse.output_text)) {
            continue;
        }

        return {
            message: godResponse.output_text,
            nextState: null
        };
    };
    return {
        message: getFallbackResponse(promptData.godName),
        nextState: null
    };
};


module.exports = {
    runLLM
};