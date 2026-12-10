import { motion } from 'framer-motion';
import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react';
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
      // Clipboard API unavailable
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
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Contact"
          title="Have an idea? Let's build something meaningful."
          description="Open to internships, full-stack projects, and thoughtful conversations around web engineering."
          align="center"
          mood="mail"
          mascotNote="Drop a quick hello!"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="minimal-card flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {identity.availability}
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Prefer a quick email or connecting on GitHub and LinkedIn? Reach out anytime.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Email Address
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${identity.email}`}
                    className="flex items-center gap-2 truncate text-xs font-semibold text-slate-900 hover:text-indigo-600 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-indigo-600" />
                    <span className="truncate">{identity.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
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

            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="minimal-card-interactive inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-indigo-700"
                  >
                    <Icon className="h-4 w-4 text-indigo-600" />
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
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="minimal-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-700"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
                {errors.name && (
                  <p id="error-name" className="mt-1.5 text-xs text-rose-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-700"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
                {errors.email && (
                  <p id="error-email" className="mt-1.5 text-xs text-rose-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold tracking-wide text-slate-700"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project collaboration or internship inquiry"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />
              {errors.subject && (
                <p id="error-subject" className="mt-1.5 text-xs text-rose-600">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold tracking-wide text-slate-700"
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
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />
              {errors.message && (
                <p id="error-message" className="mt-1.5 text-xs text-rose-600">
                  {errors.message}
                </p>
              )}
            </div>

            {status.state !== 'idle' && status.text && (
              <div
                role="status"
                className={`mt-5 flex flex-col gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${
                  status.state === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : status.state === 'unconfigured'
                      ? 'border-indigo-200 bg-indigo-50 text-indigo-900'
                      : 'border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
                {status.state === 'unconfigured' && (
                  <div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <MagneticButton
                type="submit"
                disabled={status.state === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
