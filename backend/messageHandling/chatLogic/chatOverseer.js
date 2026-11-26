const { getFavourScore } = require('../databaseFunctions/dbRequests');
const { runLLM } = require('../llm-fallback/llmOverseer')
const { checkIntent } = require('./intentChecker')
const { buildResponse,buildConversationResponse  } = require('./responseBuilder')
const { godResponses } = require('./godResponses/godResponse')
const { checkUserMessage } = require('./validateMessages')
const { getFallbackResponse } = require('../llm-fallback/fallbackResponses')
const { checkState } = require('./conversationStates/checkState');

// fake data
const userMessage = {
    userID: 'nick',
    godID: 'zeus',
    message: "i'm great"
};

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
    newMessage: 'im great'
};
/////////////////////




async function runChat(userMessage) {
    // fake data
    const favourLevel = 'high';
    const godName = 'zeus';
    const conversationState = null;

    ////////////
    /// DB requests for info here
    /// get god name, get username, get favourScore, get conversationState
    ////////////

    // const favourScore = getFavourScore(userID, godID);
    // const favourLevel = getFavourLevel(favourScore);

    // Check user message, length and not empty
    if (!checkUserMessage(userMessage.message)) {
        return getFallbackResponse(godName)
    }

    // God refuses to respond
    if (favourLevel === null) {
        return godResponses[godName].default.refusal;
    }

    // checking conversationState
    if (conversationState !== null) {
        // Checking intent of message
        const stateIntent = checkState(userMessage.message, conversationState); 

        // If no intent found, send to llm
        if (stateIntent !== null) {
            return buildConversationResponse(godName, conversationState, stateIntent,favourLevel);
        };
    };

    // check default intent
    const intent = checkIntent(userMessage.message);

    // if no intent found, send to LLM
    if (intent === null) {
        const llmMessage = await runLLM(promptData);
        return llmMessage;
    };

    // build default response
    const response = buildResponse(godName, intent, favourLevel);
    return response;
}

runChat(userMessage).then(console.log) /// should return to server.js endpoint

module.exports = {
    runChat
}