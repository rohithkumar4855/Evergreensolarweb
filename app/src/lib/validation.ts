const GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

export function isValidGmailAddress(value: string): boolean {
  return GMAIL_REGEX.test(value.trim());
}

export function normalizeIndianMobile(value: string): string | null {
  const compact = value.replace(/[\s-]/g, '').trim();
  let phone = compact;

  if (phone.startsWith('+91')) {
    phone = phone.slice(3);
  }

  if (!/^\d{10}$/.test(phone)) {
    return null;
  }

  if (!/^[6-9]/.test(phone)) {
    return null;
  }

  return phone;
}

export function isValidIndianMobile(value: string): boolean {
  return normalizeIndianMobile(value) !== null;
}
