/**
 * @module frontend/src/App
 * @description The whole app: the pages and their addresses, who is logged in, and the parts every page shares (navbar, footer, clouds).
 */

import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PageTitle from './components/PageTitle.jsx';
import CloudTravel from './components/CloudTravel.jsx';
import Home from './routes/Home.jsx';
import Chat from './routes/Chat.jsx';
import Registration from './routes/Registration.jsx';
import Login from './routes/Login.jsx';
import ForgotPassword from './routes/ForgotPassword.jsx';
import ResetPassword from './routes/ResetPassword.jsx';
import Profile from './routes/Profile.jsx';
import Quiz from './routes/Quiz.jsx';
import GodSelection from './components/GodSelection.jsx';
import GodChat from './components/GodChat.jsx';
import {DEFAULT_AVATAR, avatarFromNumber} from './data/avatars.js';
import {getProfile} from './utils/demoServer.js';
import GodProfile from './components/GodProfile.jsx';
import About from './routes/About.jsx';
import Privacy from './routes/Privacy.jsx';
import Terms from './routes/Terms.jsx';
import NotFound from './routes/NotFound.jsx';
import './App.css';

/** Shows the given text in a pop-up (an early test helper, not used anywhere). */
function test(test){
  alert(test);
}

/** Defines the application's pages and login-only routes. */
function App() {
  // TODO BACKEND: Check the user's login session when the app starts
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [avatar, setAvatar] = useState(DEFAULT_AVATAR);
  // Who is logged in (the database's userID), so the chat can tell Nick's server who's talking
  const [userID, setUserID] = useState(null);

  // After logging in, remember who it is and show their profile picture in the navbar
  const handleLogin = (player = {}) => {
    setIsLoggedIn(true);
    setUserID(typeof player.userID === 'number' ? player.userID : null);
    if (typeof player.avatar === 'number') {
      setAvatar(avatarFromNumber(player.avatar));
      return;
    }
    // TODO BACKEND: Register doesn't send the player back yet; until then ask the pretend server
    getProfile()
      .then((reply) => {
        if (reply && reply.ok === true) {setAvatar(avatarFromNumber(reply.avatar));}
      })
      .catch(() => {});
  };

  // TODO BACKEND: End the user's session on the server when logging out
  const handleLogout = () => {
    setIsLoggedIn(false);
    setAvatar(DEFAULT_AVATAR);
    setUserID(null);
  };

  return (
    <BrowserRouter>
      {/* The tab title follows the page (e.g. "Log in · The Descent") */}
      <PageTitle />
      {/* Lets pages move between the Pantheon and the chat through the clouds */}
      <CloudTravel>
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} avatar={avatar} />

        <Routes>
          <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
          <Route path="/chat" element={<Chat />} />

          <Route
            path="/registration"
            element={<Registration onLogin={handleLogin} />}
          />

          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />

          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Reading pages anyone can open, linked from the footer */}
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Players must log in before accessing god selection or chat */}
          <Route
            path="/travel"
            element={isLoggedIn ? <GodSelection /> : <Navigate to="/login" replace />}
          />

          <Route
            path="/chat/:god"
            element={isLoggedIn ? <GodChat avatar={avatar} userID={userID} /> : <Navigate to="/login" replace />}
          />

          <Route
            path="/quiz/:god"
            element={isLoggedIn ? <Quiz userID={userID} /> : <Navigate to="/login" replace />}
          />

          <Route
            path="/god/:god"
            element={
              isLoggedIn ? <GodProfile /> : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/profile"
            element={isLoggedIn ? <Profile userID={userID} onLogout={handleLogout} onAvatarChange={setAvatar} /> : <Navigate to="/login" replace />}
          />

          {/* Any other address: a friendly message instead of a blank page */}
          <Route path="*" element={<NotFound isLoggedIn={isLoggedIn} />} />
        </Routes>

        <Footer />
      </CloudTravel>
    </BrowserRouter>
  );
}

export default App;