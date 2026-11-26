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
    const response =  godResponses[godName][intent][favourLevel];

    // Some responses are arrays, picking random one here
    if (Array.isArray(response)) {
        const randomIndex = Math.floor(Math.round() * response.length)
    }
}


module.exports = {
    getFavourLevel,
    buildResponse
}