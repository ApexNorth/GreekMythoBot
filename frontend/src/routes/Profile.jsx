/**
 * @module frontend/src/routes/Profile
 * @description Profile page: Zeus's favour, the other gods, the player's gifts, profile picture, log out and delete account (FE-31, FE-32).
 */

import {useState, useEffect, useRef, startTransition} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {getProfile, saveAvatar} from '../utils/demoServer.js';
import {avatars, avatarPicture, avatarName, avatarToNumber, avatarFromNumber} from '../data/avatars.js';
import {describeRelationship, FAVOUR_GOD} from '../utils/relationship.js';
import {zeusPoses, poseForFavour} from '../data/zeusPoses.js';
import {readProfile} from '../utils/serverReplies.js';
import godIds from '../data/godIds.js';
import {godDetails} from '../data/godDetails.js';
import giftDescriptions from '../data/giftDescriptions.js';
import HoverInfo from '../components/HoverInfo.jsx';
import {giftPicture} from '../utils/giftPictures.js';
import CardCorners from '../components/CardCorners.jsx';
import GoldDivider from '../components/GoldDivider.jsx';
import DeleteAccount from '../components/DeleteAccount.jsx';
import ComingSoon from '../components/ComingSoon.jsx';
import './Profile.css';

const USE_FAKE_SERVER = false;

// Small round pictures of each god (assets/profile/zeus.webp ...), found by god id
const godPictures = import.meta.glob('../assets/profile/*.webp', {eager: true, import: 'default'});

// TODO: use Nora's shared list of gods once there is one (same gods and groups as God Selection)
const godGroups = [
  {name: 'Olympians', gods: ['Aphrodite', 'Ares', 'Athena', 'Hermes', 'Poseidon', 'Zeus']},
  {name: 'Titans', gods: ['Atlas', 'Hyperion', 'Kronos', 'Prometheus', 'Rhea', 'Themis']},
  {name: 'Primordials', gods: ['Chaos', 'Chronos', 'Gaia', 'Nyx', 'Tartarus', 'Ouranos']},
];

/**
 * Asks the server for the logged-in player's profile. The server replies with
 * {ok: true, username, avatar (a number, 0 = owl), relationships: [{godName, favor}], gifts: [{giftName, groupName}]}.
 * Throws an error if the server can't be reached.
 */
async function loadProfile(userID){
  // Pretend server (utils/demoServer.js), shared with the Quiz page
  if (USE_FAKE_SERVER) {return getProfile();}

  // built from Alex's userRelationships + userProfile queries
  const response = await fetch(`/api/user/profile?userID=${userID}`);
  return response.json();
}

/**
 * Saves the player's new profile picture. avatar is the picture's number (0-5), as the database stores it.
 * Alex's route replies {updated: true, userID, avatar} or {updated: false, error}.
 */
async function savePicture(avatar, userID){
  if (USE_FAKE_SERVER) {return saveAvatar(avatar);}

  const response = await fetch('/api/user/changeAvatar', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({avatar, userID}),
  });
  return response.json();
}

/** Asks the server which gift group Zeus likes (Alex's route replies [{..., groupName}]). Returns the name or null. */
async function loadZeusGiftGroup(){
  const response = await fetch(`/api/god/getGod?godID=${godIds.zeus}`);
  if (!response.ok) {return null;}
  const rows = await response.json();
  const groupName = Array.isArray(rows) && rows[0] ? rows[0].groupName : null;
  return typeof groupName === 'string' ? groupName : null;
}

/**
 * What the info box says about a gift: what it is, what offering it to Zeus does, and how you got it.
 * zeusGroup is the gift group Zeus likes (null if it couldn't be loaded).
 */
