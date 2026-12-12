/**
 * @module frontend/src/components/GodChat
 * @description Zeus's chat page: messages, his poses and favour, guest gods, offerings, Retry and Start again.
 */

import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useState, useRef, useEffect, useCallback } from 'react';
import './GodChat.css';
import ParallaxScene from './ParallaxScene.jsx';
import { scenes, supportingGods } from './parallaxScenes.js';
import olympiansDivider from '../assets/selection/olympians-divider.webp';
import titansDivider from '../assets/selection/titans-divider.webp';
import primordialsDivider from '../assets/selection/primordials-divider.webp';
import panelCorner from '../assets/ui/panel-corner.webp';
import { describeRelationship } from '../utils/relationship.js';
import { avatarPicture } from '../data/avatars.js';
import { godDetails } from '../data/godDetails.js';
import godIds from '../data/godIds.js';
import { zeusPoses, poseForFavour, TALKING_FRAMES } from '../data/zeusPoses.js';
import OfferingModal from './OfferingModal.jsx';
import FavourChange from './FavourChange.jsx';
import { useCloudTravel } from '../utils/cloudTravel.js';
import { moveParallax, resetParallax } from '../utils/parallaxMovement.js';
import { loadRelationship, applyOfferingChange } from '../utils/favour.js';
import { readQuizGod } from '../utils/serverReplies.js';
import { playEffect, playGodSound } from '../utils/soundEffects.js';

// How long the god "thinks" before the reply appears, counted from when the message was sent.
// How long the gift sound plays before the god reacts to the offering
const GIFT_SOUND_TIME = 1000;

// Under a second, so a reply is never held back more than a second after it arrives (NFR-05).
const THINKING_TIME = 900;

// How fast the god's words appear: one step every 30 ms, and never more than 100 steps (about 3 seconds)
const TYPING_STEP_TIME = 30;
const TYPING_MAX_STEPS = 100;

// How long each of Zeus's frames shows while he talks
const FRAME_TIME = 200;

// The conversation as it was when the player left the chat page (e.g. to take a quiz Zeus offered),
// by player and god, so coming back shows every message, the guest god and where the talk was.
// Only kept while the site is open: a refresh logs you out, and the last messages load from the server instead.
const savedChats = new Map();

/** True if the player has asked their device for less motion (NFR-04). */
function prefersLessMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Starts the thinking pause when a message is sent; the reply waits for it, so it doesn't pop up instantly. */
function startThinking() {
  return new Promise((resolve) => setTimeout(resolve, THINKING_TIME));
}

/**
 * Retrieves the player's gift inventory from the server.
 * @param {number} userID - Logged-in player's ID.
 * @returns {Promise<Array>} Gifts and available quantities.
 */
async function loadGiftInventory(userID) {
  if (userID === null) {
    throw new Error('Nobody is logged in');
  }

  const response = await fetch(
    `/api/user/profile?userID=${encodeURIComponent(userID)}`
  );

  if (!response.ok) {
    throw new Error('Could not load gift inventory');
  }

  const data = await response.json();

  if (!data.ok || !Array.isArray(data.gifts)) {
    throw new Error('Invalid gift inventory response');
  }

  return data.gifts
    .filter((gift) =>
      typeof gift.giftName === 'string' &&
      Number.isInteger(gift.giftID) &&
      Number.isFinite(gift.giftValue) &&
      Number.isInteger(gift.giftCount) &&
      gift.giftCount > 0
    )
    .map((gift) => ({
      id: gift.giftID,
      name: gift.giftName,
      value: gift.giftValue,
      group: gift.groupName,
      quantity: gift.giftCount
    }));
}

/** Asks the server which gift group the god likes (Alex's route replies [{..., groupName}]). Returns the name or null. */
async function loadGodGiftGroup(godID) {
  const response = await fetch(`/api/god/getGod?godID=${encodeURIComponent(godID)}`);
  if (!response.ok) return null;
  const rows = await response.json();
  const groupName = Array.isArray(rows) && rows[0] ? rows[0].groupName : null;
  return typeof groupName === 'string' ? groupName : null;
}

/** Removes one of the gift from the player's inventory. Alex's route replies {deleted: true, ...} or {deleted: false, error}. */
async function removeGift(userID, giftID) {
  const response = await fetch('/api/gift/deleteGift', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userID, giftID })
  });
  const data = await response.json().catch(() => ({}));
  return data.deleted === true;
}

/**
 * How much a gift changes the god's favour: its value if it is from the god's own
 * gift group, or minus its value if it is from any other group.
 */
function giftFavourChange(gift, godGroup) {
  return gift.group === godGroup ? gift.value : -gift.value;
}

/**
 * Sends a message to the chat server.
 * Returns the reply, conversation state and supporting god.
 */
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

