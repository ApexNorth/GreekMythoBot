/**
 * @module frontend/src/routes/Home
 * @description Homepage: an advert for The Descent that anyone can explore without an account (FE-05, FE-37).
 */

import {Link} from 'react-router-dom';
import olympusTemples from '../assets/home/olympus-temples.webp';
import zeus from '../assets/home/zeus.webp';
import kronos from '../assets/home/kronos.webp';
import chaos from '../assets/home/chaos.webp';
import olympusSky from '../assets/home/olympus-sky.webp';
import olympusMountains from '../assets/home/olympus-mountains.webp';
import olympusCliffs from '../assets/home/olympus-cliffs.webp';
import titansRuins from '../assets/home/titans-ruins.webp';
import primordialsNight from '../assets/home/primordials-night.webp';
import zeusThunder from '../assets/backgrounds/zeus/zeus-angry-3.webp';
import zeusHappy from '../assets/home/zeus-mood-happy.webp';
import zeusNeutral from '../assets/home/zeus-mood-neutral.webp';
import zeusAnnoyed from '../assets/home/zeus-mood-annoyed.webp';
import zeusAngry from '../assets/home/zeus-mood-angry.webp';
import cloudFrame from '../assets/clouds/cloud-frame.webp';
import cloudLeft from '../assets/clouds/cloud-left.webp';
import cloudRight from '../assets/clouds/cloud-right.webp';
import cloudLeftFront from '../assets/clouds/cloud-left-front.webp';
import cloudRightFront from '../assets/clouds/cloud-right-front.webp';
import GoldDivider from '../components/GoldDivider.jsx';
import dividers from '../data/dividers.js';
import CardCorners from '../components/CardCorners.jsx';
import {giftPicture} from '../utils/giftPictures.js';
import {avatars, avatarPicture} from '../data/avatars.js';
import QuizTeaser from '../components/QuizTeaser.jsx';
import ComingSoon from '../components/ComingSoon.jsx';
import './Home.css';

// Round portraits of all 18 gods (the same ones the Profile page uses)
const godPictures = import.meta.glob('../assets/profile/*.webp', {eager: true, import: 'default'});

// Zeus's four moods, from angry to happy, with the favour each one needs (the same groups as the Profile and the chat)
const zeusMoods = [
  {id: 'angry', picture: zeusAngry, word: 'Angry', range: 'Favour 0', text: 'He raises his thunderbolt and won’t talk to you at all.'},
  {id: 'dislike', picture: zeusAnnoyed, word: 'Dislikes you', range: 'Favour 1 to 33', text: 'Hand on hip, he wags his finger at you.'},
  {id: 'neutral', picture: zeusNeutral, word: 'Neutral', range: 'Favour 34 to 66', text: 'He explains things calmly, with an open palm.'},
  {id: 'like', picture: zeusHappy, word: 'Likes you', range: 'Favour 67 to 100', text: 'He opens his arms wide to welcome you.'},
];

