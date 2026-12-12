/**
 * @module frontend/src/components/QuizTeaser
 * @description "Can you answer this?" quiz question on the homepage, for visitors to try.
 */

import {useState} from 'react';
import {Link} from 'react-router-dom';
import quizzes from '../data/quizzes.js';
import CardCorners from './CardCorners.jsx';
import './QuizTeaser.css';

// Round portraits of the gods (the same ones the Profile page uses)
const godPictures = import.meta.glob('../assets/profile/*.webp', {eager: true, import: 'default'});

// Every question from every god's quiz in one list: {godId, question, choices, answer, fact}
const allQuestions = Object.entries(quizzes).flatMap(([godId, quiz]) =>
  quiz.questions.map((question) => ({godId, ...question}))
);

/** Picks a random question from any god, never the same one as last time. */
function pickQuestion(previous){
  let next = previous;
  while (next === previous) {
    next = allQuestions[Math.floor(Math.random() * allQuestions.length)];
  }
  return next;
}

/** Turns a god's id into their name, e.g. "zeus" -> "Zeus". */
function toGodName(id){
  return id.charAt(0).toUpperCase() + id.slice(1);
}

/** One question from the gods' quizzes that anyone can try on the homepage, no account needed. */
function QuizTeaser(){
  const [question, setQuestion] = useState(() => pickQuestion(null));
  const [picked, setPicked] = useState(null);
  const isAnswered = picked !== null;
  const godName = toGodName(question.godId);

  const handlePick = (choice) => {
    if (!isAnswered) {setPicked(choice);}
  };

  const handleNext = () => {
    setQuestion(pickQuestion(question));
    setPicked(null);
  };

  return (
    <div className="quiz-teaser">
      <CardCorners/>
      <div className="quiz-teaser-god">
        <img src={godPictures[`../assets/profile/${question.godId}.webp`]} alt="" width="56" height="56"/>
        <p>A question from <strong>{godName}</strong></p>
      </div>

      <p className="quiz-teaser-question" id="quiz-teaser-question">{question.question}</p>

      {/* The answers stay focusable after answering (aria-disabled), so keyboard users keep their place */}
      <div className="quiz-teaser-choices" role="group" aria-labelledby="quiz-teaser-question">
        {question.choices.map((choice, index) => {
          const isRight = isAnswered && index === question.answer;
          const isWrong = isAnswered && index === picked && index !== question.answer;
          return (
            <button
              key={choice}
              type="button"
              className={`quiz-teaser-choice${isRight ? ' quiz-teaser-right' : ''}${isWrong ? ' quiz-teaser-wrong' : ''}`}
              aria-disabled={isAnswered}
              onClick={() => handlePick(index)}
            >
              {choice}
              {isRight && <span className="quiz-teaser-mark">✓ Right answer</span>}
              {isWrong && <span className="quiz-teaser-mark">✗ Your answer</span>}
            </button>
          );
        })}
      </div>

      {/* Always on the page, so screen readers read the result out when it appears */}
      <p className="quiz-teaser-result" role="status">
        {isAnswered && (
          <>
            <strong>{picked === question.answer ? 'Right! ' : 'Not quite. '}</strong>
            {question.fact}
          </>
        )}
      </p>

      <div className="quiz-teaser-actions">
        <button type="button" className="quiz-teaser-next" onClick={handleNext}>Try another question</button>
        <Link to="/registration">Sign up to take {godName}'s full quiz</Link>
      </div>
    </div>
  );
}

export default QuizTeaser;
