/**
 * @module frontend/src/routes/Quiz
 * @description Quiz page for any god: 4 questions, favour changes for Zeus and a gift for 3 or more right (FE-47 to FE-51).
 */

import {useState, useEffect, useRef} from 'react';
import {Link, useParams, useLocation} from 'react-router-dom';
import SelectionParallax from '../components/SelectionParallax.jsx';
import Celebration from '../components/Celebration.jsx';
import FavourChange from '../components/FavourChange.jsx';
import quizzes from '../data/quizzes.js';
import {describeRelationship, FAVOUR_GOD} from '../utils/relationship.js';
import {giftPicture} from '../utils/giftPictures.js';
import {applyFavourChange} from '../utils/favour.js';
import {readFavour, readRewardGift} from '../utils/serverReplies.js';
import godIds from '../data/godIds.js';
import {playEffect, playGodSound} from '../utils/soundEffects.js';
import './Quiz.css';

// TODO BACKEND: things the server can't save yet, so the quiz leaves them out for now (George, 7 Dec):
// 2 tries per god per day, and the best score. They need a route like POST /api/quiz/result { userID, godID, score }.

// 3 or more right answers earn a gift (George, 26 Nov)
const GIFT_SCORE = 3;
// Zeus's quiz changes his favour: +5 for each right answer, -3 for each wrong one (George, 7 Dec)
const RIGHT_FAVOUR = 5;
const WRONG_FAVOUR = 3;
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

/** Asks the server to pick a random gift and save it on the player's profile. Replies {inserted: true, gift: {id, name, value, group}} or {inserted: false, error}. */
async function claimQuizReward(userID){
  const response = await fetch('/api/gift/quizReward', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({userID}),
  });
  return response.json();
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
        <span className="favour-change-anchor">{favour} / 100<FavourChange favour={favour}/></span>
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
  // Stops Zeus's favour changing twice if the player has to retry saving their gift
  const favourSavedRef = useRef(false);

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
    // The god approves of a right answer and grunts at a wrong one, in their own voice
    playGodSound(id, correct ? 'approval' : 'grunt');
  };

  // Show the results (clearing the last answer, so the focus moves to the score heading)
  const showResults = (newReward) => {
    setReward(newReward);
    setPicked(null);
    setResult(null);
    setStage('results');
  };

  // In Zeus's quiz, change his favour once: +5 for each right answer, -3 for each wrong one (kept between 0 and 100)
  const saveQuizFavour = async () => {
    if (!hasFavour || favourSavedRef.current) {return;}
    favourSavedRef.current = true;
    const change = RIGHT_FAVOUR * score - WRONG_FAVOUR * (total - score);
    try {
      const newFavour = await applyFavourChange(userID, godIds.zeus, change);
      if (newFavour !== null){
        setFavour(newFavour);
        setFavourStatus('ready');
      }
    } catch {
      // The favour bar keeps its old value if the server can't be reached
    }
  };

  // After the last answer: update Zeus's favour, then for 3 or more right the server picks and saves a random gift
  const handleFinish = async () => {
    setHint('');
    setIsBusy(true);
    await saveQuizFavour();
    if (score < GIFT_SCORE){
      setIsBusy(false);
      showResults(null);
      return;
    }
    try {
      const gift = readRewardGift(await claimQuizReward(userID));
      if (gift){
        playEffect('gift');
        showResults({gift});
      } else {
        setHint('Something went wrong saving your gift. Please try again.');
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
    <main id="main" className="quiz-page">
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
            {/* A wreath and a burst of stars for a perfect score */}
            {score === total && <Celebration/>}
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