/** Decorative gold corners for both chat panels. */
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
  // Back to the Pantheon goes through the clouds too (FE-12)
  const travelTo = useCloudTravel();
  const selectedGod = godDetails[god];
  const godAvatar = godImages[`../assets/gods/${god}.webp`];
  const divider = eraDividers[godEras[god]];

  const godID = godIds[god];

  const [message, setMessage] = useState('');

  // Controls whether the offering modal is open
  const [isOfferingOpen, setIsOfferingOpen] = useState(false);
  // Player's gift inventory
  const [giftInventory, setGiftInventory] = useState([]);
  const [isInventoryLoading, setIsInventoryLoading] = useState(false);
  const [inventoryError, setInventoryError] = useState('');
  // Stores Zeus's reaction to the player's latest offering
  const [offeringFeedback, setOfferingFeedback] = useState(null);
  // Stops a double click offering the same gift twice
  const isOfferingRef = useRef(false);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const sceneRef = useRef(null);

  // Stores messages, conversation state and the active supporting god.
  const [chat, setChat] = useState(null);
  const isChatLoaded = chat !== null && chat.god === god;
  const messages = isChatLoaded ? chat.messages : [];
  const isWaiting = isChatLoaded && chat.isWaiting;
  const isTalking = isChatLoaded && chat.isTalking;
  // Supporting god introduced during Zeus's conversation
  const supportingGod = isChatLoaded ? chat.godState ?? null : null;
  // Combine Zeus's and the supporting god's parallax layers
  const activeLayers = [
    ...(scenes[god] ?? []),
    ...(scenes[supportingGod] ?? [])
  ];
  // Clear movement offsets when a supporting god leaves
  useEffect(() => {
    const page = sceneRef.current;
    const layers = scenes[supportingGod] ?? [];

    return () => {
      layers.forEach((layer) => {
        page?.style.removeProperty(`--${layer.id}-shift`);
      });
    };
  }, [supportingGod]);
  // Nick's server needs to know who is talking; without a userID the god can't reply.
  // Send waits until the god has finished "speaking", like in old games.
  const canChat = isChatLoaded && !isWaiting && !isTalking && userID !== null;

  // Remember the conversation for when the player comes back. Nothing types itself out again, and a
  // reply still on its way isn't kept (it is saved on the server, so it loads from there instead).
  useEffect(() => {
    if (chat === null || chat.god !== god) return;
    const key = `${userID}-${god}`;
    if (chat.isWaiting) {
      savedChats.delete(key);
      return;
    }
    savedChats.set(key, {
      ...chat,
      isTalking: false,
      isRestored: true,
      messages: chat.messages.map((entry) => ({ ...entry, isNew: false }))
    });
  }, [chat, god, userID]);

  // Load the last messages with this god when the page opens (a new conversation if there are none or it fails).
  // If the player left this chat earlier in the visit, bring that conversation back instead.
  useEffect(() => {
    if (!godID) return;
    let isCurrent = true;

    const saved = savedChats.get(`${userID}-${god}`);
    if (saved) {
      Promise.resolve(saved).then((savedChat) => {
        if (isCurrent) setChat(savedChat);
      });
      return () => {
        isCurrent = false;
      };
    }

    const startChat = (history) => {
      if (!isCurrent) return;
      // With no earlier messages, the god's greeting types itself out
      const isGreeting = history.length === 0;
      setChat({
        god,
        messages: history,
        historyCount: history.length,
        nextState: null,
        godState: null,
        isWaiting: false,
        isTalking: isGreeting
      });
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
  const offeringsMade = isFavourLoaded
    ? favourReply.offeringsMade ?? null
    : null;

 // Load the player's favour and offerings from the database
  useEffect(() => {
    if (!godID) return;
    let isCurrent = true;

    loadRelationship(userID, godID)
      .then((relationship) => {
        if (isCurrent) {
          setFavourReply({
            god,
            favor: relationship?.favor ?? null,
            offeringsMade: relationship?.offeringsMade ?? null
          });
        }
      })
      .catch(() => {
        if (isCurrent) {
          setFavourReply({
            god,
            favor: null,
            offeringsMade: null
          });
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [god, godID, userID]);

  // Called when the god's newest message has finished typing out
  const stopTalking = useCallback(() => {
    setChat((current) => (current === null ? current : { ...current, isTalking: false }));
  }, []);

  /// Select Zeus's pose based on his favour and conversation status.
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
  /**
     * Opens the offering modal and retrieves the player's
     * current gift inventory from the server.
     */
    async function handleOpenOffering() {
      setIsOfferingOpen(true);
      setIsInventoryLoading(true);
      setInventoryError('');
      setOfferingFeedback(null);
      setGiftInventory([]);

      try {
        const gifts = await loadGiftInventory(userID);
        setGiftInventory(gifts);
      } catch {
        setInventoryError(
          'Unable to load your gifts. Please try again.'
        );
      } finally {
        setIsInventoryLoading(false);
      }
    }

  /**
   * Offers the selected gift: removes one from the inventory, then changes the god's
   * favour by the gift's value (up if it is from the god's gift group, down if not).
   * Favour is always kept between 0 and 100.
   */
  async function handleOffer(gift) {
    if (!gift || isOfferingRef.current) return;
    isOfferingRef.current = true;
    setInventoryError('');

    try {
      const godGroup = await loadGodGiftGroup(godID);
      if (godGroup === null) {
        setInventoryError('Unable to make your offering. Please try again.');
        return;
      }

      const removed = await removeGift(userID, gift.id);
      if (!removed) {
        setInventoryError('Unable to make your offering. Please try again.');
        return;
      }

      const relationship = await applyOfferingChange(
        userID,
        godID,
        giftFavourChange(gift, godGroup)
      );

      if (relationship === null) {
        setInventoryError(
          'Your gift was removed, but the relationship could not be updated.'
        );
        return;
      }
      // Show whether Zeus liked or disliked the offering
      const likedGift = gift.group === godGroup;
      // The gift sound, then Zeus approves or grunts once it has played
      playEffect('gift');
      setTimeout(() => playGodSound(god, likedGift ? 'approval' : 'grunt'), GIFT_SOUND_TIME);

      setOfferingFeedback({
        positive: likedGift,
        message: likedGift
          ? 'Zeus is pleased with your offering!'
          : 'Zeus is displeased with your offering.'
      });

      setFavourReply({
        god,
        favor: relationship.favor,
        offeringsMade: relationship.offeringsMade
      });

      setIsOfferingOpen(false);
    } catch {
      setInventoryError('Unable to make your offering. Please try again.');
    } finally {
      isOfferingRef.current = false;
    }
  }

  // Show the player's message, send it to the server, then show the god's reply (or a message if it failed).
  // again = the words of a failed message to send again (Retry); otherwise what they typed is sent.
  function handleSend(again) {
    const text = (typeof again === 'string' ? again : message).trim();
    if (text === '' || !canChat) return;

    const sentFor = god;
    const thinking = startThinking();
    addToChat(sentFor, [{ sender: 'user', text }], { isWaiting: true });
    setMessage('');
    // A thoughtful hum while the god works out a reply
    playGodSound(sentFor, 'thinking');

    sendChatMessage(userID, godID, text, chat.nextState)
      .then(async (reply) => {
        if (!reply || typeof reply.message !== 'string') throw new Error('Unexpected reply');
        const nextState = typeof reply.nextState === 'string' ? reply.nextState : null;
        const godState = typeof reply.godState === 'string'
          ? reply.godState.toLowerCase()
          : null;
        // Zeus offered a quiz (Nick's quizState): his message gets a button to it
        const quizGod = readQuizGod(reply);
        await thinking;
        addToChat(
          sentFor,
          [{ sender: 'god', text: reply.message, isNew: true, quizGod }],
          {
            nextState,
            godState,
            isWaiting: false,
            isTalking: true
          }
        );
      })
      .catch(() => {
        const problem = `${selectedGod.name} couldn't hear you just now. Please try again in a moment.`;
        // retryText lets the Retry button send the same message again (FE-25)
        addToChat(sentFor, [{ sender: 'error', text: problem, retryText: text }], { isWaiting: false });
      });
  }

  // Start again (FE-23): a fresh conversation on screen. The greeting types out again and the guest god
  // leaves. Earlier messages stay saved on the server.
  function handleRestart() {
    if (!canChat) return;
    // round gives the greeting a new key, so it types out again (and says when it's done) every time
    setChat((current) => ({
      god,
      messages: [],
      historyCount: 0,
      nextState: null,
      godState: null,
      isWaiting: false,
      isTalking: true,
      round: (current?.round ?? 0) + 1
    }));
    setMessage('');
    inputRef.current?.focus();
  }

  // Retry (FE-25): take away the failed message and its error, then send the same words again
  function handleRetry(text) {
    if (!canChat) return;
    setChat((current) => {
      if (current === null || current.god !== god) return current;
      const last = current.messages.length - 1;
      const isFailedPair = current.messages[last]?.sender === 'error'
        && current.messages[last - 1]?.sender === 'user'
        && current.messages[last - 1]?.text === text;
      return isFailedPair ? { ...current, messages: current.messages.slice(0, -2) } : current;
    });
    handleSend(text);
  }

  /** Opens a god's quiz; its back link returns to this chat, where the conversation is kept. */
  function openQuiz(quizGod) {
    navigate(`/quiz/${quizGod}`, {
      state: {
        backPath: `/chat/${god}`,
        backLabel: `Back to ${selectedGod.name}'s Chat`,
      },
    });
  }

  // Zeus is the only god available for direct conversation
  if (god !== 'zeus') {
    return <Navigate to="/travel" replace />;
  }


  return (
    <main
      id="main"
      ref={sceneRef}
      className={`god-chat-preview ${god}-chat-preview god-chat--${godEras[god] ?? 'olympians'}`}
      onMouseMove={(event) => moveParallax(event, activeLayers)}
      onMouseLeave={(event) => resetParallax(event, activeLayers)}
    >
      <ParallaxScene
        god={god}
        characterPictures={zeusPictures}
        supportingGodPicture={supportingGods[supportingGod] ?? null}
      />

      <Link
        to="/travel"
        className="god-chat-back"
        onClick={(event) => {
          // A plain click travels through the clouds; Ctrl/Cmd-click still opens a new tab
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          travelTo('/travel');
        }}
      >
        <span aria-hidden="true">←</span> Back to the Pantheon
      </Link>

      {!selectedGod && (
        <p className="god-chat-missing" role="status">
          We couldn't find that god. Go back and choose one from the Gods page.
        </p>
      )}

      {selectedGod && (
        <div className="god-chat-layout">

          {/* Interaction panel */}
          <aside className="god-interaction-panel">
            <PanelCorners />
            <h2>Divine Favour</h2>

            <div className="god-favour">
              <div className="god-favour-heading">
                <span>♡ Favour</span>
                {/* A "+12" / "−12" floats up here after an offering */}
                <span className="favour-change-anchor">{favourText}<FavourChange favour={favour} /></span>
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
              {offeringFeedback && (
                <p
                  className={`offering-feedback ${
                    offeringFeedback.positive ? 'positive' : 'negative'
                  }`}
                  role="status"
                >
                  <span aria-hidden="true">✦ </span>
                  {offeringFeedback.message}
                </p>
              )}
            </div>

            <div className="god-gifts-given">
              <span>Offerings Made</span>
              <strong>{offeringsMade ?? '–'}</strong>
            </div>

            <button
              type="button"
              className="god-interaction-button"
              onClick={handleOpenOffering}
            >
              <span aria-hidden="true">🏛️</span> Make an Offering
            </button>

            <button
              type="button"
              className="god-interaction-button"
              onClick={() => openQuiz(god)}
            >
              <span aria-hidden="true">🎓</span> Take Quiz
            </button>
          </aside>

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
                <GodMessage
                  key={`greeting-${chat.round ?? 0}`}
                  name={selectedGod.name}
                  picture={godAvatar}
                  text={selectedGod.openingMessage}
                  onTypingDone={chat.isRestored ? null : stopTalking}
                />
              )}

              {messages.map((entry, index) => {
                if (entry.sender === 'god') {
                  // The quiz button appears once Zeus has finished saying the line that offers it
                  const quizName = entry.quizGod ? godDetails[entry.quizGod]?.name ?? entry.quizGod : null;
                  const showQuizButton = quizName && !(entry.isNew && isTalking);
                  return (
                    <div key={index}>
                      <GodMessage
                        name={selectedGod.name}
                        picture={godAvatar}
                        text={entry.text}
                        onTypingDone={entry.isNew ? stopTalking : null}
                      />
                      {showQuizButton && (
                        <button type="button" className="god-chat-quiz-button" onClick={() => openQuiz(entry.quizGod)}>
                          Start {quizName}'s quiz <span aria-hidden="true">→</span>
                        </button>
                      )}
                    </div>
                  );
                }

                if (entry.sender === 'error') {
                  // Only the newest failed message can be retried
                  const canRetry = entry.retryText && index === messages.length - 1;
                  return (
                    <div key={index} className="god-chat-retry">
                      <p className="god-chat-note god-chat-error">{entry.text}</p>
                      {canRetry && (
                        <button type="button" className="god-chat-retry-button" onClick={() => handleRetry(entry.retryText)} disabled={!canChat}>
                          <span aria-hidden="true">↻</span> Retry
                        </button>
                      )}
                    </div>
                  );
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
                ref={inputRef}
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

            {/* Start again (FE-23), once there is a conversation to start over */}
            {isChatLoaded && (chat.historyCount > 0 || messages.length > 0) && (
              <div className="god-chat-tools">
                <button type="button" className="god-chat-restart" onClick={handleRestart} disabled={!canChat}>
                  <span aria-hidden="true">↺</span> Start again
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Offering selection modal */}
      {isOfferingOpen && (
        <OfferingModal
          gifts={giftInventory}
          isLoading={isInventoryLoading}
          error={inventoryError}
          onRetry={handleOpenOffering}
          onClose={() => setIsOfferingOpen(false)}
          onOffer={handleOffer}
        />
      )}
    </main>
  );
}

export default GodChat;
