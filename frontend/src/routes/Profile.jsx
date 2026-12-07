import {useState, useEffect, useRef, startTransition} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {getProfile, saveAvatar, getQuizScores} from '../utils/demoServer.js';
import {avatars, avatarPicture, avatarName, avatarToNumber, avatarFromNumber} from '../data/avatars.js';
import {describeRelationship, FAVOUR_GOD} from '../utils/relationship.js';
import {zeusPoses, poseForFavour} from '../data/zeusPoses.js';
import godIds from '../data/godIds.js';
import {giftPicture} from '../utils/giftPictures.js';
import CardCorners from '../components/CardCorners.jsx';
import GoldDivider from '../components/GoldDivider.jsx';
import DeleteAccount from '../components/DeleteAccount.jsx';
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

/** Asks for the player's best quiz scores: {ok, scores: [{godName, best, total}]}. */
function loadQuizScores(){
  // TODO BACKEND: quiz scores aren't saved on the server yet, so they come from the pretend server like the Quiz page
  return getQuizScores();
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

/**
 * The gods the player has met: the ones whose picture appeared while Zeus talked about them.
 * Accepts names ('Athena' / 'athena') or godIDs (3). Returns a list of lowercase names.
 * TODO BACKEND: the profile reply needs metGods (Nick, agreed 7 Dec); until then nobody is met yet.
 */
function readMetGods(list){
  if (!Array.isArray(list)) {return [];}
  const names = Object.keys(godIds);
  return list
    .map((item) => (typeof item === 'number' ? names.find((name) => godIds[name] === item) : String(item).toLowerCase()))
    .filter((name) => names.includes(name));
}

/** Turns the quiz scores reply into {athena: {best, total}}, keeping only sensible numbers (NFR-12). */
function readQuizScores(reply){
  const scores = {};
  if (reply && reply.ok === true && Array.isArray(reply.scores)){
    reply.scores.forEach((item) => {
      if (item && typeof item.godName === 'string' && Number.isInteger(item.best) && Number.isInteger(item.total)){
        scores[item.godName.toLowerCase()] = {best: item.best, total: item.total};
      }
    });
  }
  return scores;
}

/** Turns the server's reply into the profile the page shows, or null if the reply doesn't make sense (NFR-12). */
function readProfile(reply){
  if (!reply || reply.ok !== true) {return null;}

  // Keep only relationships that have a god name and a number, kept between 0 and 100
  const levels = {};
  if (Array.isArray(reply.relationships)){
    reply.relationships.forEach((item) => {
      if (item && typeof item.godName === 'string' && Number.isFinite(item.favor)){
        levels[item.godName.toLowerCase()] = Math.min(100, Math.max(0, item.favor));
      }
    });
  }

  // Keep only gifts that have a name (giftName and groupName come from the database)
  const gifts = Array.isArray(reply.gifts)
    ? reply.gifts
      .filter((gift) => gift && typeof gift.giftName === 'string' && gift.giftName !== '')
      .map((gift) => ({name: gift.giftName, type: typeof gift.groupName === 'string' ? gift.groupName : ''}))
    : [];

  return {
    username: typeof reply.username === 'string' ? reply.username : '',
    avatar: avatarFromNumber(reply.avatar),
    levels,
    metGods: readMetGods(reply.metGods),
    gifts,
  };
}

/** One gift: its picture (or a gift box icon if we have no art for it), name and type. */
function GiftItem({name, type}){
  const picture = giftPicture(name);

  return (
    <li className="gift-item">
      {/* Decorative: the gift's name is written right next to it */}
      {picture ? (
        <img className="gift-picture" src={picture} alt="" width="56" height="56"/>
      ) : (
        <svg className="gift-picture gift-box" viewBox="0 0 24 24" width="56" height="56" aria-hidden="true">
          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1s6 1 6 1c2-4 6-4 6-1s-6 1-6 1"/>
        </svg>
      )}
      <div>
        <p className="gift-name">{name}</p>
        {type && <p className="gift-type">{type}</p>}
      </div>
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
        <p className="zeus-card-tip">Chat with him and take his quiz to win his favour. Gifts you earn in any quiz can be offered to him.</p>
      </div>
    </section>
  );
}

/** One of the other gods: picture, name, whether you've met them in Zeus's chat and your best quiz score. */
function GodStatus({name, isMet, score}){
  const id = name.toLowerCase();

  return (
    <li className={`god-row ${isMet ? 'god-row-met' : 'god-row-new'}`}>
      {/* Decorative: the god's name is written right next to it (greyed out until you've met them) */}
      <img className="god-row-picture" src={godPictures[`../assets/profile/${id}.webp`]} alt="" width="64" height="64"/>

      <div className="god-row-info">
        <h4>{name}</h4>
        <p className="god-row-word">
          <FeatherIcon/>
          {isMet ? "Met in Zeus's chat" : 'Not met yet'}
        </p>
        {/* Nothing here if the scores couldn't be loaded */}
        {score !== null && (
          <p className="god-row-quiz">{score ? `Best quiz score: ${score.best} of ${score.total}` : 'Quiz not taken yet'}</p>
        )}
      </div>
    </li>
  );
}

// Used when no onAvatarChange is passed (one shared function, so the page doesn't keep reloading)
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
  const [quizScores, setQuizScores] = useState(null);
  const changeRef = useRef(null);
  const wasPicking = useRef(false);
  const navigate = useNavigate();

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

  // Load the best quiz scores; if they can't be loaded, the page just doesn't show them
  useEffect(() => {
    let isCurrent = true;
    loadQuizScores()
      .then((reply) => {
        if (isCurrent) {setQuizScores(readQuizScores(reply));}
      })
      .catch(() => {});
    return () => {isCurrent = false;};
  }, [attempt]);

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
    <main className="profile-page">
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

            {/* The other gods, in the same groups as God Selection: met or not, and the best quiz score */}
            <section className="profile-section" aria-labelledby="other-gods-heading">
              <h2 id="other-gods-heading">The other gods</h2>
              <p className="profile-note">
                You meet them when Zeus tells you about them. <Link to="/travel">Take their quizzes</Link> to earn gifts for Zeus.
              </p>

              {godGroups.map((group) => (
                <div key={group.name} className="god-group-block">
                  <h3>{group.name}</h3>
                  <ul className="god-rows">
                    {group.gods.filter((name) => name !== FAVOUR_GOD).map((name) => (
                      <GodStatus
                        key={name}
                        name={name}
                        isMet={profile.metGods.includes(name.toLowerCase())}
                        score={quizScores === null ? null : quizScores[name.toLowerCase()] ?? false}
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
                    <GiftItem key={`${gift.name}-${index}`} name={gift.name} type={gift.type}/>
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
