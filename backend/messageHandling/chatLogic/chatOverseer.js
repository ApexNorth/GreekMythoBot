const { getFavourScore } = require('../databaseFunctions/dbRequests');
const { runLLM } = require('../llm-fallback/llmOverseer')
const { checkIntent } = require('./intentChecker')
const { buildResponse,buildConversationResponse  } = require('./responseBuilder')
const { godResponses } = require('./godResponses/godResponses')
const { validateUserMessage } = require('./validateMessages')
const { getFallbackResponse } = require('../llm-fallback/fallbackResponses')
const { checkStateIntent } = require('./conversationStates/checkStateIntent');


// fake prompt
const promptData = {
    userName: 'Rob',
    userAge: 13,
    godName: 'Zeus',
    godDesc: 'King of the gods and ruler of the sky and thunder.',
    godPersonality: 'Aloof, Almighty',
    godDomain: 'Sky & Thunder',

    favourScore: 100,
    previousMessages: [
        { role: 'user', content: 'How are you?' },
        { role: 'assistant', content: "I'm good." },
        { role: 'user', content: 'Who are you?' },
        { role: 'assistant', content: 'I am Zeus.' },
        { role: 'user', content: 'What are you the king of?' },
        { role: 'assistant', content: 'I am the king of Olympus.' }
    ],
    newMessage: 'sah dude'
};

// fake message from front end
const userMessage = {
    userID: 'nick',
    godID: 'zeus',
    message: 'yes',
    nextState: null
};
/////////////////////


/** This function is called by the endpoint and handles all chat logic */

async function runChat(userMessage) {
    // fake data
    const favourLevel = 'high';
    const godName = 'zeus';

    ////////////
    /// DB requests for info here
    /// get god name, get username, get favourScore
    ////////////

    // const favourScore = getFavourScore(userID, godID);
    // const favourLevel = getFavourLevel(favourScore);

    /** Check user message, length and not empty */
    if (!validateUserMessage(userMessage.message)) {
        return getFallbackResponse(godName)
    }

    /** God refuses to respond */
    if (favourLevel === null) {
        const response = godResponses[godName].defaultResponses.refusal;
        // update db
        return response
    }   

    /** If conversation state is found */
    /** In this order, it also lets the user drop out of the conversation tree back to defaults */
    if (userMessage.nextState != null) {

        /** Getting intent of message */
        const stateIntent = checkStateIntent(
            userMessage.message,
            userMessage.nextState,
            godName
        );
        
        /** Catching LLM request */
        if (userMessage.nextState === 'awaitingLLMConfirm') {

            if (stateIntent === 'yes') {
                return await runLLM(promptData);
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
                godName,
                userMessage.nextState,
                stateIntent,
                favourLevel
            );

            return response;
        }
    };

    /** No state, find default intent */
    const intent = checkIntent(userMessage.message);

    /** No recognised intent, LLM fallback */
    if (intent === null) {
        return godResponses[godName].defaultResponses.llmFallback;
    };

    /** Build default response */
    const response = buildResponse(godName, intent, favourLevel);

    // Update DB

    return response;
};

runChat(userMessage).then(console.log) /// this is just to see the output

module.exports = {
    runChat
};