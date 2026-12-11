/**
 * @module backend/services/chatLogic/godResponses/godResponses
 * @description Registry of every God's predefined responses
 */

const { zeus } = require('./zeus');


/**
 * Central registry for all available Gods. Combines
 * individual God response objects into a single object,
 * allowing the chat system to access all predefined responses,
 * conversation flows, and God-specific conversation states.
 */
const godResponses = {
    zeus
}

module.exports = {
    godResponses
}