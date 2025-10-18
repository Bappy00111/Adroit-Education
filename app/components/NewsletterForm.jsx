// NewsletterForm.jsx
"use client"
import React, { useState } from "react";

export default function NewsletterForm({ onSubscribe, requestVerificationToken }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubscribe ? onSubscribe(email) : console.log("Subscribe:", email);
  };

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 text-white">
        <div className="flex flex-wrap">
          <div className="w-full md:w-2/3">
            <h2 className="text-2xl font-semibold leading-tight  md:text-3xl">
              <strong className="font-bold">Let’s Work</strong> Towards Achieving Your College Endeavours!
            </h2>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="w-full rounded-md border border-gray-300 px-4 py-3  placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  id="btnSubscribe"
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#ec632f] px-5 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Subscribe
                </button>
              </div>

              {requestVerificationToken && (
                <input
                  type="hidden"
                  name="__RequestVerificationToken"
                  value={requestVerificationToken}
                />
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
