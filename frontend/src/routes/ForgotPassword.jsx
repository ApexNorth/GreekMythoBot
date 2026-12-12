/**
 * @module frontend/src/routes/ForgotPassword
 * @description Forgot password page: asks for an email to send a reset link to (FE-33).
 */

import {useState} from 'react';
import {Link} from 'react-router-dom';
import SingleInput from '../components/SingleInput.jsx';
import CloudGate from '../components/CloudGate.jsx';
import FormCard from '../components/FormCard.jsx';
import {checkEmail} from '../utils/checks.js';
import {fetchEmail} from '../../../backend/dbquery.js';

/**
 * Asks the server about the email. Returns true if the server answered (whether or not the email
 * has an account), false if the reply made no sense. Throws an error if the server can't be reached.
 */
async function sendResetRequest(email){
  // TODO BACKEND: POST /api/forgot-password { email } should email the reset link; for now it only checks the email
  const rows = await fetchEmail(email);
  const matched = Array.isArray(rows) && rows[0] ? rows[0].matched : null;
  return matched == 0 || matched == 1;
}

/** Forgot password page: the player types their email and gets sent a link to choose a new password. */
function ForgotPassword(){
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Runs when the button is clicked (or Enter is pressed): checks the email, then sends it.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = checkEmail(email);
    setError(problem);
    if (problem){
      document.getElementById('email').focus();
      return;
    }

    setMessage('');
    setIsSending(true);
    try {
      // Same answer for emails with and without an account, so nobody can use it to find out which emails are signed up
      const isAnswered = await sendResetRequest(email);
      if (isAnswered) {setIsSent(true);}
      else {setMessage('Something went wrong. Please try again.');}
    } catch {
      setMessage("We can't reach the server right now. Please try again in a moment.");
    }
    setIsSending(false);
  };

  return (
    <CloudGate>
      <FormCard title="Forgot your password?" onSubmit={handleSubmit}>
        {isSent ? (
          // Same message whether or not the email has an account, so nobody can use it to find out
          <p className="form-message" role="status">
            If <strong>{email}</strong> has an account, we've sent it a link to choose a new password.
            Check your inbox (and your spam folder).
          </p>
        ) : (
          <>
            <p className="form-hint">Type the email you signed up with and we'll send you a link to choose a new password.</p>
            <SingleInput id="email" label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={error}/>
            <button type="submit" disabled={isSending}>{isSending ? 'Sending...' : 'Send reset link'}</button>
            {message && <p className="form-message" role="alert">{message}</p>}
          </>
        )}

        <p className="form-switch">Remembered it? <Link to="/login">Back to log in</Link></p>
      </FormCard>
    </CloudGate>
  );
}

export default ForgotPassword;
