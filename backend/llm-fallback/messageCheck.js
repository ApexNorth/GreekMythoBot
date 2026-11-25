function checkGodMessage (godResponse) {
    if (typeof godResponse !== 'string' || // response is a string
        godResponse.trim() === '' || // response is empty
        godResponse.length > 200) { // response is over 200 chars
        return false;
    }
    else {
        return true;
    }
}


function checkUserMessage(userMessage) {
    if (userMessage.trim() === '' || userMessage.length > 200) {
        return false;
    }
    else {
        return true;
    }
}



module.exports = {
    checkGodMessage,
    checkUserMessage
}