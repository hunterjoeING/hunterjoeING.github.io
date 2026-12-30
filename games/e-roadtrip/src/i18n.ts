// Thin runtime bridge to shared/i18n.js for Phaser Canvas text objects.
// Safe no-op in Node unit tests and when language is German (default).
export function tr(text: string): string {
  if (!text || typeof window === 'undefined') return text;
  const api = (window as unknown as { ArcadeI18n?: { tr?: (s: string) => string } }).ArcadeI18n;
  return api?.tr ? api.tr(text) : text;
}
