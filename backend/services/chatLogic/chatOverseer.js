const { getFavourScore, getGodDetails } = require('../databaseFunctions/dbRequests');
const { runLLM } = require('../llm-fallback/llmOverseer');
const { checkIntent } = require('./intentRecognition/intentChecker');
const { getFavourLevel, buildResponse,buildConversationResponse  } = require('./responseBuilder');
const { godResponses } = require('./godResponses/godResponses');
const { validateUserMessage } = require('./validateMessages');
const { getFallbackResponse } = require('./godResponses/fallbackResponses');
const { checkStateIntent } = require('./conversationStates/checkStateIntent');
const { checkSecondaryIntent } = require('./intentRecognition/secondaryIntentSearch');



/** This function is called by the endpoint and handles all chat logic */

async function runChat(userMessage) {

    /** DB Requests */
    const god = getGodDetails(userMessage.godID)
    const favourScore = getFavourScore(userMessage.userID, userMessage.godID);

    /** Error to Express route if God doesn't exist or favourScore = null */
    if (!god || favourScore === null) {
        throw new Error('Required database records not found');
    }


    /** Temp IF statement, doesnt crash if God isn't implemented yet */
    if (!godResponses[god.godName]) {
        return {
            message: "This god is not available for conversation yet.",
            nextState: null
        };
    }


    const favourLevel = getFavourLevel(favourScore);

    /** Check user message: length and not empty */
    if (!validateUserMessage(userMessage.message)) {
        return getFallbackResponse(god.godName)
    }

    /** God refuses to respond */
    if (favourLevel === null) {
        const response = godResponses[god.godName].defaultResponses.refusal;

        return response
    }   

    /** If conversation state is found */
    /** In this order, it also lets the user drop out of the conversation tree back to defaults */
    if (userMessage.nextState != null) {

        /** Getting intent of message */
        const stateIntent = checkStateIntent(
            userMessage.message,
            userMessage.nextState,
            god.godName
        );
        
        /** Catching LLM request */
        if (userMessage.nextState === 'awaitingLLMConfirm') {

            if (stateIntent === 'yes') {
                return await runLLM(god, userMessage.userID, favourScore);
            }

            if (stateIntent === 'no') {
                return {
                    message: 'So be it, mortal.',
                    nextState: null
                };
            }
        } 

        /** If state intent found */
        else if (stateIntent !== null) {
            /** build response */
            const response = buildConversationResponse(
                god.godName,
                userMessage.nextState,
                stateIntent,
                favourLevel
            );

            return response;
        }
    };

    /** Find default intent if no state or state intent found */
    const intent = checkIntent(userMessage.message);


    /** if still no intent found, then check state keywords (FINAL CHECK) */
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

    /** No recognised intent anywhere, LLM fallback */
    if (intent === null) {
        return godResponses[god.godName].defaultResponses.llmFallback;
    };

    /** Build default response */
    const response = buildResponse(god.godName, intent, favourLevel);

    return response;
};


module.exports = {
    runChat
};