function GiftInfo({name, type, value, zeusGroup}){
  const description = giftDescriptions[name];
  const hasValue = value !== null && value !== undefined;
  let offering = null;
  if (zeusGroup && type) {
    offering = type === zeusGroup
      ? `${type}: Zeus loves these. Offering it raises his favour${hasValue ? ` by ${value}` : ''}.`
      : `${type}: not Zeus's kind of gift. Offering it lowers his favour${hasValue ? ` by ${value}` : ''}.`;
  }

  return (
    <>
      {/* The gift's name is written just above, so the description comes first (in gold, like the gods') */}
      {description && <p className="hover-info-title">{description}</p>}
      {offering && <p>{offering}</p>}
      {/* TODO BACKEND: the server doesn't save which quiz a gift came from. Once the profile reply sends it
          (e.g. gifts: [{..., quizGod: 'athena'}]), say "Earned in Athena's quiz" here. */}
      <p>Earned by scoring 3 or more in a quiz.</p>
    </>
  );
}

/** One gift: its picture (or a gift box icon if we have no art for it), name and type. Hover, Tab or tap for more. */
function GiftItem({name, type, value, zeusGroup}){
  const picture = giftPicture(name);

  return (
    <li>
      <HoverInfo className="gift-item" info={<GiftInfo name={name} type={type} value={value} zeusGroup={zeusGroup}/>}>
        {/* Decorative: the gift's name is written right next to it */}
        {picture ? (
          <img className="gift-picture" src={picture} alt="" width="56" height="56"/>
        ) : (
          <svg className="gift-picture gift-box" viewBox="0 0 24 24" width="56" height="56" aria-hidden="true">
            <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1s6 1 6 1c2-4 6-4 6-1s-6 1-6 1"/>
          </svg>
        )}
        <div className="gift-text">
          <p className="gift-name">{name}</p>
          {type && <p className="gift-type">{type}</p>}
        </div>
      </HoverInfo>
    </li>
  );
}

