/**
 * @module frontend/src/components/MythFact
 * @description "Did you know?" box with a random myth fact and a button for another one (FE-41).
 */

import {useState, useMemo} from 'react';
import {allFacts, pickFact} from '../utils/mythFacts.js';
import './MythFact.css';

/** A "Did you know?" box with a random myth fact from the quizzes, and a button for another one. */
function MythFact(){
  const facts = useMemo(() => allFacts(), []);
  const [index, setIndex] = useState(() => pickFact(facts.length));

  if (index < 0) {return null;}
  const fact = facts[index];

  return (
    <section className="myth-fact" aria-labelledby="myth-fact-title">
      <h2 id="myth-fact-title">Did you know?</h2>
      {/* The question, its answer and the fact; read out when it changes, so screen reader users hear the new one */}
      <div aria-live="polite">
        <p className="myth-fact-question">{fact.question}</p>
        <p className="myth-fact-text">
          <span className="myth-fact-answer">{fact.answer}.</span> {fact.text}
        </p>
      </div>
      <button type="button" className="myth-fact-button" onClick={() => setIndex(pickFact(facts.length, index))}>
        Another fact
      </button>
    </section>
  );
}

export default MythFact;
