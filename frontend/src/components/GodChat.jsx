import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState, useRef, useEffect, useCallback } from 'react';
import './GodChat.css';
import ParallaxScene from './ParallaxScene.jsx';
import { scenes } from './parallaxScenes.js';
import olympiansDivider from '../assets/selection/olympians-divider.webp';
import titansDivider from '../assets/selection/titans-divider.webp';
import primordialsDivider from '../assets/selection/primordials-divider.webp';
import panelCorner from '../assets/ui/panel-corner.webp';
import { describeRelationship } from '../utils/relationship.js';
import { avatarPicture } from '../data/avatars.js';
import godIds from '../data/godIds.js';
import { zeusPoses, poseForFavour, TALKING_FRAMES } from '../data/zeusPoses.js';

// How long the god "thinks" before the reply appears, counted from when the message was sent.
// Under a second, so a reply is never held back more than a second after it arrives (NFR-05).
const THINKING_TIME = 900;

// How fast the god's words appear: one step every 30 ms, and never more than 100 steps (about 3 seconds)
const TYPING_STEP_TIME = 30;
const TYPING_MAX_STEPS = 100;

// How long each of Zeus's frames shows while he talks
const FRAME_TIME = 200;

/** True if the player has asked their device for less motion (NFR-04). */
function prefersLessMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Waits until THINKING_TIME has passed since startedAt, so the reply doesn't pop up instantly. */
function waitForThinking(startedAt) {
  const timeLeft = THINKING_TIME - (Date.now() - startedAt);
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, timeLeft)));
}

/** Asks the server how much this god likes the player: the same favour (0-100) Nick's chat uses. Returns a number or null. */
async function loadFavour(userID, godID) {
  if (userID === null) return null;
  const response = await fetch(`/api/user/userRelationship?userID=${userID}&godID=${godID}`);
  const rows = await response.json();
  const favor = Array.isArray(rows) && rows[0] ? rows[0].favor : null;
  return typeof favor === 'number' ? Math.min(100, Math.max(0, favor)) : null;
}

/** Sends one message to Nick's chat server. Replies {message, nextState}; nextState goes back with the next message. */
async function sendChatMessage(userID, godID, message, nextState) {
  if (userID === null) throw new Error('Nobody is logged in');
  const response = await fetch('/api/chat/message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userID, godID, message, nextState })
  });
  return response.json();
}

/** Loads the last 10 messages with this god, so a returning player sees where they left off. Returns [{sender, text}]. */
async function loadChatHistory(userID, godID) {
  if (userID === null) return [];
  const response = await fetch(`/api/user/userHistory?userID=${userID}&godID=${godID}`);
  const rows = await response.json();
  if (!Array.isArray(rows)) return [];

  return rows
    .filter((row) => row && typeof row.message === 'string')
    .slice(-10)
    .map((row) => ({ sender: row.sender === 'user' ? 'user' : 'god', text: row.message }));
}

/* God avatar images */

const godImages = import.meta.glob('../assets/gods/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
});

// Stores the information and opening message for each god

