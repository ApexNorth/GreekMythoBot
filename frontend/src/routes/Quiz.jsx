import {useState, useEffect, useRef} from 'react';
import {Link, useParams, useLocation} from 'react-router-dom';
import SelectionParallax from '../components/SelectionParallax.jsx';
import quizzes from '../data/quizzes.js';
import {describeRelationship, FAVOUR_GOD} from '../utils/relationship.js';
import {giftPicture} from '../utils/giftPictures.js';
import {godGiftGroups, giftGroups, giftIds} from '../data/gifts.js';
import godIds from '../data/godIds.js';
import './Quiz.css';

// TODO BACKEND: things Nick's server can't save yet, so the quiz leaves them out for now (George, 7 Dec):
// Zeus's quiz changing his favour (+5 right, -3 wrong), 2 tries per god per day, and the best score.
// They need routes like POST /api/user/changeFavour { userID, godID, change } and POST /api/quiz/result { userID, godID, score }.

// 3 or more right answers earn a gift (George, 26 Nov)
const GIFT_SCORE = 3;
const CANT_REACH = "We can't reach the server right now. Please try again in a moment.";

// Nora's god pictures (assets/gods/zeus.webp ...), the same ones the Gods page shows
const godPictures = import.meta.glob('../assets/gods/*.webp', {eager: true, query: '?url', import: 'default'});

/** Turns the god's id from the web address into their name, e.g. "zeus" -> "Zeus". */
function toGodName(id){
  return id.charAt(0).toUpperCase() + id.slice(1);
}

/** Asks the server for Zeus's favour with this player. Alex's route replies [{godName, favor}]. */
async function loadZeusFavour(userID){
  const response = await fetch(`/api/user/userRelationship?userID=${userID}&godID=${godIds.zeus}`);
  return response.json();
}

/** Asks the server for the player's profile, to see which gifts they already have: {ok, gifts: [{giftName}]}. */
async function loadProfileGifts(userID){
  const response = await fetch(`/api/user/profile?userID=${userID}`);
  return response.json();
}

/** Saves an earned gift on the player's profile. Alex's route replies {inserted: true, ...} or {inserted: false, error}. */
async function saveGift(userID, giftID){
  const response = await fetch('/api/gift/addGift', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({userID, giftID}),
  });
  return response.json();
}

/** Zeus's favour from the server's reply, kept between 0 and 100, or null if it isn't a number (NFR-12). */
function readFavour(reply){
  const value = Array.isArray(reply) && reply[0] ? reply[0].favor : null;
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : null;
}

/** The names of the gifts the player already has, or null if the reply doesn't make sense (NFR-12). */
function readOwnedGifts(reply){
  if (!reply || reply.ok !== true || !Array.isArray(reply.gifts)) {return null;}
  return reply.gifts.filter((gift) => gift && typeof gift.giftName === 'string').map((gift) => gift.giftName);
}

/** A random gift from the god's gift group that the player doesn't have yet, or null if they have them all. */
function pickGift(godName, owned){
  const groupName = godGiftGroups[godName];
  const choices = (giftGroups[groupName] ?? []).filter((giftName) => !owned.includes(giftName));
  if (choices.length === 0) {return null;}
  return {name: choices[Math.floor(Math.random() * choices.length)], group: groupName};
}

/** A short line under the score, so every result feels like progress. */
function describeScore(score, total, name){
  if (score === total) {return `Perfect! ${name} is impressed.`;}
  if (score >= total - 1) {return `Great work! ${name} is pleased with you.`;}
  if (score > 0) {return 'Good try! Every answer teaches you something new.';}
  return 'Not this time, but now you know the answers.';
}

/** The god's favour: their mood in words, a bar out of 100 and the number (same words as Profile). */
function FavourBar({name, favour}){
  const {word, mood} = describeRelationship(favour);
  return (
    <div className={`quiz-favour quiz-favour-${mood}`}>
      <p className="quiz-favour-word">{name}&apos;s favour: <strong>{word}</strong></p>
      <p className="quiz-favour-level">
        <meter min="0" max="100" value={favour} aria-label={`${name}'s favour`}></meter>
        <span>{favour} / 100</span>
      </p>
    </div>
  );
}

