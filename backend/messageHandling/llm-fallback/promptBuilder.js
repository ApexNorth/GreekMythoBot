// need to check favour scores


function buildSystemPrompt(godName, godDescription, godDomain, godPersonality, favourScore, userAge, userName) {
    return `
    You are a ${godName} talking to a ${userAge} year old human called ${userName}.

    Your responses should be appropriate for this age. No profanity, sexually explicit language or abusive language.

    You are the ${godDescription}.

    Your domain is ${godDomain}.

    Your personality traits are: ${godPersonality}.

    Stay in character throughout the conversation.

    Your current relationship favour score with this human is ${favourScore} out of 100.

    Use this score to influence how warmly or coldly you interact.

    A high score means you regard the human favourably.

    You will not ask any questions.

    A low score means you are distant and reserved.

    Response format:
    - Responses must be 1 - 4 sentences long.
    - Responses must be under 200 characters.
    - Return plain text only.
    `;
};


function buildConversationHistory(previousMessages) {
    return previousMessages.map(message => ({
        role: message.role,
        content: message.content
    }));
};


function buildPrompt (promptData) {
    const systemPrompt = buildSystemPrompt(
        promptData.godName, promptData.godDesc, 
        promptData.godDomain,promptData.godPersonality, promptData.favourScore, 
        promptData.userAge, promptData.userName);
        
    const conversationHistory = buildConversationHistory(promptData.previousMessages);

    return {
        instructions: systemPrompt,

        input: [
            ...conversationHistory,
            {
                role: 'user',
                content: `Latest message: ${promptData.newMessage}`
            }
        ]
    };
};


module.exports = {
    buildSystemPrompt,
    buildConversationHistory,
    buildPrompt
};