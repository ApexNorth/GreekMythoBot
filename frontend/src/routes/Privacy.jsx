/**
 * @module frontend/src/routes/Privacy
 * @description Privacy Policy: what The Descent saves and why, in plain words (FE-38).
 */

import {Link} from 'react-router-dom';
import InfoPage from '../components/InfoPage.jsx';

// What the server saves for each player (the user, chatHistory, userRelationship and profile tables) and why.
// Keep this in step with backend/chatbot.db: if the team saves something new, add it here (NFR-13).
const savedData = [
  {what: 'Your email', why: 'To log you in and to tell accounts apart.'},
  {what: 'Your username', why: 'So Zeus knows what to call you. It also shows on your Profile.'},
  {what: 'Your password', why: 'To log you in. It is saved scrambled (hashed), so nobody can read it, not even us.'},
  {what: 'Your date of birth', why: "To check you're 13 or older. If you say yes to the AI helper, it is told your age (not your date of birth)."},
  {what: 'The date you joined', why: 'So we know when your account was made.'},
  {what: 'Your profile picture', why: 'Which of our 6 pictures you picked. We never ask for a photo of you.'},
  {what: 'Your chat with Zeus', why: 'So the conversation can carry on where you left it next time.'},
  {what: "Zeus's favour, your offerings and your gifts", why: 'So your progress in the game is saved.'},
];

/** Privacy page: what The Descent saves, why, the AI helper and what you can do about it, in plain words (ICO Children's Code). */
function Privacy(){
  return (
    <InfoPage title="Privacy Policy" updated="9 December 2026">
      <p>This page explains, in plain words, what The Descent saves about you, why we save it, and what you can do about it.</p>

      <div className="info-summary">
        <h2>The short version</h2>
        <ul>
          <li>We only save what we need for your account and the game.</li>
          <li>No ads, no tracking and no cookies.</li>
          <li>We never sell your information or share it with anyone for their own use.</li>
          <li>Your chat only leaves our website if you say yes to the AI helper (see below).</li>
          <li>You can delete everything at any time with <strong>Delete account</strong> on your Profile.</li>
        </ul>
      </div>

      <h2>What we save and why</h2>
      <table className="info-table">
        <thead>
          <tr><th scope="col">What we save</th><th scope="col">Why</th></tr>
        </thead>
        <tbody>
          {savedData.map((item) => (
            <tr key={item.what}><td>{item.what}</td><td>{item.why}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>What we don&apos;t ask for</h2>
      <p>
        We never ask for your real name, address, phone number, school, location or photos of you. Please don&apos;t
        type things like that into the chat either: Zeus doesn&apos;t need them.
      </p>

      <h2>The AI helper</h2>
      <p>
        Most of what Zeus says was written by our team. When he doesn&apos;t know an answer, he may ask if he should
        &quot;consult a power even mightier than myself&quot;.
      </p>
      <ul>
        <li>
          <strong>Only if you say yes,</strong> our website sends OpenAI (the company that makes ChatGPT) your
          username, your age and your recent messages with Zeus, so it can write a reply in his voice.
        </li>
        <li>It is never sent your email, your password or your date of birth.</li>
        <li><strong>If you say no, nothing is sent.</strong></li>
        <li>OpenAI looks after what it receives under its own privacy policy.</li>
      </ul>

      <h2>Cookies and tracking</h2>
      <p>
        The Descent doesn&apos;t use cookies, doesn&apos;t save anything in your browser, and has no ads, tracking
        or analytics. That&apos;s also why refreshing the page logs you out.
      </p>

      <h2>Where it&apos;s kept, and for how long</h2>
      <p>
        Everything is kept in our website&apos;s database for as long as you have an account. The Descent is a
        student project, so the whole site and its database may be deleted once it has been marked.
      </p>

      <h2>Your choices and your rights</h2>
      <ul>
        <li><strong>See your information:</strong> your Profile shows your picture, how Zeus feels about you and your gifts, and the chat shows your last messages with him.</li>
        <li><strong>Change your picture</strong> on your Profile at any time.</li>
        <li><strong>Delete everything:</strong> <strong>Delete account</strong> on your Profile removes your account, your chat, Zeus&apos;s favour and your gifts for good. It can&apos;t be undone.</li>
      </ul>
      <p>
        UK data protection law gives you the right to see, correct and delete the information kept about you. If
        anything on this page is unclear, ask a parent, carer or teacher to go through it with you.
      </p>

      <h2>If you&apos;re under 13</h2>
      <p>
        You need to be 13 or older to make an account, and the sign-up page checks your date of birth. If
        you&apos;re younger, please don&apos;t make an account. You can still read the homepage and
        the <Link to="/about">About</Link> page.
      </p>

      <h2>Changes to this page</h2>
      <p>If we change what we save, we&apos;ll update this page and the date at the top.</p>
    </InfoPage>
  );
}

export default Privacy;
