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
import cloudFrame from '../assets/clouds/cloud-frame.webp';
import cloudLeft from '../assets/clouds/cloud-left.webp';
import cloudRight from '../assets/clouds/cloud-right.webp';
import cloudLeftFront from '../assets/clouds/cloud-left-front.webp';
import cloudRightFront from '../assets/clouds/cloud-right-front.webp';
import dividerOlympians from '../assets/home/divider-olympians.webp';
import dividerTitans from '../assets/home/divider-titans.webp';
import dividerPrimordials from '../assets/home/divider-primordials.webp';
import CardCorners from '../components/CardCorners.jsx';
import {giftPicture} from '../utils/giftPictures.js';
import {avatars, avatarPicture} from '../data/avatars.js';
import QuizTeaser from '../components/QuizTeaser.jsx';
import './Home.css';

// Round portraits of all 18 gods (the same ones the Profile page uses)
const godPictures = import.meta.glob('../assets/profile/*.webp', {eager: true, import: 'default'});

// Nora's gold dividers from the Gods page: a laurel (Olympians), lightning (Titans), moon and stars (Primordials)
const dividers = {olympians: dividerOlympians, titans: dividerTitans, primordials: dividerPrimordials};

// Three of Alex's 43 gifts, shown on the "Give gifts" card
const showcaseGifts = ['Cut Ruby Ring', 'Illuminated Philosophy Scroll', 'Rare Black Tahitian Pearl'];

// The three ages of the gods under "Meet the gods", each with its own world behind it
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
    title: 'Meet the Titans',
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

/** Two of Nora's gold dividers with a star in the middle, under the big headings. kind = which age's divider. */
function HomeDivider({kind}){
  return (
    <div className="home-divider" aria-hidden="true">
      <img src={dividers[kind]} alt="" width="240" height="28"/>
      <span>✦</span>
      <img src={dividers[kind]} alt="" width="240" height="28"/>
    </div>
  );
}

/**
 * Homepage: an advert for The Descent that anyone can explore without an account.
 * It shows what the game is about, and signing up is only needed to actually play.
 */
function Home(){
  return (
    <main className="home-page">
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
          <HomeDivider kind="olympians"/>
          <p className="home-tagline">Chat with the gods of Ancient Greece.</p>
          <p className="home-intro">
            Pick a god, ask them your questions and win their favour with gifts.
            A fun new way to learn the Greek myths, made for ages 13 and up.
          </p>
          <div className="home-actions">
            {/* Main button scrolls down to explore; signing up is the second choice */}
            <a href="#meet-the-gods" className="home-button home-button-main">Explore ↓</a>
            <Link to="/registration" className="home-button">Sign up free</Link>
          </div>
        </div>
      </section>

      {/* Meet the gods: a short intro, then one big screen per age (just to look at, you need an account to chat) */}
      <section id="meet-the-gods" aria-labelledby="gods-title">
        <div className="home-section">
          <h2 id="gods-title">Meet the gods</h2>
          <HomeDivider kind="titans"/>
          <p className="home-section-intro">
            Three families of gods, each from a different age of the Greek myths.
            Who will you visit first?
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
              <p className="god-era-style">Art style: {era.artStyle}</p>
            </div>
          </article>
        ))}
      </section>

      {/* What you can do: describes the game's features (an advert only, nothing here is clickable) */}
      <section className="home-features" aria-labelledby="features-title">
        <div className="home-section">
          <h2 id="features-title">What you can do</h2>
          <HomeDivider kind="primordials"/>
          <p className="home-section-intro">
            Every god has their own personality, their own stories and their own favourite gifts.
          </p>

          <div className="feature-cards">
            <article className="feature-card">
              {/* Little example chat; aria-hidden so screen readers only read the real text below */}
              <div className="feature-picture feature-chat" aria-hidden="true">
                <p className="chat-bubble chat-bubble-god">Who dares to climb Mount Olympus?</p>
                <p className="chat-bubble chat-bubble-player">It's me! Why do you throw lightning?</p>
              </div>
              <h3>Talk to a god</h3>
              <p>Ask them about their lives, their powers and their famous myths. Each god answers in their own way.</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-gifts" aria-hidden="true">
                {showcaseGifts.map((name) => (
                  <img key={name} src={giftPicture(name)} alt="" width="84" height="84" loading="lazy"/>
                ))}
              </div>
              <h3>Give gifts</h3>
              <p>Ruby rings, ancient scrolls, rare pearls... There are 43 gifts, and every god loves different things. Choose the wrong gift and they won't be happy!</p>
            </article>

            <article className="feature-card">
              <div className="feature-picture feature-favour" aria-hidden="true">
                <img src={giftPicture('Gilded Laurel Wreath')} alt="" width="84" height="84" loading="lazy"/>
                <div className="favour-meter">
                  <span className="favour-meter-label">Zeus's favour</span>
                  <span className="favour-meter-bar"><span className="favour-meter-fill"></span></span>
                </div>
              </div>
              <h3>Win their favour</h3>
              <p>Your friendship with each god grows with what you say and give. Annoy them too much and they'll stop talking to you!</p>
            </article>

            <article className="feature-card">
              {/* Example quiz question with the right answer ticked */}
              <div className="feature-picture feature-quiz" aria-hidden="true">
                <p className="quiz-example-question">What is Zeus the god of?</p>
                <p className="quiz-example-choice">The sea</p>
                <p className="quiz-example-choice quiz-example-right">✓ The sky and thunder</p>
                <p className="quiz-example-choice">The Underworld</p>
              </div>
              <h3>Test what you know</h3>
              <p>Every god has a short quiz about their myths. Right answers win their favour, and 3 out of 4 earns you a gift.</p>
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
              <div className="feature-picture feature-travel" aria-hidden="true">
                <img src={olympusTemples} alt="" loading="lazy"/>
              </div>
              <h3>Travel between worlds</h3>
              <p>The clouds part to carry you to each god's world, from sunny Mount Olympus to the oldest, darkest corners of the myths.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Can you answer this? One real quiz question to try, so visitors can play before signing up */}
      <section className="home-section home-try" aria-labelledby="try-title">
        <h2 id="try-title">Can you answer this?</h2>
        <HomeDivider kind="olympians"/>
        <p className="home-section-intro">
          Here's a question from one of the gods' quizzes. Have a go, no account needed.
        </p>
        <QuizTeaser/>
      </section>

      {/* For parents: what the game is, who it's for and what we ask for (NFR-13) */}
      <section className="home-section home-parents" aria-labelledby="parents-title">
        <h2 id="parents-title">For parents and carers</h2>
        <HomeDivider kind="titans"/>
        <p className="home-section-intro">
          The Descent is a learning game about Greek mythology. Players chat with characters
          based on the Greek gods and find out about their stories along the way.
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

      {/* Begin your descent: the one big sign-up push, at the very end of the page */}
      <section className="home-signup" aria-labelledby="signup-title">
        <div className="home-section">
          <h2 id="signup-title">Begin your descent</h2>
          <HomeDivider kind="primordials"/>
          <p className="home-section-intro">
            The gods of Olympus are waiting. Create a free account to start chatting with them.
          </p>
          <Link to="/registration" className="home-button home-button-signup">Create your free account</Link>
          <p className="home-login">
            Already have one? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