const godDetails = {
  zeus: {
    name: 'Zeus',
    description: 'King of the Gods and God of Thunder',
    openingMessage: 'Who dares climb Olympus uninvited?',
  },
  athena: {
    name: 'Athena',
    description: 'Goddess of Wisdom and Strategy',
    openingMessage: 'Wisdom begins with a question. What would you like to know?',
  },
  aphrodite: {
    name: 'Aphrodite',
    description: 'Goddess of Love, Beauty and Desire',
    openingMessage: 'Welcome, dear mortal! Tell me, what does your heart desire?',
  },
  ares: {
    name: 'Ares',
    description: 'God of War and Battle',
    openingMessage: 'Who enters my battlefield? Speak boldly, mortal. What brings you before Ares?',
  },
  hermes: {
    name: 'Hermes',
    description: 'Messenger of the Gods and God of Travel and Communication',
    openingMessage: 'Well, hello there, traveller! Looking for a story or a little adventure?',
  },
  poseidon: {
    name: 'Poseidon',
    description: 'God of the Sea, Earthquakes and Horses',
    openingMessage: 'The seas have brought you to my kingdom, traveller. What would you like to discover?',
  },
  rhea: {
    name: 'Rhea',
    description: 'Titaness of Motherhood and Mother of Zeus',
    openingMessage: 'Welcome, young traveller. Would you like to hear how I saved Zeus from his father?',
  },
  themis: {
    name: 'Themis',
    description: 'Titaness of Justice and Divine Order',
    openingMessage: 'Even the mighty gods must follow divine law. What brings you before me?',
  },
  atlas: {
    name: 'Atlas',
    description: 'Titan Condemned to Hold Up the Heavens',
    openingMessage: 'I have carried the heavens for ages, mortal. What brings you here?',
  },
  hyperion: {
    name: 'Hyperion',
    description: 'Titan of Heavenly Light',
    openingMessage: 'My children bring the Sun, Moon and Dawn. What would you like to know?',
  },
  kronos: {
    name: 'Kronos',
    description: 'King of the Titans and Father of Zeus',
    openingMessage: 'I ruled before the Olympians, mortal. What do you wish to know of my reign?',
  },
  prometheus: {
    name: 'Prometheus',
    description: 'Titan Who Gave Fire to Humanity',
    openingMessage: 'I gave humanity the gift of fire. What knowledge do you seek, mortal?',
  },
  ouranos: {
    name: 'Ouranos',
    description: 'Primordial God of the Sky',
    openingMessage: 'I am Ouranos, the sky above all creation. What would you like to discover about the first gods?',
  },
  chronos: {
    name: 'Chronos',
    description: 'Primordial Personification of Time',
    openingMessage: 'I am Chronos, and time flows through all things. What would you like to discover about eternity?'
  },
  gaia: {
    name: 'Gaia',
    description: 'Primordial Goddess of the Earth',
    openingMessage: 'Welcome, young traveller. I am Gaia, the Earth itself. What would you like to discover about our world?',
  },
  nyx: {
    name: 'Nyx',
    description: 'Primordial Goddess of the Night',
    openingMessage: 'Welcome to my realm, mortal. Even the mighty gods respect the darkness. What mysteries do you seek?',
  },
  tartarus: {
    name: 'Tartarus',
    description: 'Primordial God of the Deepest Abyss',
    openingMessage: 'You have reached the deepest depths, mortal. Few dare to enter my realm. What brings you here?',
  },
  chaos: {
    name: 'Chaos',
    description: 'Primordial Being of the Void and Beginning of Creation',
    openingMessage: 'Before the gods, there was only Chaos. From the endless void, creation began. What would you like to discover?',
  },
};

/* Era decorations */

const eraDividers = {
  olympians: olympiansDivider,
  titans: titansDivider,
  primordials: primordialsDivider
};

const godEras = {
  zeus: 'olympians',
  athena: 'olympians',
  aphrodite: 'olympians',
  ares: 'olympians',
  hermes: 'olympians',
  poseidon: 'olympians',

  atlas: 'titans',
  hyperion: 'titans',
  kronos: 'titans',
  prometheus: 'titans',
  rhea: 'titans',
  themis: 'titans',

  chaos: 'primordials',
  chronos: 'primordials',
  gaia: 'primordials',
  nyx: 'primordials',
  tartarus: 'primordials',
  ouranos: 'primordials'
};

// Reusable decorative corners for both panels
function PanelCorners() {
  return (
    <>
      <img src={panelCorner} className="panel-corner top-left" alt="" />
      <img src={panelCorner} className="panel-corner top-right" alt="" />
      <img src={panelCorner} className="panel-corner bottom-left" alt="" />
      <img src={panelCorner} className="panel-corner bottom-right" alt="" />
    </>
  );
}

/**
 * Writes the text out letter by letter, like an old video game, then calls onDone. The rest of the text is
 * already there but invisible, so the bubble doesn't grow or jump. Screen readers get the whole text at once.
 */
