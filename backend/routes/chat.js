const express = require('express');
const router = express.Router();
const { runChat } = require('../messageHandling/chatLogic/chatOverseer');


/** Endpoint for User Message */
/** POST /api/chat/message */

router.post('/message', async (req, res) => {
    try {
        const userMessage = req.body;
        const response = await runChat(userMessage);
        
        console.log("Response returned: ", response);
        res.json(response);
    }
    catch (error) {
        res.status(500).json({error: 'Failed to process message'})
    }
});

module.exports = router;