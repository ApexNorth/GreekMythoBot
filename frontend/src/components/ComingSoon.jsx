/**
 * @module frontend/src/components/ComingSoon
 * @description "Coming soon" box for the gods you can't chat with yet.
 */

import './ComingSoon.css';

// Small round pictures of the gods (assets/profile/athena.webp ...), shown greyed out because they're not ready yet
const godPictures = import.meta.glob('../assets/profile/*.webp', {eager: true, import: 'default'});

// What's coming for the other gods, each with a small icon (the same three on every page)
const plans = [
  {id: 'chat', text: 'Chat with them, like you chat with Zeus', icon: 'M4 5h16v10H9l-5 4z'},
  {id: 'gifts', text: 'Give them gifts they love', icon: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1s6 1 6 1c2-4 6-4 6-1s-6 1-6 1'},
  {id: 'favour', text: 'Win their favour and watch their mood change', icon: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z'},
];

/**
 * A clear "Coming soon" box for the other gods: a ribbon, a heading, greyed-out gods,
 * what's planned, and what players can do today (now).
 */
function ComingSoon({title, gods = [], now}){
  return (
    <div className="coming-soon">
      <p className="coming-soon-label">Coming soon</p>
      <h3 className="coming-soon-title">{title}</h3>

      {/* Decorative: greyed-out gods, to show they aren't ready to talk yet */}
      {gods.length > 0 && (
        <div className="coming-soon-gods" aria-hidden="true">
          {gods.map((id) => (
            <img key={id} src={godPictures[`../assets/profile/${id}.webp`]} alt="" width="56" height="56" loading="lazy"/>
          ))}
        </div>
      )}

      <ul className="coming-soon-plans" role="list">
        {plans.map((plan) => (
          <li key={plan.id}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={plan.icon}/></svg>
            {plan.text}
          </li>
        ))}
      </ul>

      {now && <p className="coming-soon-now"><strong>For now:</strong> {now}</p>}
    </div>
  );
}

export default ComingSoon;
