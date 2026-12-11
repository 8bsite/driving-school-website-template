'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will call you within one working day.';
const MISSING = 'Please add your name and a phone number.';

/** The booking form. It only shows a line: nothing is sent anywhere yet (see AGENTS.md). */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const ok = String(data.get('name') ?? '').trim() && String(data.get('phone') ?? '').trim();
    setStatus(ok ? SENT : MISSING);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" noValidate onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__control" name="phone" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Postcode</span>
        <input className="m-field__control" name="postcode" type="text" autoComplete="postal-code" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Gearbox</span>
        <select className="m-field__control" name="gearbox">
          <option>Manual</option>
          <option>Automatic</option>
          <option>Not sure yet</option>
        </select>
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">When are you free?</span>
        <textarea className="m-field__control" name="message" rows={3} />
      </label>
      {" "}
      <div className="contact__send contact__wide">
        <button className="m-btn-3" type="submit">
          <span className="m-btn__label">Send request</span>
        </button>
        {" "}
        <p className="contact__status m-text-5" role="status" data-sent={SENT} data-missing={MISSING}>{status}</p>
      </div>
    </form>
  );
}
