"use client";

import { useState } from "react";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons";

const topics = ["Collaboration", "Job opportunity", "Just saying hi"];

function CopyDetail({ label, value, href, icon }: {
  label: string; value: string; href: string; icon: React.ReactNode;
}) {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("Copied!");
    } catch {
      setFeedback("Select and copy manually");
    }
    window.setTimeout(() => setFeedback(""), 2400);
  }
  return (
    <div className="contact__detail">
      <span className="contact__symbol">{icon}</span>
      <div>
        <span>{label}</span>
        <a href={href}>{value}</a>
      </div>
      <button type="button" onClick={copy} aria-label={`Copy ${label}`} title={`Copy ${label}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="3" />
          <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
        </svg>
      </button>
      <span className="contact__feedback" role="status">{feedback}</span>
    </div>
  );
}

export default function ContactForm({ linkedin, github, email: publicEmail, phone }: {
  linkedin: string; github: string; email?: string; phone?: string;
}) {
  const address = publicEmail?.trim() || "abdisalammoh8@gmail.com";
  const number = phone?.trim() || "+252 63 317 3144";
  const digits = number.replace(/\D/g, "").replace(/^00/, "");
  const international = /^(\+|00)/.test(number);
  const whatsapp = !international && digits.length === 9 ? "252" + digits : digits;
  const dial = international || whatsapp.length > 9 ? "+" + whatsapp : digits;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // bot

    const name = (data.name || "").trim();
    const email = (data.email || "").trim();
    const body = (data.message || "").trim();
    const subject = (data.subject || "").trim();
    const topic = topics.includes(data.topic) ? data.topic : topics[0];
    const message = `${topic}${subject ? ` — ${subject}` : ""}\n\n${body}`;
    if (!name || !email || !body) { setState("error"); setMailto(""); return setMsg("Please fill in your name, email and message."); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setState("error"); setMailto(""); return setMsg("Please enter a valid email address."); }

    setMailto("");
    setState("sending");
    setMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website: "" }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 400) { setState("error"); setMailto(""); return setMsg(json.error || "Please check the form."); }
      if (!res.ok) throw new Error(json.error || "failed");
      form.reset();
      setState("sent");
      setMsg("Thanks! Your message has been sent. I'll get back to you soon.");
    } catch {
      // Backup: open the visitor's email app with the message already written
      const link = `mailto:${address}?subject=${encodeURIComponent(`${subject || topic} — ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
      setState("error");
      setMailto(link);
      setMsg("The form couldn't send right now. ");
      try { window.location.href = link; } catch {}
    }
  }

  return (
    <div className="card contact">
      <div className="contact__intro">
        <h2 className="contact__title">Get in <span>touch.</span></h2>
        <p>Have a project in mind or just want to say hi?</p>
        <div className="contact__details">
          <CopyDetail label="Email" value={address} href={`mailto:${address}`} icon={<MailIcon />} />
          <CopyDetail label="Phone / WhatsApp" value={number} href={`tel:${dial}`} icon={<PhoneIcon />} />
        </div>
        <h3 className="contact__connect">Connect with me</h3>
        <div className="socials">
          {github && <a aria-label="GitHub" title="GitHub" href={github} target="_blank" rel="noopener noreferrer"><GithubIcon /></a>}
          {linkedin && <a aria-label="LinkedIn" title="LinkedIn" href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon /></a>}
          <a aria-label="Instagram" title="Instagram" href="https://www.instagram.com/abdizalan_mohamed" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.25" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a aria-label="X" title="X" href="https://x.com/apdisalaam61" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M2 2h6.4l5.1 6.9L19.4 2H22l-7.3 8.5L22.9 22h-6.4l-5.6-7.6L4.4 22H1.8l7.9-9.2L2 2Zm3.6 1.8 11.8 16.4h2L7.5 3.8Z" />
            </svg>
          </a>
          <a aria-label="WhatsApp" title="WhatsApp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.55 16.46L1 23l5.7-1.46A11 11 0 1 0 12 1Zm0 1.9a9.1 9.1 0 1 1-4.7 16.89l-.33-.2-3.3.85.86-3.22-.23-.37A9.1 9.1 0 0 1 12 2.9Z" />
              <path d="M8.1 6.7c-.5 0-1.7 1.1-1.7 2.8 0 2.5 4.2 7.8 8.3 7.8 1.5 0 2.8-1 2.8-2.4 0-.4-2.6-1.7-3-1.7-.4 0-1 1.4-1.5 1.4-.9 0-3.6-2.4-3.6-3.2 0-.4 1.2-1.2 1.2-1.7l-1.1-2.6c-.2-.4-.6-.4-1.4-.4Z" />
            </svg>
          </a>
        </div>
      </div>
      <form className="contact-form" onSubmit={onSubmit}>
        <h3 className="field--full">Send a message</h3>
        <fieldset className="field--full contact__topics">
          <legend>What’s this about?</legend>
          <div>
            {topics.map((topic, i) => (
              <label key={topic}>
                <input type="radio" name="topic" value={topic} defaultChecked={i === 0} />
                {topic}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field">
          <label htmlFor="cf-name">Name *</label>
          <input id="cf-name" name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email *</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={150} />
        </div>
        <div className="field field--full">
          <label htmlFor="cf-subject">Subject</label>
          <input id="cf-subject" name="subject" placeholder="Optional" maxLength={120} />
        </div>
        <div className="field field--full">
          <label htmlFor="cf-message">Message *</label>
          <textarea id="cf-message" name="message" rows={4} placeholder="Write your message here…" required maxLength={4850} />
        </div>
        <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="field--full contact-form__footer">
          <span>I’ll get back to you as soon as I can.</span>
          <button type="submit" className="btn contact-form__submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : <>Send message <span aria-hidden="true">→</span></>}
          </button>
        </div>
        <p className={`field--full form-status${state === "sent" ? " is-success" : state === "error" ? " is-error" : ""}`} role="status">
          {msg}
          {mailto && <a href={mailto}>Send it from your email app instead</a>}
        </p>
      </form>
    </div>
  );
}
