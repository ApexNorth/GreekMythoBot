/**
 * @module frontend/src/routes/About
 * @description About page: what The Descent is, who it's for and how Zeus answers.
 */

import {Link} from 'react-router-dom';
import InfoPage from '../components/InfoPage.jsx';

/** About page: what The Descent is, who it's for, how Zeus answers and who made it. Anyone can read it. */
function About(){
  return (
    <InfoPage title="About The Descent">
      <h2>What is The Descent?</h2>
      <p>
        The Descent is a website where you talk with <strong>Zeus</strong>, king of the Greek gods, and learn the
        Greek myths as you go. Ask him about his family, his battles with the Titans, life on Mount Olympus, or
        anything else you&apos;re curious about.
      </p>

      <h2>What can you do?</h2>
      <ul>
        <li><strong>Chat with Zeus.</strong> His mood depends on how you treat him: his favour goes from 0 to 100, and you can see it in his face and pose.</li>
        <li><strong>Meet the other gods.</strong> When Zeus talks about another god, they appear beside him.</li>
        <li><strong>Take quizzes</strong> on 18 gods and goddesses. Get 3 or more right and you earn a gift.</li>
        <li><strong>Make offerings.</strong> Give Zeus a gift he loves and his favour goes up. Give him one he doesn&apos;t care for and it goes down.</li>
        <li><strong>Keep track on your Profile:</strong> your picture, how Zeus feels about you and the gifts you&apos;ve earned.</li>
      </ul>

      <h2>Who is it for?</h2>
      <p>
        Teenagers aged <strong>13 and over</strong> who are curious about Greek myths. You don&apos;t need to know
        anything about them before you start. Parents and carers can see exactly what we save on
        the <Link to="/privacy">Privacy</Link> page.
      </p>

      <h2>How does Zeus answer?</h2>
      <p>
        Almost everything Zeus says was written by our team. The website works out what you&apos;re asking about,
        picks a reply in Zeus&apos;s voice and remembers where the conversation has got to, so your choices change
        where it goes next.
      </p>
      <p>
        Sometimes Zeus won&apos;t know the answer. He may then offer to &quot;consult a power even mightier than
        myself&quot;. Only if you say yes, an AI service helps write his reply. If you say no, nothing is sent
        anywhere. The <Link to="/privacy">Privacy</Link> page explains what it gets.
      </p>

      <h2>About the myths</h2>
      <p>
        The Greek myths were told and retold for hundreds of years, so most stories have more than one version.
        We use well-known versions and keep them simple. If a story catches your interest, books and museums are a
        great place to find out more.
      </p>

      <h2>Who made it?</h2>
      <p>
        A team of four students made The Descent for the Software Engineering course at Bournemouth University in
        2026. It&apos;s coursework, not a business: there are no ads and nothing to buy, and the site may be taken
        down once it has been marked.
      </p>
    </InfoPage>
  );
}

export default About;
