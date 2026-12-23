'use client';

import { FormEvent, useState } from 'react';

export function WorkshopInterest() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    currentLevel: '',
    interests: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setError('');

    try {
      const response = await fetch('/api/workshop-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });

      if (!response.ok) {
        const body = await response.json();
        setError(body.error || 'Unable to submit interest.');
        setStatus('error');
        return;
      }

      setFormState({ name: '', email: '', currentLevel: '', interests: '', message: '' });
      setStatus('success');
    } catch {
      setStatus('error');
      setError('Unable to submit interest. Please try again.');
    }
  }

  return (
    <article className="max-w-2xl rounded-3xl border border-brand-copper/25 bg-white/75 p-5 sm:p-7 shadow-sm shadow-ink-900/5 dark:border-ink-800 dark:bg-ink-900/40">
      <h2 className="text-2xl font-semibold tracking-tight text-brand-navy dark:text-white">Register interest</h2>
      <p className="mt-4 text-base leading-7 text-ink-700 dark:text-ink-300">
        Use your own contact details so I can follow up about the workshop. Please leave out children’s names, school details and other personal information.
      </p>

      <form method="post" onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="workshop-name" className="block text-sm font-semibold text-ink-700 dark:text-ink-200">Parent or guardian name</label>
          <input
            id="workshop-name"
            name="name"
            autoComplete="name"
            value={formState.name}
            onChange={(event) => setFormState({ ...formState, name: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            placeholder="Your name"
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="workshop-email" className="block text-sm font-semibold text-ink-700 dark:text-ink-200">Parent or guardian email</label>
          <input
            id="workshop-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formState.email}
            onChange={(event) => setFormState({ ...formState, email: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            placeholder="Your email"
            maxLength={254}
            required
          />
        </div>

        <div>
          <label htmlFor="workshop-experience" className="block text-sm font-semibold text-ink-700 dark:text-ink-200">Experience with coding (optional)</label>
          <input
            id="workshop-experience"
            name="currentLevel"
            value={formState.currentLevel}
            onChange={(event) => setFormState({ ...formState, currentLevel: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            placeholder="Beginner, curious, building already..."
            maxLength={160}
          />
        </div>

        <div>
          <label htmlFor="workshop-interests" className="block text-sm font-semibold text-ink-700 dark:text-ink-200">What would you like to build?</label>
          <textarea
            id="workshop-interests"
            name="interests"
            value={formState.interests}
            onChange={(event) => setFormState({ ...formState, interests: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            placeholder="For example, a chess clock or a quiz game"
            rows={4}
            maxLength={2000}
            required
          />
        </div>

        <div>
          <label htmlFor="workshop-message" className="block text-sm font-semibold text-ink-700 dark:text-ink-200">Questions (optional)</label>
          <textarea
            id="workshop-message"
            name="message"
            value={formState.message}
            onChange={(event) => setFormState({ ...formState, message: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            placeholder="What would you like to know about the workshop?"
            rows={4}
            maxLength={2000}
          />
        </div>

        <div aria-live="polite">
          {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
          {status === 'success' ? <p className="text-sm font-medium text-brand-blue">Thank you. Your interest is recorded. This does not reserve a seat.</p> : null}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-navy/20 transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Submit interest'}
        </button>
      </form>
    </article>
  );
}
