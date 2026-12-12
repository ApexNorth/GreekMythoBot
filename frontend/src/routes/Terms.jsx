/**
 * @module frontend/src/routes/Terms
 * @description Terms of Use: the rules for using The Descent, in plain words (FE-38).
 */

import {Link} from 'react-router-dom';
import InfoPage from '../components/InfoPage.jsx';

/** Terms of Use page: the rules for using The Descent, in plain words. Anyone can read it. */
function Terms(){
  return (
    <InfoPage title="Terms of Use" updated="9 December 2026">
      <p>These are the rules for using The Descent. By making an account, you agree to them.</p>

      <div className="info-summary">
        <h2>The short version</h2>
        <ul>
          <li>You need to be 13 or older.</li>
          <li>Be respectful, and keep personal details out of the chat.</li>
          <li>Zeus is a character from the myths, not a real person giving advice.</li>
          <li>Gifts and favour are just for fun and have no real value.</li>
          <li>This is a student project, so it may change or be taken down.</li>
        </ul>
      </div>

      <h2>Who can use The Descent</h2>
      <ul>
        <li>You must be <strong>13 or older</strong> to make an account.</li>
        <li>One account per person, please.</li>
        <li>Keep your password secret, and don&apos;t use someone else&apos;s account.</li>
      </ul>

      <h2>Being a good guest on Olympus</h2>
      <ul>
        <li>Be respectful in the chat.</li>
        <li>Don&apos;t share personal details, yours or anyone else&apos;s, such as addresses, phone numbers or your school.</li>
        <li>Don&apos;t try to trick Zeus into saying something harmful, or try to break or overload the website.</li>
      </ul>

      <h2>What Zeus says</h2>
      <ul>
        <li>Zeus&apos;s replies are based on well-known versions of the Greek myths, kept simple. Myths often have more than one version.</li>
        <li>If you say yes to the AI helper, its replies can be wrong, so check facts that matter to you in a book or another trusted source.</li>
        <li>Zeus is a character, not a real person, and can&apos;t give you real-life advice.</li>
        <li>If anything in the chat upsets you, stop and talk to a trusted adult.</li>
      </ul>

      <h2>Gifts, favour and quizzes</h2>
      <p>
        Gifts, Zeus&apos;s favour and quiz scores are just part of the game. They have no real-world value, can&apos;t
        be bought, sold or swapped, and a gift is used up when you offer it to Zeus. They may change if the game
        changes.
      </p>

      <h2>The pictures and words</h2>
      <p>
        The pictures, quiz questions and conversations on The Descent were made for this project. Please don&apos;t
        copy them to use somewhere else.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You can delete your account at any time with <strong>Delete account</strong> on your Profile. This removes everything for good.</li>
        <li>Accounts that break these rules may be removed.</li>
        <li>The Descent is a student project with no guarantees: it might have bugs, be offline at times, or be taken down, especially once it has been marked.</li>
      </ul>

      <h2>Your privacy</h2>
      <p>
        The <Link to="/privacy">Privacy Policy</Link> explains what we save about you, why, and how to delete it.
      </p>

      <h2>Changes to these terms</h2>
      <p>If we change these rules, we&apos;ll update this page and the date at the top.</p>
    </InfoPage>
  );
}

export default Terms;
