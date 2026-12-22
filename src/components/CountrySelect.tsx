'use client';

import { useEffect, useRef, useState } from 'react';
import { COUNTRIES, countryForDial } from '@/lib/countries';
import { rememberCountry, visitorCountry } from '@/lib/visitorCountry';

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  id?: string;
}

export function CountrySelect({ value, onChange, className = '', id }: CountrySelectProps) {
  // Dial codes are shared (US and Canada are both +1), so remember which was picked.
  const [pickedIso, setPickedIso] = useState<string | null>(null);
  const picked = COUNTRIES.find((c) => c.iso === pickedIso);

  // Start on the visitor's own country. This runs before the parent form's
  // effects, so a form restoring saved work still has the last word.
  const detected = useRef(false);
  useEffect(() => {
    if (detected.current) return;
    detected.current = true;
    const country = visitorCountry();
    if (!country) return;
    // Pages are prebuilt, so the country is only known once the browser has loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPickedIso(country.iso);
    onChange(country.dial);
  }, [onChange]);

  const selected = picked?.dial === value ? picked : countryForDial(value);

  return (
    <select
      id={id}
      aria-label="Country code"
      autoComplete="tel-country-code"
      value={selected?.iso ?? 'US'}
      onChange={(e) => {
        const country = COUNTRIES.find((c) => c.iso === e.target.value);
        if (!country) return;
        setPickedIso(country.iso);
        rememberCountry(country.iso);
        onChange(country.dial);
      }}
      className={`field cursor-pointer truncate ${className}`}
    >
      {COUNTRIES.map((c) => (
        <option key={c.iso} value={c.iso}>
          {c.name} ({c.dial})
        </option>
      ))}
    </select>
  );
}