/** Lets the player pick one of the 6 profile pictures. Escape or Cancel closes it without saving. */
function AvatarPicker({current, isSaving, onSave, onCancel}){
  const [picked, setPicked] = useState(current);
  const checkedRef = useRef(null);

  // Start on the picture the player has now, so arrow keys move between the pictures
  useEffect(() => {
    checkedRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(picked);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && !isSaving) {onCancel();}
  };

  return (
    <form className="avatar-picker" onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <fieldset disabled={isSaving}>
        <legend>Choose your picture</legend>
        <div className="avatar-options">
          {avatars.map((avatar) => (
            <label key={avatar.id} className="avatar-option">
              <input
                type="radio"
                name="avatar"
                ref={avatar.id === current ? checkedRef : undefined}
                checked={picked === avatar.id}
                onChange={() => setPicked(avatar.id)}
              />
              {/* Decorative: the picture's name is written underneath */}
              <img src={avatarPicture(avatar.id)} alt="" width="88" height="88"/>
              <span>{avatar.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="avatar-actions">
        <button type="submit" className="profile-button" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save picture'}</button>
        <button type="button" className="profile-button profile-button-light" onClick={onCancel} disabled={isSaving}>Cancel</button>
      </div>
    </form>
  );
}

/** The feather icon from the wireframe, shown next to how a god feels about you. */
function FeatherIcon(){
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M20 4c-7 0-12 5-12 12v4h4c7 0 12-5 8-16zM4 20l9-9"/>
    </svg>
  );
}

/** Zeus's card: the pose that matches how he feels about the player, the mood in words and his favour out of 100. */
function ZeusCard({level}){
  const {word, mood} = describeRelationship(level);
  const picture = zeusPoses[poseForFavour(level)].frames[0];

  return (
    <section className={`zeus-card god-row-${mood}`} aria-labelledby="zeus-heading">
      {/* Decorative: his name and mood are written right next to it */}
      <img className="zeus-card-picture" src={picture} alt="" width="160" height="240"/>
      <div className="zeus-card-info">
        <h2 id="zeus-heading">{FAVOUR_GOD}</h2>
        <p className="zeus-card-role">King of the gods</p>
        <p className="god-row-word"><FeatherIcon/>{word}</p>
        {level !== undefined && (
          <p className="god-row-level">
            <meter min="0" max="100" value={level} aria-label={`${FAVOUR_GOD}'s favour`}></meter>
            <span>{level} / 100</span>
          </p>
        )}
        <p className="zeus-card-tip">Chat with him to get to know him. Gifts you earn in any god&apos;s quiz can be offered to him.</p>
      </div>
    </section>
  );
}

/**
 * One of the other gods: picture, name and whether you've met them in Zeus's chat.
 * isMet is null when the server doesn't say yet, so nothing is shown.
 * TODO BACKEND: the best quiz score can go here once the server saves it.
 */
function GodStatus({name, isMet}){
  const id = name.toLowerCase();
  const rowClass = isMet === null ? '' : isMet ? ' god-row-met' : ' god-row-new';
  const details = godDetails[id];

  // Hover, Tab or tap shows who the god is (from the same details as the god profile pages)
  const info = details && (
    <>
      <p className="hover-info-title">{details.description}</p>
      <p>Symbols: {details.symbols}.</p>
    </>
  );

  return (
    <li>
      <HoverInfo className={`god-row${rowClass}`} info={info}>
        {/* Decorative: the god's name is written right next to it (greyed out until you've met them) */}
        <img className="god-row-picture" src={godPictures[`../assets/profile/${id}.webp`]} alt="" width="64" height="64"/>

        <div className="god-row-info">
          <h4>{name}</h4>
          {isMet !== null && (
            <p className="god-row-word">
              <FeatherIcon/>
              {isMet ? "Met in Zeus's chat" : 'Not met yet'}
            </p>
          )}
        </div>
      </HoverInfo>
    </li>
  );
}

/** Used when no onAvatarChange is passed (one shared function, so the page doesn't keep reloading). */
const doNothing = () => {};

/**
 * Profile page: shows the logged-in player's name, how they're getting on with the gods
 * and their gifts (FE-31, FE-32). onLogout runs when Log out is clicked (FE-04).
 * onAvatarChange tells the navbar which profile picture to show.
 */
function Profile({userID = null, onLogout = () => {}, onAvatarChange = doNothing}){
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const [isPicking, setIsPicking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [pictureMessage, setPictureMessage] = useState({text: '', isError: false});
  const changeRef = useRef(null);
  const wasPicking = useRef(false);
  const navigate = useNavigate();

  // Which gift group Zeus likes, for the gift info boxes (left out of them if it can't be loaded)
  const [zeusGroup, setZeusGroup] = useState(null);
  useEffect(() => {
    let isCurrent = true;
    loadZeusGiftGroup()
      .then((group) => {
        if (isCurrent) {setZeusGroup(group);}
      })
      .catch(() => {});
    return () => {isCurrent = false;};
  }, []);

  // Load the profile when the page opens, and again when "Try again" is clicked
  useEffect(() => {
    let isCurrent = true;
    loadProfile(userID)
      .then((reply) => {
        if (!isCurrent) {return;}
        const newProfile = readProfile(reply);
        setProfile(newProfile);
        setStatus(newProfile ? 'ready' : 'broken');
        if (newProfile) {onAvatarChange(newProfile.avatar);}
      })
      .catch(() => {
        if (isCurrent) {setStatus('offline');}
      });
    // Ignore a reply that arrives after the player has left the page
    return () => {isCurrent = false;};
  }, [attempt, onAvatarChange, userID]);

  // When the picture picker closes, put the keyboard focus back on "Change picture"
  useEffect(() => {
    if (!isPicking && wasPicking.current) {changeRef.current?.focus();}
    wasPicking.current = isPicking;
  }, [isPicking]);

  // "Try again" after an error: show the loading message and ask again
  const handleRetry = () => {
    setStatus('loading');
    setAttempt(attempt + 1);
  };

  // Open the picture picker
  const handleChangePicture = () => {
    setPictureMessage({text: '', isError: false});
    setIsPicking(true);
  };

  // Save the picked picture, then close the picker (it stays open if saving didn't work)
  const handleSavePicture = async (avatar) => {
    setPictureMessage({text: '', isError: false});
    setIsSaving(true);
    try {
      const reply = await savePicture(avatarToNumber(avatar), userID);
      if (reply && reply.updated === true && avatarFromNumber(reply.avatar) === avatar){
        setProfile({...profile, avatar});
        onAvatarChange(avatar);
        setIsPicking(false);
        setPictureMessage({text: `Picture changed to ${avatarName(avatar)}.`, isError: false});
      } else {
        setPictureMessage({text: "We couldn't save your picture. Please try again.", isError: true});
      }
    } catch {
      setPictureMessage({text: "We can't reach the server right now. Please try again in a moment.", isError: true});
    }
    setIsSaving(false);
  };

  // Log out the same way as the navbar: go home first, then forget the login
  const handleLogout = () => {
    navigate('/');
    startTransition(() => onLogout());
  };

  return (
    <main id="main" className="profile-page">
      <section className="profile-card" aria-busy={status === 'loading'}>
        <CardCorners/>
        <h1>Profile</h1>
        <GoldDivider kind="titans"/>

        {status === 'loading' && <p className="profile-note" role="status">Loading your profile...</p>}

        {/* Something went wrong: say what, never a blank page (NFR-06) */}
        {(status === 'offline' || status === 'broken') && (
          <div className="profile-error" role="alert">
            <p>
              {status === 'offline'
                ? "We can't reach the server right now. Please try again in a moment."
                : 'Something went wrong loading your profile. Please try again.'}
            </p>
            <button type="button" className="profile-button" onClick={handleRetry}>Try again</button>
          </div>
        )}

        {status === 'ready' && (
          <>
            {/* The player's profile picture, with a button to pick a different one */}
            <img className="profile-avatar" src={avatarPicture(profile.avatar)} alt={`Your profile picture: ${avatarName(profile.avatar)}`} width="120" height="120"/>
            <p className="profile-hello">{profile.username ? `Hello, ${profile.username}!` : 'Hello!'}</p>
            {isPicking ? (
              <AvatarPicker
                current={profile.avatar}
                isSaving={isSaving}
                onSave={handleSavePicture}
                onCancel={() => setIsPicking(false)}
              />
            ) : (
              <button type="button" ref={changeRef} className="profile-button profile-button-light" onClick={handleChangePicture}>Change picture</button>
            )}
            <p className={`avatar-message${pictureMessage.isError ? ' avatar-message-error' : ''}`} role="status">{pictureMessage.text}</p>
            <p className="profile-note">See how you&apos;re getting on with Zeus, and what you&apos;ve learned about the other gods.</p>

            {/* Zeus is the only god with favour (team decision, 7 Dec) */}
            <ZeusCard level={profile.levels[FAVOUR_GOD.toLowerCase()]}/>

            {/* The other gods, in the same groups as God Selection, and whether you've met them (once the server says) */}
            <section className="profile-section" aria-labelledby="other-gods-heading">
              <h2 id="other-gods-heading">The other gods</h2>
              <p className="profile-note">
                You meet them when Zeus tells you about them. <Link to="/travel">Take their quizzes</Link> to earn gifts for Zeus.
              </p>
              <ComingSoon
                title="Get to know the other gods"
                now="Their quizzes earn gifts you can offer to Zeus."
              />

              {godGroups.map((group) => (
                <div key={group.name} className="god-group-block">
                  <h3>{group.name}</h3>
                  <ul className="god-rows">
                    {group.gods.filter((name) => name !== FAVOUR_GOD).map((name) => (
                      <GodStatus
                        key={name}
                        name={name}
                        isMet={profile.metGods === null ? null : profile.metGods.includes(name.toLowerCase())}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Gifts on the player's profile (PROFILE.gifts in the ERD, bottom row of the wireframe) */}
            <section className="profile-section" aria-labelledby="gifts-heading">
              <h2 id="gifts-heading">Gifts</h2>
              {profile.gifts.length === 0 ? (
                <p className="profile-note">No gifts yet.</p>
              ) : (
                <ul className="gift-list">
                  {profile.gifts.map((gift, index) => (
                    <GiftItem key={`${gift.name}-${index}`} name={gift.name} type={gift.type} value={gift.value} zeusGroup={zeusGroup}/>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}

        {/* Log out and Delete account are always here, even if the profile didn't load */}
        {status !== 'loading' && (
          <div className="profile-logout">
            <button type="button" className="profile-button" onClick={handleLogout}>Log out</button>
            <DeleteAccount userID={userID} onDeleted={handleLogout}/>
          </div>
        )}
      </section>
    </main>
  );
}

export default Profile;
