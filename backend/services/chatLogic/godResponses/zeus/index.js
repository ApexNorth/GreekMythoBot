/**
 * @module backend/services/chatLogic/godResponses/zeus/index
 * @description Combines all of Zeus' responses, flows and states
 */

const { defaultResponses } = require('./defaultResponses');
const { conversationFlows } = require('./conversationFlows');
const { uniqueStates } = require('./uniqueStates');


/**
 * Combines Zeus' default responses, conversation flows and
 * unique conversation states into a single object. Exported to
 * the central God response registry (godResponses.js) for use 
 * by the chat system.
 */
const zeus = {
    defaultResponses,
    conversationFlows,
    uniqueStates
}


module.exports = {
    zeus
}