function TypedText({ text, onDone }) {
  const letters = Array.from(text);
  const [shownCount, setShownCount] = useState(() => (prefersLessMotion() ? letters.length : 0));
  const isDone = shownCount >= letters.length;

  // Show a few more letters every step until the whole text is there
  useEffect(() => {
    if (isDone) {
      onDone();
      return;
    }

    const lettersPerStep = Math.ceil(letters.length / TYPING_MAX_STEPS);
    const timer = setTimeout(() => setShownCount((count) => count + lettersPerStep), TYPING_STEP_TIME);
    return () => clearTimeout(timer);
  }, [shownCount, isDone, letters.length, onDone]);

  return (
    <>
      <span className="god-chat-visually-hidden">{text}</span>
      <span aria-hidden="true">
        {letters.slice(0, shownCount).join('')}
        <span className="typed-text-rest">{letters.slice(shownCount).join('')}</span>
      </span>
    </>
  );
}

/**
 * One message from the god, with their picture. isThinking shows the "…" while the reply is on its way.
 * onTypingDone (only for new messages): the text types itself out, then this is called.
 */
function GodMessage({ name, picture, text, isThinking = false, onTypingDone = null }) {
  let content = text;
  if (isThinking) {
    content = <span aria-label={`${name} is thinking`}>{text}</span>;
  } else if (onTypingDone) {
    content = <TypedText key={text} text={text} onDone={onTypingDone} />;
  }

  return (
    <div className="god-message-row">
      <div className="god-chat-avatar">
        <img src={picture} alt="" />
      </div>

      <div className="god-message">
        <span className="god-message-name">{name}</span>
        {content}
      </div>
    </div>
  );
}

