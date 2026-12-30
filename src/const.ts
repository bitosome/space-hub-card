export const CARD_VERSION = '2.5.0';

export function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
