/**
 * @module backend/routes/user
 * @description Contains all user related routes.
 */

const express = require("express");
const router = express.Router();
const {user} = require('../db.js');
const bcrypt = require('bcrypt');


/**
 * Verifies a user's password against their stored hash.
 * @param {number} userID - The user's ID.
 * @param {string} password - The supplied password.
 * @returns {Promise<string|null>} The verified hash or null.
 */
async function verifyUserPassword(userID, password) {
    if (typeof password !== 'string' ||
        !password ||
        Buffer.byteLength(password, 'utf8') > 72) {
        return null;
    }

    const account = user.getUserPassword.get(userID);

    if (!account) {
        return null;
    }

    const passwordMatch = await bcrypt.compare(
        password,
        account.userPassword
    );

    return passwordMatch ? account.userPassword : null;
}

/** Routes for all user queries*/

router.get("/userEmail", (req, res) => {
  try{
    const {email} = req.query;
    const rows = user.userEmail.all(email);
    res.json(rows);
  } catch (error) {
    res.status(500).json(`Error ${error.message}`);
  }
})


router.post("/userInfo", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !password ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json([{ matched: 0 }]);
        }

        const account = user.userInfo.get(email);

        if (!account) {
            return res.json([{ matched: 0 }]);
        }

        const passwordMatch = await bcrypt.compare(
            password,
            account.userPassword
        );

        if (!passwordMatch) {
            return res.json([{ matched: 0 }]);
        }

        return res.json([{
            matched: 1,
            userID: account.userID,
            username: account.username,
            avatar: account.avatar
        }]);

    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({
            error: "Login failed"
        });
    }
});


router.post("/addUser", async (req, res) => {
  try {
    const { username, pass, email, dob, date } = req.body;

    if (typeof pass !== 'string' || !pass ||
        Buffer.byteLength(pass, 'utf8') > 72) {
        return res.status(400).json({
            inserted: false,
            error: "Invalid credentials"
        });
    }

    const hashedPassword = await bcrypt.hash(pass, 12);

    const result = user.createUser(
        username, hashedPassword, email, dob, date
    );

    return res.status(201).json({
      inserted: result.changes > 0,
      id: result.lastInsertRowid,
      userID: result.lastInsertRowid,
      username,
      avatar: 0,
      email,
      dob,
      date
    });

  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        inserted: false,
        error: "Duplicate entry: unique constraint violated"
      });
    }

    console.error("Insert failed", error);
    return res.status(500).json({
      inserted: false,
      error: error.message
    });
  }
});

router.get("/userRelationship", (req, res) => {
  try{
    const {userID, godID} = req.query;
    console.log("Query params received:", { userID, godID });
    const rows = user.userRelationship.all(userID, godID);
    console.log("Rows returned:", rows);
    res.json(rows);

  } catch (error) {
    res.status(500).json(`test ${error.message}`);
  }
})

router.get("/userRelationships", (req, res) => {
  try{
    const {userID} = req.query;
    console.log("Query params received:", { userID});
    const rows = user.userRelationships.all(userID);
    console.log("Rows returned:", rows);
    res.json(rows);

  } catch (error) {
    res.status(500).json(`test ${error.message}`);
  }
})

router.get("/userProfile", (req, res) => {
  try{
    const {userID} = req.query;
    console.log("Query params received:", { userID});
    const rows = user.userProfile.all(userID);
    console.log("Rows returned:", rows);
    res.json(rows);

  } catch (error) {
    res.status(500).json(`test ${error.message}`);
  }
})

router.get("/userHistory", (req, res) => {
  try{
    const {userID, godID} = req.query;
    console.log("Query params received:", { userID, godID});
    const rows = user.userHistory.all(userID, godID);
    console.log("Rows returned:", rows);
    res.json(rows);

  } catch (error) {
    res.status(500).json(`test ${error.message}`);
  }
})

router.post("/addMessage", (req, res) => {
  try {
    const { sender, message, timestamp, userID, godID } = req.body;
    const result = user.addMessage.run(sender, message, timestamp, userID, godID);

    return res.status(201).json({
      inserted: result.changes > 0,
      id: result.lastInsertRowid,
      sender,
      message,
      timestamp,
      userID,
      godID
    });

  } catch (error) {
    console.error("Insert failed", error);
    return res.status(500).json({
      inserted: false,
      error: error.message
    });
  }
});

