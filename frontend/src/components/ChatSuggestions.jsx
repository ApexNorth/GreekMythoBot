import './ChatSuggestions.css';

// Starter questions Zeus has a proper answer for (each checked against the chat server on 10 Dec)
const ZEUS_SUGGESTIONS = [
  'Who are you?',
  'Tell me about Athena',
  'Tell me a myth',
  'Can I take your quiz?',
];

/**
 * Example questions under a new conversation, for players who aren't sure what to ask (FE-24).
 * Clicking one sends it as the player's message. disabled while the god is busy.
 */
function ChatSuggestions({name, suggestions = ZEUS_SUGGESTIONS, onPick, disabled = false}){
  if (!Array.isArray(suggestions) || suggestions.length === 0) {return null;}
  return (
    <div className="chat-suggestions">
      <p className="chat-suggestions-title" id="chat-suggestions-title">Not sure what to ask {name}? Try one of these:</p>
      <ul className="chat-suggestions-list" aria-labelledby="chat-suggestions-title">
        {suggestions.map((question) => (
          <li key={question}>
            <button type="button" className="chat-suggestion" onClick={() => onPick(question)} disabled={disabled}>
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ChatSuggestions;
