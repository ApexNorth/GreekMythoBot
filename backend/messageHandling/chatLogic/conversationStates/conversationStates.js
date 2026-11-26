

const conversationStates = {
    awaitingUserMood: {
        positive: ['good','great','happy','amazing'],
        negative: ['bad','badly','sad', 'upset','terrible','not ok','not okay'],
        neutral: ['okay','ok','alright','fine']
    },
    
    awaitingConfirm: {
        yes: ['yes','yeah','sure'],
        no: ['no','nope','nah']
    }
};


module.exports = {
    conversationStates
}