const { godResponses } = require("./godResponses/godResponse")


function getFavourLevel(favourScore) {
    if (favourScore === 0) {
        return null
    }
    else if (favourScore <= 35) {
        return 'low'
    }
    else if (favourScore <= 70) {
        return 'medium'
    }
    else {
        return 'high'
    }
}


function buildResponse(godName, intent, favourLevel) {
    const response =  godResponses[godName].default[intent][favourLevel];

    // Some responses are arrays, picking random one here
    if (Array.isArray(response.message)) {
        const randomIndex = Math.floor(Math.random() * response.message.length);
        return {
            message: response.message[randomIndex],
            nextState: response.nextState
        };
    };
    return response;
};


function buildConversationResponse(godName, conversationState, intent, favourLevel) {
    const response = godResponses[godName].conversationFlows[conversationState][intent][favourLevel];
    
    if(Array.isArray(response.message)) {
        const randomIndex = Math.floor(Math.random() * response.message.length);
        return {
            message: response.message[randomIndex],
            nextState: response.nextState
        };
    };
    return response;
}


module.exports = {
    getFavourLevel,
    buildResponse,
    buildConversationResponse
};