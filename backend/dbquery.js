/**
 * @module backend/dbquery
 * @description Endpoints for inserting and retrieveing data from the database.
 */

/** Helper function to query database When passing data into these functions they MUST be in the correct order with the EXACT same name.
So if URLSearchParams state {email, password} this is the order and names you must use. */


/**
 * Fetches the users email.
 * @param {string} email - The email to fetch
 * @return {object} - Returns true/false with any errors.
 */ 
export async function fetchEmail(email){
  const params = new URLSearchParams({email});
  const res = await fetch(`/api/user/userEmail/?${params.toString()}`);
  if (!res.ok){
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Checks whether the supplied login credentials are valid.
 * @param {object} details - The user's email and password.
 * @returns {Promise<object>} The authentication result.
 */
export async function fetchUser(details) {
    const { email, password } = details;

    const res = await fetch('/api/user/userInfo', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
        throw new Error(`ERROR ${res.status}`);
    }

    return await res.json();
}

/**
 * Adds a user to the database.
 * @param {object} details - Contains: username, password, email, dob and date of creation.
 * @return {object} - Returns the user, or null with any errors.
 * */
export async function addUser(details) {
  try {
    const username = details.username;
    const pass = details.password;
    const email = details.email;
    const dob = details.dateOfBirth;
    const date = details.date;

    const res = await fetch('/api/user/addUser', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, pass, email, dob, date })
    });

    const data = await res.json().catch(() => ({}));
    console.log('addUser response:', res.status, data);

    if (!data.inserted) return null;
    
    return { userID: data.userID, username: data.username, avatar: data.avatar };

  } catch (error) {
    console.error('Error adding user', error);
    return null;
  }
}

/**
 * Fetches a single relationship for the currently logged in user.
 * @param {integer} userID - The current logged in user.
 * @param {integer} godID - The god that the user is currently talking to.
 * @return {object} - Returns true/false with any errors.
 * */
