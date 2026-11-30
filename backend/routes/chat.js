const express = require('express');
const router = express.Router();
const { runChat } = require('../services/chatLogic/chatOverseer');
const { saveMessage } = require('../services/databaseFunctions/dbRequests');


/** Endpoint for User Message */
/** POST /api/chat/message */

router.post('/message', async (req, res) => {
    try {
        const userMessage = req.body;
        const response = await runChat(userMessage);

        /** Save users message to db */
        saveMessage(userMessage.userID, userMessage.godID,'user',userMessage.message);
        /** Saves God response to db */
        saveMessage(userMessage.userID, userMessage.godID,'assistant', response.message);
        
        console.log("Response returned: ", response);
        res.json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Failed to process message'})
    }
});

module.exports = router;