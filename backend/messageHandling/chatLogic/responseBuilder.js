const { godResponses } = require("./godResponses/godResponses")


/** Function to categories a favour score */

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


/**  Function to build a default response */

function buildResponse(godName, intent, favourLevel) {
    const response =  godResponses[godName].defaultResponses[intent][favourLevel];

    /** Most responses are arrays. Picks a random entry */
    if (Array.isArray(response.message)) {
        const randomIndex = Math.floor(Math.random() * response.message.length);
        return {
            message: response.message[randomIndex],
            nextState: response.nextState
        };
    };
    return response;
};


/** Function to build a conversation branch response */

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