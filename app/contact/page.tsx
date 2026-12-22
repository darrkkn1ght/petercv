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
      <header className="border-b border-[var(--border)] pb-12 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
            Contact · Start a Conversation
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" />
            <span>{siteConfig.availability}</span>
          </div>
        </div>

        <h1 className="font-display text-5xl leading-[0.95] text-[var(--ink)] sm:text-6xl md:text-7xl">
          Let&apos;s build something{' '}
          <span className="text-[var(--ink-muted)]">worth shipping</span>
          <span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          Whether you need a full-stack product built from scratch, an architectural
          upgrade, or a dependable engineer on your team — share what you&apos;re working on.
        </p>
      </header>

      <div className="mt-16 grid gap-16 lg:grid-cols-12 items-start">
        {/* Left Column: Clean Editorial Contact Channels (No cramped cards or glowing pills) */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
              {/* Direct Email Row */}
              <div className="pb-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 block text-lg sm:text-xl font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
                <div className="mt-3">
                  <CopyEmailButton
                    label="Copy address"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
                  />
                </div>
              </div>

              {/* WhatsApp Direct Row */}
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    WhatsApp · Fastest Reply
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {siteConfig.whatsappDisplay}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-[var(--border-strong)] text-sm text-[var(--ink)] transition-all group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                  ↗
                </span>
              </a>

              {/* Phone Row */}
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Direct Call
                  </p>
                  <p className="mt-1.5 text-base font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {siteConfig.phone}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-subtle)] group-hover:text-[var(--ink)] transition-colors">
                  Call ↗
                </span>
              </a>

              {/* Location Row */}
              <div className="py-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Base &amp; Availability
                </p>
                <p className="mt-1.5 text-base text-[var(--ink)]">
                  {siteConfig.remoteStatus}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Clean Hairline Social Index */}
          <Reveal delay={0.05}>
            <div className="mt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-4">
                Elsewhere
              </p>
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {[
                  { label: 'GitHub', handle: '@darrkkn1ght', href: siteConfig.socials.github },
                  { label: 'LinkedIn', handle: 'Adewale Peter', href: siteConfig.socials.linkedin },
                  { label: 'X / Twitter', handle: '@MilesPetes', href: siteConfig.socials.twitter },
                  { label: 'Instagram', handle: '@dark.knighthq', href: siteConfig.socials.instagram },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3.5 text-sm transition-colors"
                  >
                    <span className="font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {social.label}
                    </span>
                    <span className="text-xs text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
                      {social.handle} ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Clean Editorial Project Brief Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.06}>
            <div className="border border-[var(--border-strong)] bg-[var(--surface)]/45 p-6 sm:p-10">
              {status === 'success' ? (
                <div className="py-14 text-center space-y-5">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)] font-bold text-xl">
                    ✓
                  </div>
                  <h2 className="font-display text-4xl text-[var(--ink)]">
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
                    className="border border-[var(--border-strong)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Scope selector */}
                  <div className="space-y-3">
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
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
                            className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--accent)] text-white'
                                : 'border border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-2"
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
                        className="w-full border-b border-[var(--border-strong)] bg-transparent py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-2"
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
                        className="w-full border-b border-[var(--border-strong)] bg-transparent py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-2"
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
                        className="w-full border-b border-[var(--border-strong)] bg-transparent py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-2"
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
                        className="w-full border-b border-[var(--border-strong)] bg-transparent py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-subtle)] mb-2"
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
                      className="w-full resize-none border border-[var(--border-strong)] bg-transparent p-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-400">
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
                    className="w-full bg-[var(--ink)] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white disabled:opacity-50 cursor-pointer"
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
