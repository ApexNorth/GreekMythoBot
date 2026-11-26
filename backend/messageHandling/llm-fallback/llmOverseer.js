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

    // Contact LLM
    const godResponse = await sendMessage(completedPrompt)

    // Check API response
    if (godResponse === null) {
        return getFallbackResponse(promptData.godName)
    }

    // Validate reply
    if (!checkLLMResponse(godResponse.output_text)) {
        return getFallbackResponse(promptData.godName)
    }

    // DATABASE UPDATE HERE

    return godResponse.output_text
};


module.exports = {
    runLLM
}