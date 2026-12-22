'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useSession } from 'next-auth/react';
import { ArrowRight, BarChart2, Check, Copy, Download, ExternalLink, Loader2, MessageCircle, MousePointerClick, QrCode } from 'lucide-react';
import { ResultStage } from '@/components/ads/ResultStage';
import { ChatPreview } from '@/components/home/ChatPreview';
import { CountrySelect } from '@/components/CountrySelect';
import { buildWhatsAppUrl, isValidPhone } from '@/lib/whatsapp';
import { useToolDraft } from '@/lib/useToolDraft';

const QRCodeCanvas = dynamic(() => import('qrcode.react').then((m) => m.QRCodeCanvas), {
  ssr: false,
  loading: () => <div className="h-40 w-40 animate-pulse rounded-lg bg-gray-100" />,
});

const PENDING_KEY = 'pendingWhatsAppLink';
const MAX_MESSAGE = 1000;

interface Result {
  url: string;
  tracked: boolean;
}

const QUICK_MESSAGES = [
  { label: 'Ask the price', text: 'Hello! Can you tell me the price?' },
  { label: 'Place order', text: 'Hello! I would like to place an order.' },
  { label: 'Book a time', text: 'Hello! I would like to book an appointment.' },
];

export function LinkGenerator() {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';

  const [dial, setDial] = useState('+1');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  // The ready-made messages step aside so they never replace what someone wrote.
  const ownMessage = message !== '' && !QUICK_MESSAGES.some(({ text }) => text === message);
  const [track, setTrack] = useState(false);
  const [campaign, setCampaign] = useState('');
  const [name, setName] = useState('');
  const [campaigns, setCampaigns] = useState<{ id: string; name: string }[]>([]);

  const [result, setResult] = useState<Result | null>(null);
  const [run, setRun] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const qrRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useToolDraft({ dial, phone, message }, (draft) => {
    setDial(draft.dial);
    setPhone(draft.phone);
    setMessage(draft.message);
  });

  // Start from work saved before signing in, else a template passed in the URL by
  // another tool. CountrySelect fills in the visitor's own country.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PENDING_KEY);
      if (saved) {
        localStorage.removeItem(PENDING_KEY);
        const data = JSON.parse(saved);
        setDial(data.dial || '+1');
        setPhone(data.phone || '');
        setMessage(data.message || '');
        setTrack(true);
        return;
      }
    } catch {
      // Storage blocked or unreadable: start with an empty form.
    }
    const params = new URLSearchParams(window.location.search);
    const text = params.get('text') ?? params.get('message');
    if (text) setMessage(text.slice(0, MAX_MESSAGE));
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    fetch('/api/campaigns')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data?.campaigns && setCampaigns(data.campaigns))
      .catch(() => undefined); // The picker is optional; the form works without it.
  }, [isLoggedIn]);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(dial, phone)) {
      setError('Enter a valid phone number, without the country code.');
      phoneRef.current?.focus();
      return;
    }
    setError('');
    setCopied(false);

    const url = buildWhatsAppUrl(dial, phone, message);
    if (!isLoggedIn || !track) {
      setResult({ url, tracked: false });
      setRun((n) => n + 1);
      return;
    }

    setBusy(true);
    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUrl: url, type: 'LINK', campaign: campaign || null, name: name || null }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setResult({ url: data.shortUrl, tracked: true });
    } catch {
      setError('The tracked link could not be saved, so this is a normal link without analytics. Try again to track it.');
      setResult({ url, tracked: false });
    } finally {
      setRun((n) => n + 1);
      setBusy(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Copying was blocked by your browser. Select the link and copy it manually.');
    }
  };

  const handleDownloadQr = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'whatsapp-qr.png';
    a.click();
  };

  const savePending = () => {
    try {
      localStorage.setItem(PENDING_KEY, JSON.stringify({ dial, phone, message }));
    } catch {
      // Storage blocked: the visitor re-enters the form after signing in.
    }
  };

  const reset = () => {
    setResult(null);
    setPhone('');
    setMessage('');
    setName('');
    setError('');
    phoneRef.current?.focus();
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="card grid overflow-hidden lg:grid-cols-[1fr_340px]">
      <form onSubmit={handleGenerate} noValidate className="min-w-0 space-y-5 p-5 text-left sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <label htmlFor="lg-country" className="mb-2 block text-sm font-semibold text-gray-800">Country</label>
            <CountrySelect id="lg-country" value={dial} onChange={setDial} />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="lg-phone" className="mb-2 block text-sm font-semibold text-gray-800">WhatsApp number</label>
            <div className="relative">
              <span aria-hidden="true" className="absolute inset-y-0 left-4 flex items-center font-medium text-gray-600">{dial}</span>
              <input
                id="lg-phone"
                ref={phoneRef}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                name="phoneNumber"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                placeholder="555 123 4567"
                aria-invalid={error !== '' && !result}
                aria-describedby={error && !result ? 'lg-error' : undefined}
                className="field"
                style={{ paddingLeft: `${dial.length * 0.6 + 1.5}rem` }}
              />
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-sm">
            <label htmlFor="lg-message" className="font-semibold text-gray-800">
              Pre-filled message <span className="font-normal text-gray-600">(optional)</span>
            </label>
            <span className="tabular-nums text-gray-600">{message.length}/{MAX_MESSAGE}</span>
          </div>
          <textarea
            id="lg-message"
            name="message"
            rows={3}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hello! I'm interested in..."
            className="field resize-none"
          />
          <div role="group" aria-label="Ready-made messages" className={`mt-2 flex flex-wrap gap-1.5 sm:gap-2 ${ownMessage ? 'invisible' : ''}`}>
            {QUICK_MESSAGES.map(({ label, text }) => (
              <button
                key={label}
                type="button"
                aria-pressed={message === text}
                onClick={() => setMessage(text)}
                className="min-h-10 rounded-full border border-gray-300 bg-white px-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-brand hover:bg-brand-soft sm:px-4 aria-pressed:border-brand aria-pressed:bg-brand-mist"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {isLoggedIn && (
          <div className="space-y-4 rounded-xl border border-brand/30 bg-brand-soft p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={track}
                onChange={(e) => setTrack(e.target.checked)}
                className="mt-0.5 h-5 w-5 accent-brand-dark"
              />
              <span>
                <span className="block text-sm font-semibold text-gray-900">Track this link</span>
                <span className="block text-sm text-gray-700">Get a short link with clicks, devices and sources in your dashboard.</span>
              </span>
            </label>
            {track && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  aria-label="Link name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Link name (optional)"
                  className="field"
                />
                <select aria-label="Campaign" value={campaign} onChange={(e) => setCampaign(e.target.value)} className="field">
                  <option value="">No campaign</option>
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {error && !result && (
          <p id="lg-error" role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className="btn-primary w-full py-4 text-lg shadow-[0_12px_24px_-10px_rgba(37,211,102,0.8)] disabled:opacity-70">
          {busy && <Loader2 size={20} className="animate-spin" />}
          {busy ? 'Generating...' : 'Get my free WhatsApp link'}
          {!busy && <ArrowRight size={20} aria-hidden="true" />}
        </button>
        <p className="text-center text-sm text-gray-600">Free and unlimited. No signup needed.</p>
      </form>
      <ChatPreview dial={dial} phone={phone} message={message} />
      </div>

      {result && (
        <ResultStage run={run}>
          <div role="status" className="card overflow-hidden border-brand/40 text-left">
            <div className="flex items-center gap-3 bg-brand-deep px-5 py-4 text-white sm:px-8">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-brand-ink"><Check size={18} strokeWidth={3} /></span>
              <h2 className="text-lg font-bold">Your WhatsApp link is ready</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-[1fr_auto] sm:p-8">
              <div className="min-w-0 space-y-4">
                {error && <p role="alert" className="text-sm font-medium text-red-800">{error}</p>}
                <p className="break-all rounded-xl border border-gray-200 bg-canvas p-4 font-mono text-sm text-gray-900">{result.url}</p>
                <button type="button" onClick={handleCopy} className="btn-primary w-full">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied' : 'Copy link'}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a href={result.url} target="_blank" rel="noopener noreferrer" className="btn-secondary px-3 text-sm">
                    <ExternalLink size={16} /> Test link
                  </a>
                  {/* The other tools pick up the number and message from the saved draft. */}
                  <Link
                    href={result.tracked ? `/whatsapp-qr-code-generator?link=${encodeURIComponent(result.url)}` : '/whatsapp-qr-code-generator'}
                    className="btn-secondary px-3 text-sm"
                  >
                    <QrCode size={16} /> Style QR
                  </Link>
                  <Link href="/whatsapp-button-generator" className="btn-secondary px-3 text-sm">
                    <MousePointerClick size={16} /> Make button
                  </Link>
                  <Link href="/whatsapp-live-chat-widget" className="btn-secondary px-3 text-sm">
                    <MessageCircle size={16} /> Chat widget
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div ref={qrRef} className="rounded-xl border border-gray-200 bg-white p-2 [&>canvas]:!h-40 [&>canvas]:!w-40">
                  <QRCodeCanvas value={result.url} size={1024} marginSize={2} level="M" />
                </div>
                <button type="button" onClick={handleDownloadQr} className="btn-secondary w-full px-3 py-2.5 text-sm">
                  <Download size={16} /> Download QR
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 bg-canvas px-5 py-5 text-center sm:flex-row sm:px-8 sm:text-left">
              <p className="text-sm text-gray-700">
                {result.tracked
                  ? 'Tracking is on. Every click shows up in your dashboard.'
                  : 'Want to see clicks, devices and traffic sources for this link?'}
              </p>
              {isLoggedIn && !result.tracked ? (
                <button
                  type="button"
                  onClick={() => {
                    setTrack(true);
                    setResult(null);
                    setError('');
                  }}
                  className="btn-secondary whitespace-nowrap px-4 py-2.5 text-sm"
                >
                  <BarChart2 size={16} /> Make it trackable
                </button>
              ) : (
                <Link
                  href={result.tracked ? '/dashboard' : '/login?callbackUrl=/whatsapp-link-generator'}
                  onClick={result.tracked ? undefined : savePending}
                  className="btn-secondary whitespace-nowrap px-4 py-2.5 text-sm"
                >
                  <BarChart2 size={16} /> {result.tracked ? 'View analytics' : 'Track it free'}
                </Link>
              )}
            </div>
          </div>

          <button type="button" onClick={reset} className="mx-auto mt-5 block text-sm font-medium text-gray-700 underline hover:text-gray-900">
            Create another link
          </button>
        </ResultStage>
      )}
    </div>
  );
}
