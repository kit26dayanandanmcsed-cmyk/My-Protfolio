import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';

const SHEET_WEBHOOK_URL = import.meta.env.VITE_CONTACT_SHEET_WEBHOOK_URL?.trim() || '';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sentToSheet, setSentToSheet] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const isWebhookConfigured = Boolean(SHEET_WEBHOOK_URL);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');

    if (!isWebhookConfigured) {
      setSentToSheet(false);
      setSubmitted(true);
      return;
    }

    setSending(true);
    try {
      await fetch(SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      setSentToSheet(true);
      setSubmitted(true);
    } catch {
      setError('Unable to reach the Google Sheet webhook. Please try again or connect via LinkedIn.');
    } finally {
      setSending(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `Hi Dayanandan,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setSentToSheet(false);
    setError('');
    setCopied(false);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Have an Idea? Let's Build It."
                description="I'm always interested in exploring new technologies, building innovative projects, and connecting with people who share a passion for technology."
              />

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <Github className="h-4 w-4 text-cyan-300" />
                  GitHub
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <Linkedin className="h-4 w-4 text-sky-300" />
                  LinkedIn
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right column form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {sentToSheet ? 'Message Sent!' : 'Message Draft Ready'}
                </h3>
                <p className="max-w-lg text-sm leading-relaxed text-slate-300">
                  {sentToSheet
                    ? 'Thank you for reaching out! Your name, email, and message have been saved to the Google Sheet.'
                    : 'Your Apps Script webhook URL is not set in .env yet, so this message was not posted to the spreadsheet. You can copy the draft below and send it on LinkedIn.'}
                </p>

                <div className="mt-2 flex flex-wrap gap-3">
                  {!sentToSheet && (
                    <>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="liquid-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied Draft
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy Message Draft
                          </>
                        )}
                      </button>
                      <a
                        href={PROFILE.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                      >
                        <Linkedin className="h-4 w-4 text-sky-300" />
                        Open LinkedIn
                      </a>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="liquid-btn rounded-full px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white"
                  >
                    {sentToSheet ? 'Send Another Message' : 'Write Another'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="liquid-input w-full rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-400/70"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="liquid-input w-full rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-400/70"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project idea, collaboration, or question..."
                    className="liquid-input w-full resize-none rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-400/70"
                  />
                </div>

                {error && (
                  <p className="font-mono text-xs text-rose-400" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="liquid-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        Sending...
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {isWebhookConfigured
                      ? 'Synced with Google Sheets'
                      : 'Google Sheets Webhook Pending'}
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
