const MIN_PHONE_DIGITS = 6;
const MAX_FULL_NUMBER_DIGITS = 15; // E.164

/** Digits of a national number, without the leading zeros wa.me rejects. */
export function cleanNationalNumber(phone: string): string {
  return phone.replace(/\D/g, '').replace(/^0+/, '');
}

export function isValidPhone(dial: string, phone: string): boolean {
  const national = cleanNationalNumber(phone);
  const total = dial.replace(/\D/g, '').length + national.length;
  return national.length >= MIN_PHONE_DIGITS && total <= MAX_FULL_NUMBER_DIGITS;
}

export function buildWhatsAppUrl(dial: string, phone: string, message = ''): string {
  const url = `https://wa.me/${dial.replace(/\D/g, '')}${cleanNationalNumber(phone)}`;
  const text = message.trim();
  return text ? `${url}?text=${encodeURIComponent(text)}` : url;
}
