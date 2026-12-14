/**
 * @module frontend/src/components/Navbar
 * @description The bar at the top of every page: logo, links, profile picture, sound button and log out.
 */

import {NavLink, useNavigate} from 'react-router-dom';
import './Navbar.css';
import { startTransition, useState, useEffect } from 'react';
import {avatarPicture} from '../data/avatars.js';
import SoundToggle from './SoundToggle.jsx';

// TODO: change this to the god selection page's address once that page is in main.
const TRAVEL_PAGE = '/travel';

/**
 * Top navigation bar shown on every page. NavLink highlights the page you're on.
 * isLoggedIn picks which links show; onLogout runs when Log out is clicked.
 * avatar is the player's profile picture id (e.g. 'owl'), shown as the Profile link.
 */
function Navbar({isLoggedIn, onLogout, avatar}){
  const navigate = useNavigate();
  const [serverStatus, setServerStatus] = useState('checking');

  // Check whether the backend server is responding
  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await fetch('/api');
        setServerStatus(response.ok ? 'online' : 'offline');
      } catch {
        setServerStatus('offline');
      }
    };

    checkServer();

    // Recheck the connection every 30 seconds
    const interval = setInterval(checkServer, 30000);

    return () => clearInterval(interval);
  }, []);

  // Navigate home before updating the login state
  const handleLogout = () => {
    navigate('/');
    startTransition(() => onLogout());
  };

  // "Skip to main content": moves the keyboard focus past the navbar to the page's main part (WCAG 2.4.1)
  const handleSkip = (event) => {
    const main = document.querySelector('main') ?? document.querySelector('h1');
    if (!main) {return;}
    event.preventDefault();
    main.setAttribute('tabindex', '-1');
    main.focus();
  };

  return (
    <>
      {/* Hidden until a keyboard user presses Tab, so they don't have to go through the navbar on every page */}
      <a href="#main" className="skip-link" onClick={handleSkip}>Skip to main content</a>
      <nav className="navbar" aria-label="Main">
        {/* The logo always goes to the homepage, so players can get back to it after logging in */}
        <NavLink to="/" end className="navbar-logo">The Descent</NavLink>
        <div className={`server-status ${serverStatus}`} role="status">
          <span className="server-status-dot" aria-hidden="true"></span>

          {serverStatus === 'checking'
            ? 'Reaching Olympus...'
            : serverStatus === 'online'
              ? 'Olympus connected'
              : 'Olympus unreachable'}
        </div>

        {isLoggedIn ? (
          // Logged in: sound on/off, back to the gods, your profile, and Log out
          <div className="navbar-links">
            <SoundToggle/>
            <NavLink to={TRAVEL_PAGE} className="navbar-link">Gods</NavLink>
            <NavLink to="/profile" className="navbar-link navbar-icon" aria-label="Profile">
              {/* The player's profile picture; alt="" because the link already says "Profile" */}
              <img src={avatarPicture(avatar)} alt="" width="40" height="40"/>
            </NavLink>
            <button type="button" className="navbar-link navbar-button" onClick={handleLogout}>Log out</button>
          </div>
        ) : (
          // Logged out: sound on/off, Log in, and Register as a pill button
          <div className="navbar-links">
            <SoundToggle/>
            <NavLink to="/login" className="navbar-link">Log in</NavLink>
            <NavLink to="/registration" className="navbar-link navbar-button">Register</NavLink>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