router.post("/changeUsername", async (req, res) => {
  try {
    const { newUsername, userID, password } = req.body;

    if (!newUsername || !userID || !password) {
      return res.status(400).json({
        updated: false,
        error: "newUsername, userID, and password are required"
      });
    }

    const verifiedHash = await verifyUserPassword(userID, password);

    if (!verifiedHash) {
        return res.status(401).json({
            updated: false,
            error: "Invalid credentials"
        });
    }

    const result = user.changeUsername.run(
        newUsername, userID, verifiedHash
    );

    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID and password"
      });
    }

    return res.status(200).json({
      updated: true,
      newUsername,
      userID
    });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        updated: false,
        error: "That username is already taken"
      });
    }

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
});

router.post("/changeEmail", async (req, res) => {
  try {
    const { newEmail, userID, password } = req.body;

    if (!newEmail || !userID || !password) {
      return res.status(400).json({
        updated: false,
        error: "newEmail, userID, and password are required"
      });
    }

    const verifiedHash = await verifyUserPassword(userID, password);

    if (!verifiedHash) {
        return res.status(401).json({
            updated: false,
            error: "Invalid credentials"
        });
    }

    const result = user.changeEmail.run(
        newEmail, userID, verifiedHash
    );

    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID and password"
      });
    }

    return res.status(200).json({
      updated: true,
      newEmail,
      userID
    });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        updated: false,
        error: "That email is already taken"
      });
    }

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
});

router.post("/changePassword", async (req, res) => {
  try {
    const { newPassword, userID, password } = req.body;

    if (!newPassword || !userID || !password) {
      return res.status(400).json({
        updated: false,
        error: "newPassword, userID, and password are required"
      });
    }

    const verifiedHash = await verifyUserPassword(userID, password);

    if (!verifiedHash) {
        return res.status(401).json({
            updated: false,
            error: "Invalid credentials"
        });
    }

    if (typeof newPassword !== 'string' ||
        !newPassword ||
        Buffer.byteLength(newPassword, 'utf8') > 72) {
        return res.status(400).json({
            updated: false,
            error: "Invalid new password"
        });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const result = user.changePassword.run(
        hashedPassword, userID, verifiedHash
    );
    
    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID and password"
      });
    }

    return res.status(200).json({
      updated: true,
      userID
    });
  } catch (error) {

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
});

router.post("/changeAvatar", (req, res) => {
  try {
    const { avatar, userID } = req.body;

    const result = user.changeAvatar.run(avatar, userID);
    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID"
      });
    }

    return res.status(200).json({
      updated: true,
      userID,
      avatar
    });
  } catch (error) {

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
});

router.get("/profile", (req, res) => {
  try {
    const userID = Number(req.query.userID);
    const player = user.getUser.get(userID);

    if (!player) {
      return res.status(404).json({ ok: false, error: "No user matched that userID" });
    }

    return res.json({
      ok: true,
      username: player.username,
      avatar: player.avatar,
      relationships: user.userRelationships.all(userID),
      gifts: user.userProfile.all(userID)
    });
  } catch (error) {
    console.error("Profile failed:", error);
    return res.status(500).json({ ok: false, error: "Profile failed" });
  }
});

router.post("/deleteAccount", (req, res) => {
  try {
    const userID = Number(req.body.userID);

    if (!Number.isInteger(userID)) {
      return res.status(400).json({ deleted: false, error: "userID is required" });
    }

    const result = user.deleteUser(userID);

    if (result.changes === 0) {
      return res.status(404).json({ deleted: false, error: "No user matched that userID" });
    }

    return res.json({ deleted: true });
  } catch (error) {
    console.error("Delete failed:", error);
    return res.status(500).json({ deleted: false, error: "Delete failed" });
  }
});

router.post("/updateFavor", (req, res) => {
  try {
    const { favor, userID, godID } = req.body;

    const result = user.updateFavor.run(favor, userID, godID);
    console.log(result);
    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID and godID"
      });
    }

    return res.status(200).json({
      updated: true,
      userID,
      godID,
      favor
    });
  } catch (error) {

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
})


router.post("/updateRelationship", (req, res) => {
  try {
    const { favor, offeringsMade, userID, godID } = req.body;

    const result = user.updateRelationship.run(favor, offeringsMade, userID, godID);
    console.log(result);
    const updated = result.changes > 0;

    if (!updated) {
      return res.status(404).json({
        updated: false,
        error: "No user matched that userID and godID"
      });
    }

    return res.status(200).json({
      updated: true,
      userID,
      godID,
      favor,
      offeringsMade
    });
  } catch (error) {

    console.error("Update failed:", error);
    return res.status(500).json({
      updated: false,
      error: error.message
    });
  }
})



module.exports = router;
