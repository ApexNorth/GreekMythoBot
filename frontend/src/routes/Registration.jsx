/**
 * @module frontend/src/routes/Registration
 * @description Register page: email, username, date of birth, password, captcha and Terms (FE-01, FE-34, FE-35).
 */

import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import SingleInput from '../components/SingleInput.jsx';
import CloudGate from '../components/CloudGate.jsx';
import FormCard from '../components/FormCard.jsx';
import {checkEmail, checkNewPassword, checkConfirmPassword, checkUsername, checkDateOfBirth, checkCaptcha, todayAsText} from '../utils/checks.js';
import './Registration.css';
import {addUser} from '../../../backend/dbquery.js';

// TODO BACKEND: GET /api/captcha should give us the captcha. Fake code until then.
/** Makes a random 6-letter captcha code (capital and small letters). */
function generateCaptcha(){
  let code = '';
  const lowerAlphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
  const upperAlphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  const fullAlphabet = [...lowerAlphabet, ...upperAlphabet];

  for (let i = 0; i < 6; ++i){
    switch (Math.floor(Math.random() * 2)){
      case 0:
        code += fullAlphabet[Math.floor(Math.random() * fullAlphabet.length)];
        break;
      case 1:
        code += Math.floor(Math.random() * 10).toString();
        break;
    }
  }
  
  return code;
}

const captchaCode = generateCaptcha();

/**
 * Sends the new account to the server. The server replies with
 */
async function sendRegistration(details){
  return await addUser(details)
}


/** Registration page: the form a new user fills in to create an account. onLogin runs when it works. */
function Registration({onLogin = () => {}}){
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate();

  // Runs when Register is clicked (or Enter is pressed): checks every field and shows any problems.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      email: checkEmail(email),
      username: checkUsername(username),
      'date-of-birth': checkDateOfBirth(dateOfBirth),
      password: checkNewPassword(password),
      'confirm-password': checkConfirmPassword(password, confirmPassword),
      captcha: checkCaptcha(captcha),
      terms: agreed ? '' : 'Please tick the box to agree before you register.',
    };
    setErrors(newErrors);

    // Find the first field with a problem and move the cursor there
    const firstProblem = Object.keys(newErrors).find((field) => newErrors[field] !== '');
    if (firstProblem){
      setMessage('Please fix the problems shown above.');
      document.getElementById(firstProblem).focus();
      return;
    }

    // Send to the server, then open the clouds or show what went wrong
    setMessage('');
    setIsSending(true);
    try {
      const reply = await sendRegistration({ email, username, dateOfBirth, password, date: todayAsText() });
      if (reply) {
        setIsOpen(true);
        onLogin(reply);
        // Navigate to god selection after the cloud animation
        const waitTime = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1000 : 3000;
        setTimeout(() => navigate('/travel'), waitTime);
      } else if (captcha != captchaCode) {
        setErrors({ captcha: "That code isn't right. Check it and try again." });
        document.getElementById('captcha')?.focus();
      } else {
        setErrors({ email: 'That email already has an account. Try logging in instead.' });
        document.getElementById('email')?.focus();
      }
    } catch (error) {
      console.error("Registration request failed:", error);
      setMessage("We can't reach the server right now. Please try again in a moment.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <CloudGate isOpen={isOpen} openMessage={`Welcome, ${username}!`}>
      {/* Registration form: same fields and order as the Figma wireframe */}
      <FormCard title="Register" onSubmit={handleSubmit}>
        <SingleInput id="email" label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email}/>
        <SingleInput id="username" label="Username" placeholder="Pick a name the gods will call you" value={username} onChange={(e) => setUsername(e.target.value)} error={errors.username}/>
        <SingleInput id="date-of-birth" label="Date of birth" type="date" max={todayAsText()} value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} error={errors['date-of-birth']}/>
        <SingleInput id="password" label="Password" type="password" placeholder="8+ characters, A-Z, a-z and a symbol" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password}/>
        <SingleInput id="confirm-password" label="Confirm password" type="password" placeholder="Type your password again" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} error={errors['confirm-password']}/>

        {/* Captcha: shows the code to copy. Becomes an image from the backend later. */}
        <p className="captcha-code">Captcha code: <strong>{captchaCode}</strong></p>
        <SingleInput id="captcha" label="Enter captcha" placeholder="Type the code above" value={captcha} onChange={(e) => setCaptcha(e.target.value)} error={errors.captcha}/>

        <div className="terms">
          <input id="terms" type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
            aria-invalid={errors.terms ? 'true' : 'false'} aria-describedby={errors.terms ? 'terms-error' : undefined}/>
          {/* The links open in a new tab, so nothing typed in the form is lost */}
          <label htmlFor="terms">
            I agree to the <Link to="/terms" target="_blank" rel="noopener noreferrer">Terms<span className="new-tab-note"> (opens in a new tab)</span></Link> and
            the <Link to="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy<span className="new-tab-note"> (opens in a new tab)</span></Link>
          </label>
        </div>
        {errors.terms && <p id="terms-error" className="input-error terms-error">{errors.terms}</p>}

        <button type="submit" disabled={isSending}>{isSending ? 'Registering...' : 'Register'}</button>

        {message && <p className="form-message" role="alert">{message}</p>}

        <p className="form-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </FormCard>
    </CloudGate>
  );
}

export default Registration;
