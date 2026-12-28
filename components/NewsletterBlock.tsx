"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

export function NewsletterBlock() {
  const [submitted, setSubmitted] = useState(false);

  // No newsletter service is connected yet, so nothing is stored or sent.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="newsletter" id="newsletter" aria-labelledby="newsletter-heading">
      <div className="newsletter-row">
        <div className="newsletter-art">
          <Image
            src="/images/newsletter-parrot.png"
            alt=""
            width={892}
            height={780}
            sizes="(max-width: 720px) 150px, 280px"
          />
        </div>
        <div className="newsletter-copy">
          <h2 id="newsletter-heading">Weekly business news from the nature isle</h2>
          <p>One email a week on what is changing for business and investment in Dominica.</p>
          <form onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Your email address"
              autoComplete="email"
              required
            />
            <button type="submit" className="button">
              Subscribe
            </button>
          </form>
          {submitted && (
            <p role="status">
              The newsletter is not open for sign-ups yet, so your address has not been saved.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
