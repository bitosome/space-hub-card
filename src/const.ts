export const CARD_VERSION = '2.4.0';

export function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
