'use client';

import { useState } from 'react';
import { COUNTRIES, countryForDial } from '@/lib/countries';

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
