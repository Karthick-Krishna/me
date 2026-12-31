"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, CheckCircle2, ChevronDown, Mail } from "lucide-react";
import { AEO_CORE_QUESTIONS, COMPANY_IDENTITY, FOUNDER_IDENTITY } from "@/lib/identity";

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
      aria-label="Back to top"
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back to top</span>
    </button>
  );
}

export function FaqAccordion({ limit }: { limit?: number }) {
  const items = limit ? AEO_CORE_QUESTIONS.slice(0, limit) : AEO_CORE_QUESTIONS;
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question} className="p-5 sm:p-6">
            <h3 className="text-base font-semibold text-slate-900">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? "rotate-180 text-blue-600" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-700">
              {item.shortAnswer}
            </p>
            {isOpen && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.detailedAnswer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ContactInterface() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || message.trim().length < 15) {
      setError("Please enter your name, a valid email, and a message (at least 15 characters).");
      setSubmitted(false);
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
        <h3 className="text-xl font-semibold text-slate-900">
          Executive Office
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Official correspondence for <strong>{FOUNDER_IDENTITY.canonicalName}</strong> and{" "}
          <strong>{COMPANY_IDENTITY.legalName}</strong>.
        </p>

        <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Role</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {FOUNDER_IDENTITY.designation}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Company</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {COMPANY_IDENTITY.legalName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Email</dt>
            <dd className="mt-0.5 flex items-center gap-2 text-blue-700">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{FOUNDER_IDENTITY.verificationPlaceholders.officialEmail}</span>
            </dd>
          </div>
        </dl>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              id="c-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
              placeholder="name@company.com"
            />
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="c-message" className="block text-sm font-medium text-slate-700">
            Message
          </label>
          <textarea
            id="c-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
            placeholder="Write your executive or corporate inquiry..."
          />
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        {submitted && (
          <div role="status" aria-live="polite" className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 p-3.5 text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>Inquiry brief prepared for {name} ({email}).</span>
          </div>
        )}

        <button
          type="submit"
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Send Inquiry
        </button>
      </form>
    </div>
  );
}