// Zeus's powers, shown as gold badges in Meet Zeus (each with a small outline icon)
const zeusPowers = [
  {text: 'King of Mount Olympus', icon: 'M3 18h18M4 18l-1-10 5 4 4-7 4 7 5-4-1 10'},
  {text: 'Ruler of the sky', icon: 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4 4 0 1 1 17 18z'},
  {text: 'Master of the thunderbolt', icon: 'M13 2 4 14h7l-1 8 9-12h-7z'},
];

// Three of the gods who can appear beside Zeus, shown on the "Meet the other gods" card
const guestGods = ['athena', 'poseidon', 'kronos'];

// Three of Alex's 43 gifts, shown on the "Earn gifts" card
const showcaseGifts = ['Cut Ruby Ring', 'Illuminated Philosophy Scroll', 'Rare Black Tahitian Pearl'];

// The three ages of the gods under "The world of the myths", each with its own world behind it
// (same gods and pictures as the god selection page)
const godEras = [
  {
    id: 'olympians',
    family: 'The Olympians',
    title: 'Explore Olympus',
    backgrounds: [olympusSky, olympusMountains, olympusCliffs],
    god: zeus,
    godText: 'Zeus holding lightning bolts, with an eagle on his shoulder',
    story: 'High above the clouds, Zeus and the Olympian gods rule the world from their shining palaces on Mount Olympus. Each one looks after something different, from the sea to wisdom to love.',
    gods: [
      {id: 'zeus', name: 'Zeus', role: 'King of the gods'},
      {id: 'athena', name: 'Athena', role: 'Goddess of wisdom'},
      {id: 'poseidon', name: 'Poseidon', role: 'God of the sea'},
      {id: 'aphrodite', name: 'Aphrodite', role: 'Goddess of love'},
      {id: 'ares', name: 'Ares', role: 'God of war'},
      {id: 'hermes', name: 'Hermes', role: 'Messenger of the gods'},
    ],
    artStyle: 'red-figure pottery',
  },
  {
    id: 'titans',
    family: 'The Titans',
    title: 'The age of the Titans',
    backgrounds: [titansRuins],
    god: kronos,
    godText: 'Kronos holding a scythe and an hourglass, with broken chains on his wrists',
    story: 'Before the Olympians, the giant Titans ruled the world. Their king, Kronos, ruled over a golden age, until his son Zeus rose up and fought him for the throne.',
    gods: [
      {id: 'kronos', name: 'Kronos', role: 'King of the Titans'},
      {id: 'rhea', name: 'Rhea', role: 'Mother of the gods'},
      {id: 'atlas', name: 'Atlas', role: 'Holds up the sky'},
      {id: 'prometheus', name: 'Prometheus', role: 'Gave fire to people'},
      {id: 'hyperion', name: 'Hyperion', role: 'Titan of light'},
      {id: 'themis', name: 'Themis', role: 'Titan of justice'},
    ],
    artStyle: 'black-figure pottery',
  },
  {
    id: 'primordials',
    family: 'The Primordials',
    title: 'Where it all began',
    backgrounds: [primordialsNight],
    god: chaos,
    godText: 'Chaos, a swirling figure in purple and gold holding a glowing orb',
    story: 'Before the gods and the Titans, there was only Chaos. Then came the very first gods: Gaia the Earth, Nyx the Night and Tartarus, the deep, dark pit below the world.',
    gods: [
      {id: 'chaos', name: 'Chaos', role: 'The first of all'},
      {id: 'gaia', name: 'Gaia', role: 'The Earth'},
      {id: 'nyx', name: 'Nyx', role: 'The Night'},
      {id: 'ouranos', name: 'Ouranos', role: 'The sky'},
      {id: 'tartarus', name: 'Tartarus', role: 'The deep, dark pit'},
      {id: 'chronos', name: 'Chronos', role: 'Time itself'},
    ],
    artStyle: 'geometric patterns',
  },
];

/**
 * Homepage: an advert for The Descent that anyone can explore without an account.
 * It shows what the game is about, and signing up is only needed to actually play.
 * isLoggedIn swaps the sign-up buttons for ways back into the game.
 */
function Home({isLoggedIn = false}){
  return (
    <main id="main" className="home-page">
      {/* Welcome section: Olympus picture with the name, what it is, and where to go next */}
      <section className="home-hero" aria-labelledby="home-title">
        {/* alt="" because the picture is only decoration */}
        <img className="home-hero-picture" src={olympusTemples} alt=""/>

        {/* Clouds that slide apart when the page opens, like after logging in (skipped with "reduce motion") */}
        <div className="home-hero-clouds" aria-hidden="true">
          <img className="hero-cloud-frame" src={cloudFrame} alt=""/>
          <img className="hero-cloud-left" src={cloudLeft} alt=""/>
          <img className="hero-cloud-right" src={cloudRight} alt=""/>
          <img className="hero-cloud-left hero-cloud-front" src={cloudLeftFront} alt=""/>
          <img className="hero-cloud-right hero-cloud-front" src={cloudRightFront} alt=""/>
        </div>

        <div className="home-hero-card">
          <CardCorners/>
          <h1 id="home-title">The Descent</h1>
          <GoldDivider kind="olympians"/>
          <p className="home-tagline">Chat with Zeus, king of the gods.</p>
          <p className="home-intro">
            Ask Zeus about his life and the famous myths, win his favour, and test what you know
            about all 18 Greek gods in their quizzes. A fun new way to learn the Greek myths, made for ages 13 and up.
          </p>
          <div className="home-actions">
            {/* Main button scrolls down to explore; signing up (or, once logged in, Zeus's chat) is the second choice */}
            <a href="#meet-zeus" className="home-button home-button-main">Explore ↓</a>
            {isLoggedIn
              ? <Link to="/chat/zeus" className="home-button">Chat with Zeus</Link>
              : <Link to="/registration" className="home-button">Sign up free</Link>}
          </div>
        </div>
      </section>

      {/* Meet Zeus: the god you chat with, an example conversation, his moods, and other gods appearing as he talks */}
      <section id="meet-zeus" className="home-zeus" aria-labelledby="zeus-title">
        {/* Decoration: faint lightning bolts flashing in the stormy sky behind him */}
        <div className="zeus-storm" aria-hidden="true">
          {['one', 'two', 'three'].map((bolt) => (
            <svg key={bolt} className={`zeus-bolt zeus-bolt-${bolt}`} viewBox="0 0 40 100"><path d="M24 0 6 56h14L12 100 36 38H22z"/></svg>
          ))}
        </div>

        <div className="home-section zeus-layout">
          {/* Zeus, big, with a golden glow behind him */}
          <div className="zeus-figure">
            <img
              className="zeus-intro-picture"
              src={zeusThunder}
              alt="Zeus standing on a cloud, raising a crackling thunderbolt above his head"
              width="683"
              height="1024"
              loading="lazy"
            />
          </div>

          <div className="zeus-intro-details">
            <p className="zeus-eyebrow">King of the gods</p>
            <h2 id="zeus-title">Meet Zeus</h2>
            <GoldDivider kind="olympians"/>
            <p className="zeus-lead">Ruler of the sky and thunder, and your guide to the Greek myths.</p>

            <ul className="zeus-powers" role="list">
              {zeusPowers.map((power) => (
                <li key={power.text}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={power.icon}/></svg>
                  {power.text}
                </li>
              ))}
            </ul>

            {/* An example conversation with the same bubbles as the chat page */}
            <div className="zeus-example-chat">
              <p className="chat-bubble chat-bubble-god"><span className="chat-speaker">Zeus</span>Who dares climb Olympus uninvited?</p>
              <p className="chat-bubble chat-bubble-player"><span className="chat-speaker">You</span>Tell me about Athena!</p>
              <p className="chat-bubble chat-bubble-god"><span className="chat-speaker">Zeus</span>My daughter Athena was born from my own head, fully grown and wearing armour!</p>
              <p className="zeus-guest">
                {/* Decorative: the sentence says what happens */}
                <img src={godPictures['../assets/profile/athena.webp']} alt="" width="56" height="56" loading="lazy"/>
                When Zeus talks about another god, their picture appears beside him.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* His mood follows your favour: Zeus's four moods side by side, from angry to happy, with a favour scale underneath */}
      <section className="home-moods" aria-labelledby="moods-title">
        <div className="home-section">
          <h2 id="moods-title">His mood follows your favour</h2>
          <GoldDivider kind="olympians"/>
          <p className="home-section-intro">
            Zeus’s mood depends on how much he likes you, and you can see it in the way he stands while you chat.
          </p>

          <ul className="mood-cards" role="list">
            {zeusMoods.map((mood) => (
              <li key={mood.id} className={`mood-card mood-card-${mood.id}`}>
                {/* Decorative: the mood is written underneath */}
                <div className="mood-picture">
                  <img src={mood.picture} alt="" width="122" height="220" loading="lazy"/>
                </div>
                <h3>{mood.word}</h3>
                <p className="mood-range">{mood.range}</p>
                <p>{mood.text}</p>
              </li>
            ))}
          </ul>

          {/* Favour scale from 0 to 100 under the cards (decoration: the ranges are written on each card) */}
          <div className="mood-scale" aria-hidden="true">
            <span className="mood-scale-bar"></span>
            <span className="mood-scale-labels"><span>0</span><span>More favour →</span><span>100</span></span>
          </div>
        </div>
      </section>

      {/* The world of the myths: a short intro, then one big screen per age (to learn about, and each god has a quiz) */}
      <section id="world-of-the-myths" aria-labelledby="gods-title">
        <div className="home-section">
          <h2 id="gods-title">The world of the myths</h2>
          <GoldDivider kind="titans"/>
          <p className="home-section-intro">
            Three ages of the Greek myths, with six gods in each. Zeus can tell you about all of them,
            and every god has a quiz to take.
          </p>
        </div>

        {godEras.map((era) => (
          <article key={era.id} className={`god-era god-era-${era.id}`} aria-labelledby={`${era.id}-title`}>
            {/* The world behind the god: picture layers, back to front (decoration only) */}
            {era.backgrounds.map((picture) => (
              <img key={picture} className="god-era-background" src={picture} alt="" loading="lazy"/>
            ))}

            <img className="god-era-god" src={era.god} alt={era.godText} width="560" height="840" loading="lazy"/>

            <div className="god-era-card">
              <CardCorners/>
              <p className="god-era-family">{era.family}</p>
              <h3 id={`${era.id}-title`}>{era.title}</h3>
              <img className="god-era-divider" src={dividers[era.id]} alt="" width="220" height="25" loading="lazy"/>
              <p>{era.story}</p>
              {/* Every god in this age: portrait, name and what they're the god of */}
              <ul className="god-era-gods" role="list">
                {era.gods.map((god) => (
                  <li key={god.id}>
                    <img src={godPictures[`../assets/profile/${god.id}.webp`]} alt="" width="56" height="56" loading="lazy"/>
                    <span>
                      <strong>{god.name}</strong>
                      {god.role}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="god-era-quizzes">{era.gods.length} gods, {era.gods.length} quizzes to take</p>
              <p className="god-era-style">Art style: {era.artStyle}</p>
            </div>
          </article>
        ))}
      </section>

      {/* What you can do: describes the game's features (an advert only, nothing here is clickable) */}
      <section className="home-features" aria-labelledby="features-title">
        <div className="home-section">
          <h2 id="features-title">What you can do</h2>
          <GoldDivider kind="primordials"/>
          <p className="home-section-intro">
            Chat with Zeus, learn about every god, and collect gifts for the king of Olympus.
          </p>

          <div className="feature-cards">
            <article className="feature-card">
              {/* Little example chat; aria-hidden so screen readers only read the real text below */}
              <div className="feature-picture feature-chat" aria-hidden="true">
                <p className="chat-bubble chat-bubble-god">Who dares to climb Mount Olympus?</p>
                <p className="chat-bubble chat-bubble-player">It's me! Why do you throw lightning?</p>
              </div>
              <h3>Talk to Zeus</h3>
              <p>Ask him about his life, his powers and his famous myths. He answers in his own way, and his mood shows how much he likes you.</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-gifts" aria-hidden="true">
                {showcaseGifts.map((name) => (
                  <img key={name} src={giftPicture(name)} alt="" width="84" height="84" loading="lazy"/>
                ))}
              </div>
              <h3>Earn gifts</h3>
              <p>Ruby rings, ancient scrolls, rare pearls... Score 3 out of 4 in any god&apos;s quiz to earn one of 43 gifts. Collect them on your Profile and offer them to Zeus.</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-favour" aria-hidden="true">
                <img src={giftPicture('Gilded Laurel Wreath')} alt="" width="84" height="84" loading="lazy"/>
                <div className="favour-meter">
                  <span className="favour-meter-label">Zeus's favour</span>
                  <span className="favour-meter-bar"><span className="favour-meter-fill"></span></span>
                </div>
              </div>
              <h3>Win Zeus&apos;s favour</h3>
              <p>Your friendship with Zeus grows with what you say and the gifts you give him. Annoy him too much and he&apos;ll stop talking to you!</p>
            </article>

            <article className="feature-card">
              {/* Example quiz question with the right answer ticked */}
              <div className="feature-picture feature-quiz" aria-hidden="true">
                <p className="quiz-example-question">What is Zeus the god of?</p>
                <p className="quiz-example-choice">The sea</p>
                <p className="quiz-example-choice quiz-example-right">✓ The sky and thunder</p>
                <p className="quiz-example-choice">The Underworld</p>
              </div>
              <h3>Take 18 quizzes</h3>
              <p>All 18 gods have a short quiz about their myths. Get 3 out of 4 in any quiz to earn a gift for Zeus.</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-companions" aria-hidden="true">
                {avatars.map((avatar) => (
                  <img key={avatar.id} src={avatarPicture(avatar.id)} alt="" width="60" height="60" loading="lazy"/>
                ))}
              </div>
              <h3>Choose your companion</h3>
              <p>Pick your profile picture: an owl, a pegasus, a Cerberus pup, a dolphin, a hero's helmet or a phoenix. No photos needed.</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-guests" aria-hidden="true">
                {guestGods.map((id) => (
                  <img key={id} src={godPictures[`../assets/profile/${id}.webp`]} alt="" width="72" height="72" loading="lazy"/>
                ))}
              </div>
              <h3>Meet the other gods</h3>
              <p>When Zeus tells you about another god, they appear beside him. Your Profile keeps track of every god you&apos;ve met.</p>
            </article>
          </div>

          {/* What we plan next, so visitors know the other gods are on the way */}
          <ComingSoon
            title="More gods to talk to"
            gods={['athena', 'poseidon', 'aphrodite', 'hermes', 'kronos', 'gaia']}
            now="Zeus is the only god you can chat with. Some of the other gods appear beside him when he talks about them, and all 18 gods have a quiz."
          />
        </div>
      </section>

      {/* Can you answer this? One real quiz question to try, so visitors can play before signing up */}
      <section className="home-section home-try" aria-labelledby="try-title">
        <h2 id="try-title">Can you answer this?</h2>
        <GoldDivider kind="olympians"/>
        <p className="home-section-intro">
          Here's a question from one of the gods' quizzes. Have a go, no account needed.
        </p>
        <QuizTeaser/>
      </section>

      {/* For parents: what the game is, who it's for and what we ask for (NFR-13) */}
      <section className="home-section home-parents" aria-labelledby="parents-title">
        <h2 id="parents-title">For parents and carers</h2>
        <GoldDivider kind="titans"/>
        <p className="home-section-intro">
          The Descent is a learning game about Greek mythology. Players chat with Zeus, king of
          the Greek gods, and learn about the other gods through his stories and short quizzes.
        </p>
        {/* role="list" keeps it a list for screen readers in Safari (the bullets are hidden) */}
        <ul className="parent-points" role="list">
          <li>
            <strong>Ages 13 and up.</strong> Everyone gives their date of birth when they sign up,
            and younger children can't create an account.
          </li>
          <li>
            <strong>Only what we need.</strong> We ask for an email, a username, a date of birth and
            a password. Nothing else.
          </li>
          <li>
            <strong>Real myths, made simple.</strong> Players learn the stories of the Greek gods by
            asking questions, instead of reading long pages of text.
          </li>
        </ul>
      </section>

      {/* Begin your descent: the one big sign-up push at the very end (logged in: back into the game) */}
      <section className="home-signup" aria-labelledby="signup-title">
        {isLoggedIn ? (
          <div className="home-section">
            <h2 id="signup-title">Your descent continues</h2>
            <GoldDivider kind="primordials"/>
            <p className="home-section-intro">
              Zeus is waiting for you. Carry on your conversation, or meet the other gods in the Pantheon.
            </p>
            <Link to="/chat/zeus" className="home-button home-button-signup">Chat with Zeus</Link>
            <p className="home-login">
              Or <Link to="/travel">visit the Pantheon</Link>
            </p>
          </div>
        ) : (
          <div className="home-section">
            <h2 id="signup-title">Begin your descent</h2>
            <GoldDivider kind="primordials"/>
            <p className="home-section-intro">
              Zeus is waiting. Create a free account to start chatting with him.
            </p>
            <Link to="/registration" className="home-button home-button-signup">Create your free account</Link>
            <p className="home-login">
              Already have one? <Link to="/login">Log in</Link>
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
