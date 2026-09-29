'use client';

import React, { useState, useRef, useEffect } from 'react';

const COUNTRIES = [
  { code: '+1', iso: 'us', label: '+1 (US)' },
  { code: '+44', iso: 'gb', label: '+44 (UK)' },
  { code: '+91', iso: 'in', label: '+91 (IN)' },
  { code: '+55', iso: 'br', label: '+55 (BR)' },
  { code: '+52', iso: 'mx', label: '+52 (MX)' },
  { code: '+49', iso: 'de', label: '+49 (DE)' },
  { code: '+34', iso: 'es', label: '+34 (ES)' },
  { code: '+39', iso: 'it', label: '+39 (IT)' },
  { code: '+62', iso: 'id', label: '+62 (ID)' },
  { code: '+61', iso: 'au', label: '+61 (AU)' },
  { code: '+27', iso: 'za', label: '+27 (ZA)' },
];

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CountrySelect({ value, onChange, className = '' }: CountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedCountry = COUNTRIES.find((c) => c.code === value) || COUNTRIES[0];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className={`relative w-full ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] focus:outline-none focus:ring-1 py-3 px-4 border bg-white text-gray-900"
      >
        <div className="flex items-center gap-2">
          <img
            src={`https://flagcdn.com/w20/${selectedCountry.iso}.png`}
            alt=""
            className="w-5 h-auto object-contain rounded-sm"
          />
          <span className="font-medium">{selectedCountry.label}</span>
        </div>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul className="absolute z-50 mt-1 w-full max-h-60 overflow-auto bg-white border border-gray-200 rounded-lg shadow-lg text-gray-900 focus:outline-none">
          {COUNTRIES.map((country) => (
            <li
              key={country.code}
              onClick={() => {
                onChange(country.code);
                setIsOpen(false);
              }}
              className={`cursor-pointer select-none py-2 px-4 hover:bg-gray-50 flex items-center gap-2 transition-colors ${
                value === country.code ? 'bg-[#E8F8F0] text-[#128C7E] font-medium' : ''
              }`}
            >
              <img
                src={`https://flagcdn.com/w20/${country.iso}.png`}
                alt=""
                className="w-5 h-auto object-contain rounded-sm"
              />
              <span>{country.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
