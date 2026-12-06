import {useState, useRef} from 'react';
import {requestAccountDeletion} from '../utils/demoServer.js';
import './DeleteAccount.css';

// TODO BACKEND: set this to false once the server can delete accounts.
const USE_FAKE_SERVER = true;

/** Asks the server to delete the player's account. Returns true if the request was accepted. */
async function sendDeleteRequest(){
  if (USE_FAKE_SERVER) {
    const reply = await requestAccountDeletion();
    return Boolean(reply && reply.requested === true);
  }

  // TODO BACKEND: POST /api/user/deleteAccount { userID } -> {requested: true}; also deletes chats, favour and gifts (BE-05)
  const response = await fetch('/api/user/deleteAccount', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({}),
  });
  const reply = await response.json();
  return Boolean(reply && reply.requested === true);
}

/** Red "Delete account" button: asks "Are you sure?" in a pop-up, sends the request, then says what happens next. */
function DeleteAccount(){
  // What the pop-up shows: closed, confirm, sending, done or failed
  const [stage, setStage] = useState('closed');
  const dialogRef = useRef(null);

  const openDialog = () => {
    setStage('confirm');
    dialogRef.current.showModal();
  };

  // Closing goes through the dialog, so Escape and the buttons end up in the same place (onClose)
  const closeDialog = () => {
    dialogRef.current.close();
  };

  const handleYes = async () => {
    setStage('sending');
    try {
      setStage(await sendDeleteRequest() ? 'done' : 'failed');
    } catch {
      setStage('failed');
    }
  };

  // Don't let Escape close the pop-up while the request is on its way
  const handleCancel = (e) => {
    if (stage === 'sending') {e.preventDefault();}
  };

  return (
    <>
      <button type="button" className="delete-account-button" onClick={openDialog}>Delete account</button>

      <dialog ref={dialogRef} className="delete-dialog" aria-labelledby="delete-dialog-title" onClose={() => setStage('closed')} onCancel={handleCancel}>
        {/* Step 1: are you sure? "No" has the focus, so pressing Enter by accident keeps the account */}
        {(stage === 'confirm' || stage === 'sending') && (
          <>
            <h2 id="delete-dialog-title">Are you sure?</h2>
            <p>Deleting your account removes your chats, your favour with the gods and your gifts. You can't undo this.</p>
            <div className="delete-dialog-actions">
              <button type="button" className="delete-account-button" onClick={handleYes} disabled={stage === 'sending'}>
                {stage === 'sending' ? 'Sending...' : 'Yes, delete it'}
              </button>
              <button type="button" className="profile-button profile-button-light" onClick={closeDialog} disabled={stage === 'sending'} autoFocus>
                No, keep it
              </button>
            </div>
          </>
        )}

        {/* Step 2: the request went through */}
        {stage === 'done' && (
          <>
            <h2 id="delete-dialog-title">Request sent</h2>
            <p role="status">Your request has been submitted. You'll receive an email once your account has been deleted.</p>
            <div className="delete-dialog-actions">
              <button type="button" className="profile-button" onClick={closeDialog} autoFocus>OK</button>
            </div>
          </>
        )}

        {/* Or it didn't: say so, never a blank pop-up (NFR-06) */}
        {stage === 'failed' && (
          <>
            <h2 id="delete-dialog-title">Something went wrong</h2>
            <p role="alert">We couldn't send your request. Please try again in a moment.</p>
            <div className="delete-dialog-actions">
              <button type="button" className="delete-account-button" onClick={handleYes} autoFocus>Try again</button>
              <button type="button" className="profile-button profile-button-light" onClick={closeDialog}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

export default DeleteAccount;
