const { getFavourScore, getGodDetails } = require('../databaseFunctions/dbRequests');
const { runLLM } = require('../llm-fallback/llmOverseer');
const { checkIntent } = require('./intentRecognition/intentChecker');
const { getFavourLevel, buildResponse,buildConversationResponse  } = require('./responseBuilder');
const { godResponses } = require('./godResponses/godResponses');
const { validateUserMessage } = require('./validateMessages');
const { getFallbackResponse } = require('./godResponses/fallbackResponses');
const { checkStateIntent } = require('./conversationStates/checkStateIntent');
const { checkSecondaryIntent } = require('./intentRecognition/secondaryIntentSearch');


/**
 * Handles the central chat logic and is called by the chat endpoint.
 * Retrieves the selected God's details and the users favour score,
 * validates the incoming message and determines the appropriate
 * response.
 * 
 * Prioritises the current conversation state before searching default
 * intents and then secondary intents. if no intent can be found,
 * offers the user the option to consult an LLM.
 * 
 * Handles unavailable Gods, invalid messages, favour-based refusals,
 * and LLM confirmation requests.
 * 
 * @param {Object} userMessage - The incoming chat request
 * @param {number} userMessage.userID - The users unique identifier
 * @param {number} userMessage.godID - The Gods unique identifier
 * @param {string} userMessage.message - The users incoming message
 * @param {string | null} userMessage.nextState - Current conversation state
* @returns {Promise<{message: string, nextState: string | null, godState: string | null}>}
 * Returns the selected responses and the next conversation state
 * @throws {Error} If the Gods details or users favour score cannot be retrieved
 */
async function runChat(userMessage) {

    // DB Requests
    const god = getGodDetails(userMessage.godID)
    const favourScore = getFavourScore(userMessage.userID, userMessage.godID);

    // Error to Express route if God doesn't exist or favourScore = null
    if (!god || favourScore === null) {
        throw new Error('Required database records not found');
    }


    // Stops crashes when a God isn't implemented yet
    if (!godResponses[god.godName]) {
        return {
            message: "This god is not available for conversation yet.",
            nextState: null,
            godState: null
        };
    }


    const favourLevel = getFavourLevel(favourScore);

    // Returns a fallback if user message is invalid
    if (!validateUserMessage(userMessage.message)) {
        return getFallbackResponse(god.godName)
    }

    // God refuses to respond if user has lost all favour
    if (favourLevel === null) {
        const response = godResponses[god.godName].defaultResponses.refusal;

        return response
    }   

    // If conversation state is found
    // In this order, it also lets the user drop out of the conversation tree back to defaults
    if (userMessage.nextState != null) {

        // Getting intent of message
        const stateIntent = checkStateIntent(
            userMessage.message,
            userMessage.nextState,
            god.godName
        );
        
        // Catching LLM request
        if (userMessage.nextState === 'awaitingLLMConfirm') {

            if (stateIntent === 'yes') {
                return await runLLM(god, userMessage.userID, favourScore);
            }

            if (stateIntent === 'no') {
                return {
                    message: 'So be it, mortal.',
                    nextState: null,
                    godState: null
                };
            }
        } 

        // If state intent found, continue conversation
        else if (stateIntent !== null) {
            const response = buildConversationResponse(
                god.godName,
                userMessage.nextState,
                stateIntent,
                favourLevel
            );

            return response;
        }
    };

    // Find default intent if no state or state intent found
    const intent = checkIntent(userMessage.message);


    // Search conversation branch keywords as a final intent recognition attempt
    // Allows users to access branches without following normal conversation routes
    if (intent === null) {

        const secondaryIntent = checkSecondaryIntent(userMessage.message, god.godName);

        if (secondaryIntent !== null) {
            return buildConversationResponse(
                god.godName,
                secondaryIntent.state,
                secondaryIntent.intent,
                favourLevel
            );
        }
    }

    // LLM assistance if no intent can be found anywhere
    if (intent === null) {
        return godResponses[god.godName].defaultResponses.llmFallback;
    };

    // Build default response
    const response = buildResponse(god.godName, intent, favourLevel);

    return response;
};


const userMessage = {
    userID:11,
    godID:6,
    message:'what do you do',
    nextState: null
}

console.log(runChat(userMessage))


module.exports = {
    runChat
};