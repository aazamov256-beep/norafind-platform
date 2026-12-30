export function isTourExpired(validUntil: string): boolean {
  const today = new Date().toISOString().split('T')[0];
  return validUntil < today;
}

export function daysUntil(validUntil: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(validUntil + 'T00:00:00');
  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function addDaysToToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function formatShortDate(isoOrDate: string): string {
  if (!isoOrDate) return '';
  if (isoOrDate.length === 10) return isoOrDate;
  const d = new Date(isoOrDate);
  return d.toLocaleString('uz-UZ', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isToday(isoString: string): boolean {
  const today = new Date().toISOString().split('T')[0];
  return isoString.startsWith(today);
}

const USD_TO_UZS = 12900;

export function formatPrice(usd: number, currency: 'USD' | 'UZS'): string {
  if (currency === 'USD') {
    return `$${usd.toLocaleString('en-US')}`;
  }
  const uzs = Math.round((usd * USD_TO_UZS) / 10000) * 10000;
  return `${uzs.toLocaleString('ru-RU')} so'm`;
}

