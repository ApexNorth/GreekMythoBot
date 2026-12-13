/**
 * @module server
 * @description Holds the port number and connects the routes and starts the server.
 */


const express = require('express');
const app = express();
const Database = require('better-sqlite3');


/** If you change this value, you must update the port number within vite.config in the frontend folder. */
const PORT = process.env.PORT || 5000;

const userRouter = require('./backend/routes/user.js');
const godRouter = require('./backend/routes/god.js');
const giftRouter = require('./backend/routes/gift.js')
const chatRouter = require('./backend/routes/chat.js')

app.use(express.json());




app.get('/api', (req, res) => {
  res.json({message: "If your seeing this message than everythig is working!"})
});

app.use("/api/user", userRouter);
app.use("/api/god", godRouter);
app.use("/api/gift", giftRouter);
app.use("/api/chat", chatRouter);

app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});
