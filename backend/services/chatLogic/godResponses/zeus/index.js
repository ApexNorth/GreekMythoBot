const { defaultResponses } = require('./defaultResponses');
const { conversationFlows } = require('./conversationFlows');
const { uniqueStates } = require('./uniqueStates');


/** This pulls all of Zeus' files together */

const zeus = {
    defaultResponses,
    conversationFlows,
    uniqueStates
}


module.exports = {
    zeus
}