/** The end of the quiz: the gift the player earned for Zeus (picture + name), or how to earn one. */
function QuizGift({name, score, reward}){
  const isZeus = name === FAVOUR_GOD;
  if (reward && reward.gift){
    const picture = giftPicture(reward.gift.name);
    return (
      <div className="quiz-gift">
        {/* Decorative: the gift's name is written right below */}
        {picture && <img src={picture} alt="" width="96" height="96"/>}
        <p>
          {isZeus ? 'You earned a gift' : `${name} gave you a gift to offer Zeus`}: <strong>{reward.gift.name}</strong>!
          You&apos;ll find it on your Profile, ready to offer to Zeus.
        </p>
      </div>
    );
  }
  if (reward && reward.hasAllGifts) {return <p>Well done, but you already have every gift this quiz can give.</p>;}
  if (score >= GIFT_SCORE) {return null;}
  return <p>Get {GIFT_SCORE} or more right to earn a gift to offer Zeus.</p>;
}

/** One god's quiz: 4 questions, one at a time, then the score and maybe a gift. id is e.g. 'zeus'. */
function GodQuiz({id, userID}){
  const name = toGodName(id);
  // Return to the page that opened the quiz
  const location = useLocation();
  const backPath = location.state?.backPath ?? '/travel';
  const backLabel = location.state?.backLabel ?? 'Back to the Pantheon';
  // Only Zeus has favour, so only his quiz shows his favour bar (read from the server)
  const hasFavour = name === FAVOUR_GOD;
  const quiz = quizzes[id];
  const picture = godPictures[`../assets/gods/${id}.webp`];

  const [stage, setStage] = useState('intro');
  const [number, setNumber] = useState(0);
  const [picked, setPicked] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [hint, setHint] = useState('');
  const [favour, setFavour] = useState(null);
  const [favourStatus, setFavourStatus] = useState(hasFavour ? 'loading' : 'none');
  const [isBusy, setIsBusy] = useState(false);
  const [reward, setReward] = useState(null);
  const headingRef = useRef(null);
  const nextRef = useRef(null);

  const isChecked = result !== null;
  const total = quiz ? quiz.questions.length : 0;
  const question = quiz ? quiz.questions[number] : null;

  // In Zeus's quiz, load his favour with this player from the server when the page opens
  useEffect(() => {
    if (!quiz || !hasFavour) {return;}
    let isCurrent = true;
    loadZeusFavour(userID)
      .then((reply) => {
        if (!isCurrent) {return;}
        const level = readFavour(reply);
        setFavour(level);
        setFavourStatus(level === null ? 'failed' : 'ready');
      })
      .catch(() => {
        if (isCurrent) {setFavourStatus('failed');}
      });
    // Ignore a reply that arrives after the player has left the page
    return () => {isCurrent = false;};
  }, [quiz, hasFavour, userID]);

  // Move the keyboard focus to whatever just changed, so keyboard and screen reader users keep their place
  useEffect(() => {
    if (stage === 'intro') {return;}
    if (isChecked) {nextRef.current?.focus();}
    else {headingRef.current?.focus();}
  }, [stage, number, isChecked]);

  // Mark the picked answer (the questions and answers are in the front end for now, data/quizzes.js)
  // TODO BACKEND: once the questions are in the database, the server should mark the answers instead
  const handleCheck = (e) => {
    e.preventDefault();
    if (picked === null) {
      setHint('Pick an answer first.');
      return;
    }
    setHint('');
    const correct = picked === question.answer;
    setResult({correct, answer: question.answer});
    if (correct) {setScore(score + 1);}
  };

  // Show the results (clearing the last answer, so the focus moves to the score heading)
  const showResults = (newReward) => {
    setReward(newReward);
    setPicked(null);
    setResult(null);
    setStage('results');
  };

  // After the last answer: for 3 or more right, save a gift the player doesn't have yet, then show the results
  const handleFinish = async () => {
    if (score < GIFT_SCORE){
      showResults(null);
      return;
    }
    setHint('');
    setIsBusy(true);
    try {
      const owned = readOwnedGifts(await loadProfileGifts(userID));
      const gift = owned ? pickGift(name, owned) : null;
      if (owned === null){
        setHint('Something went wrong saving your gift. Please try again.');
      } else if (gift === null){
        showResults({gift: null, hasAllGifts: true});
      } else {
        const reply = await saveGift(userID, giftIds[gift.name]);
        if (reply && reply.inserted === true){
          showResults({gift, hasAllGifts: false});
        } else {
          setHint('Something went wrong saving your gift. Please try again.');
        }
      }
    } catch {
      setHint(CANT_REACH);
    }
    setIsBusy(false);
  };

  // Go to the next question, or finish after the last one
  const handleNext = () => {
    if (number + 1 < total){
      setPicked(null);
      setResult(null);
      setNumber(number + 1);
    } else {
      handleFinish();
    }
  };

  return (
    <main className="quiz-page">
      <SelectionParallax era={quiz ? quiz.era : 'Olympians'} />

      <section className="quiz-card" aria-labelledby="quiz-title">
        {/* Decorative: the god's name is in the heading right below */}
        {picture && <img className="quiz-god" src={picture} alt="" width="120" height="120"/>}
        <h1 id="quiz-title">{name}&apos;s quiz</h1>

        {/* A god with no quiz (or a made-up address) */}
        {!quiz && (
          <>
            <p>There&apos;s no quiz for {name} yet.</p>
            <Link className="quiz-button" to="/travel">Back to the gods</Link>
          </>
        )}

        {/* Zeus's quiz: how much he likes the player, from the server */}
        {quiz && favourStatus === 'loading' && <p className="quiz-favour-note" role="status">Loading {name}&apos;s favour...</p>}
        {quiz && favourStatus === 'failed' && <p className="quiz-favour-note">We couldn&apos;t load {name}&apos;s favour right now.</p>}
        {quiz && favour !== null && <FavourBar name={name} favour={favour}/>}

        {quiz && stage === 'intro' && (
          <>
            <p>
              How well do you know {name}? Answer {total} questions to find out.
              Get {GIFT_SCORE} or more right to earn a gift you can offer to {hasFavour ? 'him' : 'Zeus'}!
            </p>
            <button type="button" className="quiz-button" onClick={() => setStage('question')}>Start quiz</button>
            <Link className="quiz-back-button" to={backPath}>
              ← {backLabel}
            </Link>
          </>
        )}

        {/* One question at a time: pick an answer, check it, then see the right one and a fact */}
        {quiz && stage === 'question' && (
          <form onSubmit={handleCheck} noValidate>
            <h2 ref={headingRef} tabIndex="-1">Question {number + 1} of {total}</h2>

            <fieldset className="quiz-question" disabled={isChecked}>
              <legend>{question.question}</legend>
              <div className="quiz-choices">
                {question.choices.map((choice, index) => {
                  const isRight = isChecked && index === result.answer;
                  const isWrong = isChecked && index === picked && !isRight;
                  return (
                    <label key={choice} className={`quiz-choice${isRight ? ' quiz-choice-right' : ''}${isWrong ? ' quiz-choice-wrong' : ''}`}>
                      <input
                        type="radio"
                        name="answer"
                        checked={picked === index}
                        onChange={() => {setPicked(index); setHint('');}}
                      />
                      <span>{choice}</span>
                      {isRight && <span className="quiz-mark">✓ Right answer</span>}
                      {isWrong && <span className="quiz-mark">✗ Your answer</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <p className="quiz-hint" role="status">{hint}</p>

            {isChecked ? (
              <>
                <div className="quiz-feedback" role="status">
                  <p><strong>{result.correct ? 'Correct!' : 'Not quite.'}</strong></p>
                  <p>Did you know? {question.fact}</p>
                </div>
                <button type="button" ref={nextRef} className="quiz-button" onClick={handleNext} disabled={isBusy}>
                  {number + 1 < total ? 'Next question' : isBusy ? 'Saving your gift...' : 'See my score'}
                </button>
              </>
            ) : (
              <button type="submit" className="quiz-button">Check answer</button>
            )}
          </form>
        )}

        {quiz && stage === 'results' && (
          <>
            <h2 ref={headingRef} tabIndex="-1">You got {score} out of {total}!</h2>
            <p>{describeScore(score, total, name)}</p>
            <QuizGift name={name} score={score} reward={reward}/>
            <Link className="quiz-button" to={backPath}>
              {backLabel}
            </Link>
          </>
        )}
      </section>
    </main>
  );
}

/** Quiz page (/quiz/zeus). userID says whose gifts to save. The key starts a fresh quiz if the address changes to another god. */
function Quiz({userID = null}){
  const {god = ''} = useParams();
  const id = god.toLowerCase();
  return <GodQuiz key={id} id={id} userID={userID}/>;
}

export default Quiz;
