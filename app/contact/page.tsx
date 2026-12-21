'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/site';
import CopyEmailButton from '@/components/CopyEmailButton';
import Reveal from '@/components/Reveal';

const scopeOptions = [
  'Full-Stack Web App',
  'SaaS Product',
  'Marketplace / E-Commerce',
  'Fintech & Payments',
  'Admin Dashboard / API',
  'UI Engineering & Redesign',
  'Contract / Full-Time Role',
];

export default function ContactPage() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Full-Stack Web App']);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const formData = new FormData();
      formData.append('name', formState.name);
      formData.append('email', formState.email);
      formData.append('organization', formState.organization || 'Not specified');
      formData.append(
        'project_scope',
        selectedScopes.length > 0 ? selectedScopes.join(', ') : 'General Inquiry'
      );
      formData.append('timeline', formState.timeline || 'Flexible');
      formData.append('message', formState.message);
      formData.append('_subject', `Portfolio Inquiry from ${formState.name}`);
      formData.append('_captcha', 'false');
      formData.append('_template', 'table');

      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (response.ok) {
        setStatus('success');
        setFormState({
          name: '',
          email: '',
          organization: '',
          timeline: '',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-32">
      {/* Header */}
      <header className="border-b border-[var(--border)] pb-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Contact · Start a Conversation
        </p>
        <h1 className="font-serif-display text-5xl leading-[0.98] text-[var(--ink)] sm:text-6xl md:text-7xl">
          Let&apos;s build something{' '}
          <span className="italic text-[var(--ink-muted)]">worth shipping.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          Whether you need a full-stack product built from scratch, an architectural
          upgrade, or a dependable engineer on your team — share a bit about what you&apos;re
          working on.
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        {/* Left Column: Direct Details */}
        <div className="lg:col-span-5 space-y-8">
          <Reveal>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono-tech text-[11px] text-[var(--ink)]">
                <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
                <span>{siteConfig.availability}</span>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                    Direct Email
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-base font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <div className="mt-2">
                    <CopyEmailButton
                      label="Copy email address"
                      className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    />
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                    WhatsApp (Fastest Reply)
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_24px_rgba(255,77,28,0.3)] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Chat on WhatsApp ({siteConfig.whatsappDisplay})</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                    Phone
                  </div>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                    className="mt-1 block text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                    Location
                  </div>
                  <div className="mt-1 text-sm text-[var(--ink)]">
                    {siteConfig.remoteStatus}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'GitHub', handle: '@darrkkn1ght', href: siteConfig.socials.github },
                  { label: 'LinkedIn', handle: 'Connect ↗', href: siteConfig.socials.linkedin },
                  { label: 'X / Twitter', handle: '@MilesPetes', href: siteConfig.socials.twitter },
                  { label: 'Instagram', handle: '@dark.knighthq', href: siteConfig.socials.instagram },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="text-sm font-medium text-[var(--ink)]">{social.label}</div>
                    <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)] truncate">
                      {social.handle}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Project Inquiry Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.06}>
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]/55 p-6 sm:p-10">
              {status === 'success' ? (
                <div className="py-12 text-center space-y-5">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)] font-bold text-xl">
                    ✓
                  </div>
                  <h2 className="font-serif-display text-4xl text-[var(--ink)]">
                    Inquiry Received.
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
                    Thank you for reaching out. Your message has been sent directly to{' '}
                    <span className="text-[var(--ink)]">{siteConfig.email}</span> — I will
                    respond promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="rounded-full border border-[var(--border-strong)] px-6 py-2.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Scope selector */}
                  <div className="space-y-2.5">
                    <label className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Project Scope (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {scopeOptions.map((scope) => {
                        const active = selectedScopes.includes(scope);
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => toggleScope(scope)}
                            className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                                : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-org"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
                      >
                        Company / Team (Optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState({ ...formState, organization: e.target.value })
                        }
                        placeholder="Acme Studio"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-timeline"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
                      >
                        Target Timeline (Optional)
                      </label>
                      <input
                        id="contact-timeline"
                        type="text"
                        value={formState.timeline}
                        onChange={(e) =>
                          setFormState({ ...formState, timeline: e.target.value })
                        }
                        placeholder="e.g. 4–8 weeks / Immediate"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about the product, goals, and key technical requirements..."
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-400">
                      Something went wrong sending the form. You can try again or email me
                      directly at{' '}
                      <a href={`mailto:${siteConfig.email}`} className="underline">
                        {siteConfig.email}
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry →'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
