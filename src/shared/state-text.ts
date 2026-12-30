/* eslint-disable @typescript-eslint/no-explicit-any */
import { isEntityUnavailable } from './availability';

/** Domains whose state is only "when it was last pressed": there is no state worth a word. */
const STATELESS_DOMAINS = new Set(['button', 'input_button', 'scene', 'event']);
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T/;

export const UNAVAILABLE_TEXT = 'Unavailable';

const humanize = (state: string): string => {
  const text = state.replace(/_/g, ' ').trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
};

/**
 * The state of a tile's entity in words.
 * Home Assistant's own translation is used when the frontend provides it.
 */
export function entityStateText(host: any, entityId?: string): string {
  if (!entityId || !host?.hass) return '';
  if (isEntityUnavailable(host, entityId)) return UNAVAILABLE_TEXT;
  if (STATELESS_DOMAINS.has(entityId.split('.')[0])) return '';
  const stateObj = host.hass.states[entityId];
  const state = String(stateObj?.state ?? '');
  if (DATE_TIME.test(state)) return '';
  if (typeof host.hass.formatEntityState === 'function') {
    const text = host.hass.formatEntityState(stateObj);
    if (text) return String(text);
  }
  return humanize(state);
}

/**
 * An entity that is simply on or off. A binary sensor with a device class is not: its
 * "on" means Open, Detected and so on, which is worth a word.
 */
export function isPlainOnOff(host: any, entityId?: string): boolean {
  const stateObj = entityId ? host?.hass?.states?.[entityId] : undefined;
  if (!stateObj || !['on', 'off'].includes(String(stateObj.state).toLowerCase())) return false;
  return !(entityId!.startsWith('binary_sensor.') && stateObj.attributes?.device_class);
}
