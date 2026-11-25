const { godResponses } = require("./godResponse")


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
    return godResponses[godName][intent][favourLevel];

}


module.exports = {
    getFavourLevel,
    buildResponse
}