/** Chat page for one god: the messages, the god's favour and a link to their quiz. avatar = the player's picture id, userID = who is logged in. */
function GodChat({ avatar, userID = null }) {
  const { god } = useParams();
  const navigate = useNavigate();
  const selectedGod = godDetails[god];
  const godAvatar = godImages[`../assets/gods/${god}.webp`];
  const divider = eraDividers[godEras[god]];

  const godID = godIds[god];

  const [message, setMessage] = useState('');
  const messagesRef = useRef(null);

  // The conversation, saved with the god it belongs to: {god, messages, historyCount, nextState, isWaiting, isTalking}
  // isTalking = the god's newest message is still typing out
  const [chat, setChat] = useState(null);
  const isChatLoaded = chat !== null && chat.god === god;
  const messages = isChatLoaded ? chat.messages : [];
  const isWaiting = isChatLoaded && chat.isWaiting;
  const isTalking = isChatLoaded && chat.isTalking;
  // Nick's server needs to know who is talking; without a userID the god can't reply.
  // Send waits until the god has finished "speaking", like in old games.
  const canChat = isChatLoaded && !isWaiting && !isTalking && userID !== null;

  // Load the last messages with this god when the page opens (a new conversation if there are none or it fails)
  useEffect(() => {
    if (!godID) return;
    let isCurrent = true;

    const startChat = (history) => {
      if (!isCurrent) return;
      // With no earlier messages, the god's greeting types itself out
      const isGreeting = history.length === 0;
      setChat({ god, messages: history, historyCount: history.length, nextState: null, isWaiting: false, isTalking: isGreeting });
    };

    loadChatHistory(userID, godID).then(startChat).catch(() => startChat([]));

    return () => {
      isCurrent = false;
    };
  }, [god, godID, userID]);

  // The god's favour from the server, saved with the god it belongs to (favor is null if it couldn't be loaded)
  const [favourReply, setFavourReply] = useState(null);
  const isFavourLoaded = favourReply !== null && favourReply.god === god;
  const favour = isFavourLoaded ? favourReply.favor : null;

  // Load the god's favour from the database when the page opens (the number Nick's chat server uses)
  useEffect(() => {
    if (!godID) return;
    let isCurrent = true;

    loadFavour(userID, godID)
      .then((level) => {
        if (isCurrent) setFavourReply({ god, favor: level });
      })
      .catch(() => {
        if (isCurrent) setFavourReply({ god, favor: null });
      });

    // Ignore a reply that arrives after the player has moved to another god
    return () => {
      isCurrent = false;
    };
  }, [god, godID, userID]);

  // Called when the god's newest message has finished typing out
  const stopTalking = useCallback(() => {
    setChat((current) => (current === null ? current : { ...current, isTalking: false }));
  }, []);

  // Zeus's pose: thinking while he answers, otherwise how he feels about the player (placeholder pictures for now)
  const pose = isWaiting ? 'thinking' : poseForFavour(favour);
  const [shownPose, setShownPose] = useState(pose);
  const [leavingPose, setLeavingPose] = useState(null);
  if (pose !== shownPose) {
    setLeavingPose(shownPose);
    setShownPose(pose);
  }

  // While Zeus thinks or talks, the frames of his pose play in turn so he moves his arm (not with reduce motion)
  const isMoving = god === 'zeus' && (isWaiting || isTalking);
  const [frameStep, setFrameStep] = useState(0);
  useEffect(() => {
    if (!isMoving || prefersLessMotion()) return;
    const timer = setInterval(() => setFrameStep((step) => step + 1), FRAME_TIME);
    return () => clearInterval(timer);
  }, [isMoving]);
  const shownFrame = isMoving && !prefersLessMotion() ? TALKING_FRAMES[frameStep % TALKING_FRAMES.length] : 0;

  // The old pose fades out, then the new one fades in (only Zeus has poses).
  // All 3 frames of the pose are on the page so they're loaded; only the current one is visible.
  const zeusPictures = god !== 'zeus' ? null : [
    leavingPose && { key: `leaving-${leavingPose}`, src: zeusPoses[leavingPose].frames[0], className: 'zeus-pose-leaving' },
    ...zeusPoses[shownPose].frames.map((frame, index) => ({
      key: `${shownPose}-${index}`,
      src: frame,
      className: index === shownFrame ? 'zeus-pose-entering' : 'zeus-pose-entering zeus-frame-hidden',
    })),
  ].filter(Boolean);

  let favourText = 'Loading...';
  let favourWord = 'Loading...';
  if (isFavourLoaded && favour === null) {
    favourText = '–';
    favourWord = "Couldn't load it";
  } else if (isFavourLoaded) {
    favourText = `${favour}%`;
    favourWord = describeRelationship(favour).word;
  }

  // Automatic scrolling when new message is added
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [chat]);

  /** Adds entries to the conversation, but only if it still belongs to the god they were for. */
  function addToChat(forGod, entries, changes = {}) {
    setChat((current) => {
      if (current === null || current.god !== forGod) return current;
      return { ...current, ...changes, messages: [...current.messages, ...entries] };
    });
  }

  // Show the player's message, send it to the server, then show the god's reply (or a message if it failed)
  function handleSend() {
    const text = message.trim();
    if (text === '' || !canChat) return;

    const sentFor = god;
    const startedAt = Date.now();
    addToChat(sentFor, [{ sender: 'user', text }], { isWaiting: true });
    setMessage('');

    sendChatMessage(userID, godID, text, chat.nextState)
      .then(async (reply) => {
        if (!reply || typeof reply.message !== 'string') throw new Error('Unexpected reply');
        const nextState = typeof reply.nextState === 'string' ? reply.nextState : null;
        await waitForThinking(startedAt);
        addToChat(sentFor, [{ sender: 'god', text: reply.message, isNew: true }], { nextState, isWaiting: false, isTalking: true });
      })
      .catch(() => {
        const problem = `${selectedGod.name} couldn't hear you just now. Please try again in a moment.`;
        addToChat(sentFor, [{ sender: 'error', text: problem }], { isWaiting: false });
      });
  }

  // Move background layers when the mouse moves
  function handleMouseMove(event) {
    const layers = scenes[god];

    if (!layers) return;

    const area = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - area.left) / area.width - 0.5;
    const y = (event.clientY - area.top) / area.height - 0.5;

    const page = event.currentTarget;
    page.style.setProperty('--parallax-duration', '180ms');

    layers.forEach((layer) => {
      page.style.setProperty(
        `--${layer.id}-shift`,
        `${-x * layer.depth}px, ${-y * layer.depth}px`
      );
    });
  }

  // Return layers to original position
  function handleMouseLeave(event) {
    const layers = scenes[god];

    if (!layers) return;

    const page = event.currentTarget;
    page.style.setProperty('--parallax-duration', '900ms');

    layers.forEach((layer) => {
      page.style.removeProperty(`--${layer.id}-shift`);
    });
  }


  return (
    <main
      className={`god-chat-preview ${god}-chat-preview god-chat--${godEras[god] ?? 'olympians'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <ParallaxScene god={god} characterPictures={zeusPictures} />

      <Link to="/travel" className="god-chat-back">
        <span aria-hidden="true">←</span> Back to God Selection
      </Link>

      {!selectedGod && (
        <p className="god-chat-missing" role="status">
          We couldn't find that god. Go back and choose one from the Gods page.
        </p>
      )}

      {selectedGod && (
        <div className="god-chat-layout">

          {/* Main chat panel */}
          <div className="god-chat-panel">

            <PanelCorners />
            <h1>{selectedGod.name}</h1>
            <p>{selectedGod.description}</p>

            <div className="god-chat-divider" aria-hidden="true">
              <img src={divider} alt="" />
              <span>✦</span>
              <img src={divider} alt="" />
            </div>

            {/* The conversation: earlier messages (if any), or the god's greeting, then this visit's messages */}
            <div className="god-chat-messages" ref={messagesRef} role="log" aria-label={`Chat with ${selectedGod.name}`}>
              {isChatLoaded && chat.historyCount > 0 && (
                <p className="god-chat-note">Your last messages with {selectedGod.name}</p>
              )}

              {isChatLoaded && chat.historyCount === 0 && (
                <GodMessage name={selectedGod.name} picture={godAvatar} text={selectedGod.openingMessage} onTypingDone={stopTalking} />
              )}

              {messages.map((entry, index) => {
                if (entry.sender === 'god') {
                  return (
                    <GodMessage
                      key={index}
                      name={selectedGod.name}
                      picture={godAvatar}
                      text={entry.text}
                      onTypingDone={entry.isNew ? stopTalking : null}
                    />
                  );
                }

                if (entry.sender === 'error') {
                  return <p key={index} className="god-chat-note god-chat-error">{entry.text}</p>;
                }

                return (
                  <div key={index} className="god-message-row user-message-row">
                    <div className="god-message user-message">
                      <span className="god-message-name">You</span>
                      {entry.text}
                    </div>

                    <div className="god-chat-avatar user-chat-avatar">
                      <img src={avatarPicture(avatar)} alt="" />
                    </div>
                  </div>
                );
              })}

              {isWaiting && (
                <GodMessage name={selectedGod.name} picture={godAvatar} text="…" isThinking />
              )}

              {userID === null && (
                <p className="god-chat-note god-chat-error">
                  We couldn't find your account details, so {selectedGod.name} can't reply yet. Please log out and log in again.
                </p>
              )}
            </div>

            <div className="god-chat-input">
              <input
                type="text"
                maxLength={200}
                placeholder={`Ask ${selectedGod.name} a question...`}
                aria-label={`Message to ${selectedGod.name}`}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSend();
                  }
                }}
              />

              <button type="button" onClick={handleSend} disabled={!canChat}>
                {isWaiting ? 'Sending...' : 'Send'}
              </button>
            </div>
          </div>

          {/* Interaction panel */}
          <aside className="god-interaction-panel">
            <PanelCorners />
            <h2>Divine Favour</h2>

            <div className="god-favour">
              <div className="god-favour-heading">
                <span>♡ Favour</span>
                <span>{favourText}</span>
              </div>

              <progress
                className="god-favour-meter"
                value={favour ?? 0}
                max={100}
                aria-label="Divine favour"
              />

              <div className="god-favour-actions">
                <div className="god-relationship">
                  <span>Relationship</span>
                  <strong>{favourWord}</strong>
                </div>
              </div>
            </div>

            <div className="god-gifts-given">
              <span>Offerings Made</span>
              <strong>0</strong>
            </div>

            <button
              type="button"
              className="god-interaction-button"
              disabled
              title="Offerings coming soon"
            >
              <span aria-hidden="true">🏛️</span> Make an Offering
            </button>

            <button
              type="button"
              className="god-interaction-button"
              onClick={() => navigate(`/quiz/${god}`)}
            >
              <span aria-hidden="true">🎓</span> Take Quiz
            </button>
          </aside>

        </div>
      )}
    </main>
  );
}

export default GodChat;
