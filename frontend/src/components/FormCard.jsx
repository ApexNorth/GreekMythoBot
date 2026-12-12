/**
 * @module frontend/src/components/FormCard
 * @description Navy card with a gold heading that holds a form (Log in, Register, Forgot and Reset password).
 */

import CardCorners from './CardCorners.jsx';
import GoldDivider from './GoldDivider.jsx';
import './FormCard.css';

/** Navy card with a gold heading that holds a form (Log in, Register, Forgot and Reset password). Sits on the cloud wall. */
function FormCard({title, onSubmit, children}){
  return (
    <main id="main" className="form-page">
      {/* noValidate: we show our own friendly messages instead of the browser's pop-ups */}
      <form className="form-card" onSubmit={onSubmit} noValidate>
        {/* The card's title is the page's main heading (the navbar already shows "The Descent") */}
        <CardCorners/>
        <h1>{title}</h1>
        <GoldDivider/>
        {children}
      </form>
    </main>
  );
}

export default FormCard;
