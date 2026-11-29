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
    <section className="newsletter-wrap" id="newsletter" aria-labelledby="newsletter-heading">
      <div className="newsletter-block">
        <div className="newsletter-art">
          <Image
            src="/images/newsletter-parrot.png"
            alt=""
            width={892}
            height={780}
            sizes="(max-width: 768px) 150px, 300px"
          />
        </div>
        <div className="newsletter-copy">
          <h2 id="newsletter-heading" className="newsletter-heading serif-text">
            Weekly business news from the nature isle
          </h2>
          <p className="newsletter-text">
            One email a week on what is changing for business in Dominica.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />
            <button type="submit" className="subscribe-btn">
              Subscribe
            </button>
          </form>
          {submitted && (
            <p className="newsletter-note" role="status">
              The newsletter is not open for sign-ups yet, so your address has not been saved.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
