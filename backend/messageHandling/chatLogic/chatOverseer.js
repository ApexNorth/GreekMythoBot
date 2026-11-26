const { getFavourScore } = require('../databaseFunctions/dbRequests');
const { runLLM } = require('../llm-fallback/llmOverseer')
const { checkIntent } = require('./intentChecker')
const { buildResponse } = require('./responseBuilder')
const { godResponses } = require('./godResponses/godResponse')
const { checkUserMessage } = require('./validateMessages')
const { getFallbackResponse } = require('../llm-fallback/fallbackResponses')

// fake data

const userMessage = {
    userID: 'nick',
    godID: 'zeus',
    message: "asdasdasd"
}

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
}
/////////////////////




async function runChat(userMessage) {

    const favourLevel = 'high';
    const godName = 'zeus';

    ////////////
    /// DB requests for info here
    /// get god name, get username, get favourScore
    ////////////

    // const favourScore = getFavourScore(userID, godID);
    // const favourLevel = getFavourLevel(favourScore);

    // checking length and not empty
    if (!checkUserMessage(userMessage.message)) {
        return getFallbackResponse(godName)
    }

    // God refuses to respond
    if (favourLevel === null) {
        return godResponses[godName].refusal;
    }

    // Checking intent of message
    const intent = checkIntent(userMessage.message); 

    // If no intent found, send to llm
    if (intent === null) {
        const llmMessage =  await runLLM(promptData);
        return llmMessage;
    }


    const response = buildResponse(godName, intent, favourLevel)

    return response
}

runChat(userMessage).then(console.log) /// should return to server.js endpoint