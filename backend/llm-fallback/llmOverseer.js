const { openai, model, sendMessage } = require('./apiConnection');
const { buildPrompt } = require('./promptBuilder');
const { saveUserMessage, saveGodResponse } = require('./dbConnection')
const { getFallbackResponse } = require('./fallbackResponses')
const { checkGodMessage, checkUserMessage } = require('./messageCheck')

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


// message recieved:

const fakeData = {
    userID: 123,
    godID: 1,
    message: "Tell me about your greatest battle.",
    gift: 0

};


// Call here to database functions


// this is the built message from dbConnection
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
    newMessage: ''
}


async function runLLM(promptData) {
    // Validate User Message
    if (!checkUserMessage(promptData.newMessage)) {
        console.log(getFallbackResponse(promptData.godName)) // change to endpoint (return)
    }

    // Build prompt
    const completedPrompt = buildPrompt(promptData);

    // Contact LLM
    const godResponse = await sendMessage(completedPrompt)

    // Check API response
    if (godResponse === null) {
        console.log(getFallbackResponse(promptData.godName)) // change to endpoint (return)
    }

    // Validate reply
    if (!checkGodMessage(godResponse.output_text)) {
        console.log(getFallbackResponse(promptData.godName)) // change to endpoint (return)
    }

    // DATABASE UPDATE HERE

    console.log(godResponse.output_text)
};




runLLM(promptData);