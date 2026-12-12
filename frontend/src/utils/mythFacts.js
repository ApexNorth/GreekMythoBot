/**
 * @module frontend/src/utils/mythFacts
 * @description Picks the "Did you know?" facts from the quizzes, never the same one twice in a row.
 */

// "Did you know?" facts for the Pantheon page, taken from the quizzes (each answer has one), so the
// facts and the quizzes always agree. Each fact is {god, question, answer, text}: the fact explains the
// answer, so it is shown with its question and answer to make sense on its own.
import quizzes from '../data/quizzes.js';

/** Every fact from every god's quiz, with the god's name, question and right answer. Skips incomplete questions. */
export function allFacts(quizList = quizzes){
  return Object.entries(quizList).flatMap(([id, quiz]) =>
    (quiz && Array.isArray(quiz.questions) ? quiz.questions : [])
      .filter((item) => item && typeof item.fact === 'string' && item.fact.trim() !== ''
        && typeof item.question === 'string' && Array.isArray(item.choices)
        && typeof item.choices[item.answer] === 'string')
      .map((item) => ({
        god: id.charAt(0).toUpperCase() + id.slice(1),
        question: item.question,
        answer: item.choices[item.answer],
        text: item.fact.trim(),
      })),
  );
}

/**
 * Picks the position of a random fact that isn't the one showing now, so "Another fact" always changes.
 * random is Math.random (tests pass their own). Returns -1 if there are no facts.
 */
export function pickFact(count, current = -1, random = Math.random){
  if (!Number.isInteger(count) || count <= 0) {return -1;}
  if (count === 1) {return 0;}
  const choices = current >= 0 && current < count ? count - 1 : count;
  const pick = Math.min(Math.floor(random() * choices), choices - 1);
  return current >= 0 && current < count && pick >= current ? pick + 1 : pick;
}