export async function fetchRelationship(userID, godID){
  const params = new URLSearchParams({userID, godID});

  const res = await fetch(`/api/user/userRelationship/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetches all the god relationships for the logged in user.
 * @param {integer} userID - The current logged in user.
 * @return {object} - Returns true/false with any errors.
 * */
export async function fetchRelationships(userID){
  const params = new URLSearchParams({userID});
  console.log("params", params); 
  const res = await fetch(`/api/user/userRelationships/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetches the users profile that contains the gifts they have obtained.
 * @param {integer} userID - The userID of the profile to fetch.
 * @return {object} - Returns true/false with any errors.
 */
export async function fetchProfile(userID){
  const params = new URLSearchParams({userID});
  console.log("params", params); 
  const res = await fetch(`/api/user/userProfile/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetches the chat for the god the user is speaking to.
 * @param {integer} userID - The currently logged in users ID.
 * @param {integer} godID - The ID of the god that the user is talking to.
 * @return {object} - Returns true/false and the info requested or an error.
 */
export async function fetchChat(userID, godID){
  const params = new URLSearchParams({userID, godID});
  console.log("params", params); 
  const res = await fetch(`/api/user/userHistory/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Adds users and gods messages to the database.
 * @param {object} details - Message details containing, sender, message, timestamp, userID and godID.
 * @return {object} - Returns true/false and the info requested or an error.
 * */
export async function addMessage(details) {
  try {
    const sender = details.sender;
    const message = details.message;
    const timestamp = details.timestamp;
    const userID = details.userID;
    const godID = details.godID;

    const res = await fetch('/api/user/addMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender, message, timestamp, userID, godID })
    });

    const data = await res.json().catch(() => ({}));
    console.log('addMessage response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Fetches all the god names.
 * @return {object} - Returns true/false and the info requested or an error.
 */
export async function fetchGods(){
  const res = await fetch(`/api/god/godNames`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Gets every database field for each god.
 * @return {object} - Returns true/false and the info requested or an error. 
 */
export async function fetchGodInfo(){
  const res = await fetch(`/api/god/godInfo`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetches a single god from the database.
 * @param {godID} - The id of the god to fetch.
 * @return {object} - Returns true/false and the info requested or an error. 
 */
export async function fetchGod(godID){
  const params = new URLSearchParams({godID});
  console.log("params", params); 
  const res = await fetch(`/api/god/getGod/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetch every gift and their fields.
 * @return {object} - Returns true/false and the info requested or an error.  
 */
export async function fetchGifts(){
  const res = await fetch(`/api/gift/gifts`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetch a single gift and their fields.
 * @param {integer} giftID - The id of the gift to fetch.
 * @return {object} - Returns true/false and the info requested or an error.  
 */
export async function fetchGift(giftID){
  const params = new URLSearchParams({giftID});
  console.log("params", params); 
  const res = await fetch(`/api/gift/gift/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetches all the gift groups.
 * @return {object} - Returns true/false and the info requested or an error.
 */
export async function fetchGiftGroups(){
  const res = await fetch(`/api/gift/giftGroups`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Fetch a single gift group.
 * @param {integer} groupID - The id of the group to fetch.
 * @return {object} -  Returns true/false and the info requested or an error.
 */
export async function fetchGiftGroup(groupID){
  const params = new URLSearchParams({groupID});
  console.log("params", params); 
  const res = await fetch(`/api/gift/giftGroup/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`ERROR ${res.status}`);
  }

  return await res.json();
}

/**
 * Add a gift to the database.
 * @param {object} details - The giftID and the userID it belongs to.
 * @return {object} - Returns true/false and the info requested or an error.
 */
export async function addGift(details) {
  try {
    const userID = details.userID;
    const giftID = details.giftID;


    const res = await fetch('/api/gift/addGift', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userID, giftID })
    });

    const data = await res.json().catch(() => ({}));
    console.log('addGift response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Removes a gift from the database.
 * @param {object} details - Contains the id for the gift to remove and the user to remove it from.
 * @return {object} - Returns true/false and the info requested or an error.
 */
export async function removeGift(details) {
  try {
    const userID = details.userID;
    const giftID = details.giftID;


    const res = await fetch('/api/gift/deleteGift', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userID, giftID })
    });

    const data = await res.json().catch(() => ({}));
    console.log('removeGift response:', res.status, data);

    return Boolean(data.deleted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Changes the users username only if the email and password is correct.
 * @param {object} details - Contains newUsername, userID and password.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function changeUsername(details) {
  try {
    const { newUsername, userID, password } = details;

    const res = await fetch('/api/user/changeUsername', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newUsername, userID, password })
    });

    const data = await res.json().catch(() => ({}));
    console.log('changeUsername response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Changes the users email only if the email and passowrd is correct.
 * @param {object} details - Contains newEmail, userID and password.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function changeEmail(details) {
  try {
    const { newEmail, userID, password } = details;

    const res = await fetch('/api/user/changeEmail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newEmail, userID, password })
    });

    const data = await res.json().catch(() => ({}));
    console.log('changeEmail response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Change the users password only if the email and current password is correct.
 * @param {object} details - Contains newPassword, email and currentPassword.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function changePassword(details) {
  try {
    const { newPassword, userID, password } = details;

    const res = await fetch('/api/user/changePassword', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPassword, userID, password })
    });

    const data = await res.json().catch(() => ({}));
    console.log('changePassword response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error adding user', error);
    return false;
  }
}

/**
 * Changes the avatar for the current user. 
 * @param {object} details - The avatar and userID.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function changeAvatar(details) {
  try {
    const { avatar, userID } = details;

    const res = await fetch('/api/user/changeAvatar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ avatar, userID })
    });
    

    const data = await res.json().catch(() => ({}));
    console.log('changeAvatar response:', res.status, data);

    return Boolean(data.inserted);
  } catch (error) {
    console.error('Error changing avatar', error);
    return false;
  }
}

/**
 * Updates the favor value for the god the user is talking to. 
 * @param {object} details - The favor, userID and godID.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function updateFavor(details) {
  try {
    const { favor, userID, godID } = details;

    const res = await fetch('/api/user/updateFavor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favor, userID, godID })
    });
    

    const data = await res.json().catch(() => ({}));
    console.log('Update Favor response:', res.status, data);

    return Boolean(data.updated);
  } catch (error) {
    console.error('Error Updating Favor', error);
    return false;
  }
}

/**
 * Updates the favor value for the god the user is talking to. 
 * @param {object} details - The favor, userID and godID.
 * @return {object} - Returns true/false and an error or success message.
 */
export async function updateRelationship(details) {
  try {
    const { favor, offeringsMade, userID, godID } = details;

    const res = await fetch('/api/user/updateRelationship', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favor, offeringsMade, userID, godID })
    });
    

    const data = await res.json().catch(() => ({}));
    console.log('Update relationship response:', res.status, data);

    return Boolean(data.updated);
  } catch (error) {
    console.error('Error Updating Relationship', error);
    return false;
  }
}
