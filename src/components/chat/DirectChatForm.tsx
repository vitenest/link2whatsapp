'use client';

import { useState, type FormEvent } from 'react';
import { CountrySelect } from '@/components/CountrySelect';
import { WhatsAppIcon } from '@/components/layout/Logo';
import { buildWhatsAppUrl, isValidPhone } from '@/lib/whatsapp';

/** Opens a chat with any number. Nothing typed here is stored or sent to us. */
export function DirectChatForm() {
  const [dial, setDial] = useState('+1');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const open = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(dial, phone)) {
      setError('Enter a valid phone number, without the country code.');
      return;
    }
    setError('');
    window.open(buildWhatsAppUrl(dial, phone, message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={open}
      noValidate
      className="card mx-auto max-w-2xl space-y-5 p-5 sm:p-8"
      toolname="open_whatsapp_chat"
      tooldescription="Open a WhatsApp chat with a phone number that is not saved in contacts."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
        <div className="sm:col-span-2">
          <label htmlFor="dc-country" className="mb-2 block text-sm font-semibold text-gray-800">Country</label>
          <CountrySelect id="dc-country" value={dial} onChange={setDial} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="dc-phone" className="mb-2 block text-sm font-semibold text-gray-800">Number to message</label>
          <input
            id="dc-phone"
            name="phoneNumber"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="555 123 4567"
            aria-invalid={!!error}
            aria-describedby={error ? 'dc-error' : undefined}
            toolparamdescription="Phone number without the country code"
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="dc-message" className="mb-2 block text-sm font-semibold text-gray-800">
          Message <span className="font-normal text-gray-600">(optional)</span>
        </label>
        <textarea
          id="dc-message"
          name="message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi, I'm messaging about..."
          toolparamdescription="Optional text already typed when the chat opens"
          className="field resize-none"
        />
      </div>
      {error && <p id="dc-error" role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <button type="submit" className="btn-primary w-full py-4 text-lg"><WhatsAppIcon className="h-5 w-5" /> Open chat</button>
      <p className="text-center text-sm text-gray-600">You check the chat and press send in WhatsApp. We don&apos;t store the number.</p>
    </form>
  );
}
