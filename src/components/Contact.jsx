import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import MagneticButton from './MagneticButton';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const { identity } = PORTFOLIO_DATA;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; user can still click mailto link
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi ${identity.name},\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${identity.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        state: 'validation_error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    if (!identity.formEndpoint) {
      setStatus({
        state: 'unconfigured',
        text: 'No form backend endpoint is configured yet (VITE_FORMSPREE_ENDPOINT). Your message was validated—use your email client below to send it directly.',
      });
      return;
    }

    setStatus({ state: 'submitting', text: '' });
    try {
      const response = await fetch(identity.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setForm(initialForm);
      setErrors({});
      setStatus({
        state: 'success',
        text: 'Thank you! Your message has been delivered.',
      });
    } catch {
      setStatus({
        state: 'error',
        text: 'Unable to deliver the message through the form service. Please try again or email directly.',
      });
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: identity.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: identity.socials.linkedin, icon: LinkedInIcon },
  ];

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Contact"
          title="Have an idea? Let's build something meaningful."
          description="Open to product engineering roles, freelance collaborations, and thoughtful conversations around web craft."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {identity.availability}
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Prefer a quick email or connecting on social platforms? Reach out anytime.
              </p>

              {/* Email Copy Card */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Email Address
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${identity.email}`}
                    className="flex items-center gap-2 truncate text-sm font-semibold text-white hover:text-indigo-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-indigo-300" />
                    <span className="truncate">{identity.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel-interactive inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200 hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-indigo-300" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-400/20"
                />
                {errors.name && (
                  <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@studio.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-400/20"
                />
                {errors.email && (
                  <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Product collaboration or role inquiry"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-400/20"
              />
              {errors.subject && (
                <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium tracking-wide text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project, timeline, or how we can work together..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-400/20"
              />
              {errors.message && (
                <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Status Feedback */}
            {status.state !== 'idle' && status.text && (
              <div
                role="status"
                className={`mt-5 flex flex-col gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${
                  status.state === 'success'
                    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                    : status.state === 'unconfigured'
                      ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-100'
                      : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
                {status.state === 'unconfigured' && (
                  <div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#05060b] transition hover:bg-indigo-50"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end">
              <MagneticButton
                type="submit"
                disabled={status.state === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#05060b] shadow-[0_0_28px_-6px_rgba(255,255,255,0.4)] transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
