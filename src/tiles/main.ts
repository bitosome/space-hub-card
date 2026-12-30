/* eslint-disable @typescript-eslint/no-explicit-any */
import { html, nothing, TemplateResult } from 'lit';
import { actionHandler } from '../action-handler-directive';
import { renderIlluminanceReading, renderInteractiveChip } from '../chips';
import { buildTileGlow, STATIC_GLOW } from '../glow';
import { isEntityUnavailable } from '../shared/availability';
import { UNAVAILABLE_TEXT } from '../shared/state-text';

function renderLightChip(host: any, entity: string, isOn: boolean): TemplateResult {
  const missing = isEntityUnavailable(host, entity);
  const label = missing ? 'Lights unavailable' : (isOn ? 'Lights on' : 'Lights off');
  return html`
    <div class=${`chip main-light-chip ${isOn ? 'on' : 'off'}${missing ? ' chip-unavailable' : ''}`} title=${label}>
      <ha-icon .icon=${missing ? 'mdi:lightbulb-alert-outline' : 'mdi:lightbulb'}></ha-icon>
      <span class="family-visually-hidden">${label}</span>
    </div>
  `;
}

/**
 * Room button. `room_header` (set by the card) draws it without a surface: the header of
 * a card that is about this one room. In a list of rooms every room keeps its own tile.
 */
export function renderMainTile(host: any, h: any): TemplateResult {
  const icon = h?.icon || 'mdi:sofa-outline';
  const name = h?.name || '';
  const format = (entity: string, digits: number, unit: string): string => (
    typeof host?._fmt2 === 'function' ? host._fmt2(entity, digits, unit) : `—${unit}`
  );
  const hasDbl = !!(h?.double_tap_action || host?._config?.double_tap_action);
  const hasBulb = !!h?.light_group_entity;
  const ctrl = h?.light_group_entity || h?.tap_entity || h?.entity;
  const isOn = hasBulb && (typeof host?._isOn === 'function' ? host._isOn(ctrl) : false);
  const defaultToggleTarget = ctrl;

  // Glow mode (static|pulse|none). A room header has no surface to glow under unless asked.
  const glowMode = h?.glow_mode || (h?.room_header ? 'none' : 'static');
  const glowActive = hasBulb && isOn && glowMode !== 'none';
  const { style: wrapStyle, overlay: glowOverlay, unavailable } = buildTileGlow(host, h, STATIC_GLOW, glowMode as any, glowActive);
  const flat = !!h?.room_header && glowMode === 'none' && !unavailable;

  const allChips: any[] = Array.isArray(h?.chips) ? (h.chips as any[]) : [];
  const isIlluminance = (c: any): boolean => String(c?.type || '').toLowerCase() === 'illuminance';
  const illumChip = allChips.find(isIlluminance);
  const interactiveChips = allChips
    .filter((c) => !isIlluminance(c))
    .map((c) => renderInteractiveChip(host, c));
  const temperatureMissing = !!h?.temp_sensor && isEntityUnavailable(host, h.temp_sensor);

  /**
   * The readings open the history of their own sensor. They are drawn twice: Home Assistant's
   * button takes every click on its content, so the ones to press lie above it, and hidden
   * copies inside it keep their room in the layout.
   */
  const renderReadings = (live: boolean): TemplateResult[] => {
    const reading = (entity: string | undefined, label: string, content: TemplateResult): TemplateResult => (live && entity
      ? html`<button type="button" class="reading-button" data-entity=${entity} title=${`${label} history`}
          @click=${() => host?._openMoreInfo?.(entity)}>
          <span class="family-visually-hidden">${[name, label.toLowerCase()].filter(Boolean).join(' ')}</span>${content}
        </button>`
      : content);
    const lines: TemplateResult[] = [];
    if (h?.temp_sensor) {
      lines.push(reading(h.temp_sensor, 'Temperature', html`<span class=${`temperature-value${temperatureMissing ? ' missing' : ''}`}>${temperatureMissing ? UNAVAILABLE_TEXT : format(h.temp_sensor, 1, '°')}</span>`));
    }
    if (h?.humidity_sensor || illumChip) {
      lines.push(html`
        <span class="main-secondary">
          ${illumChip ? reading(illumChip.entity || illumChip.tap_entity, 'Illuminance', renderIlluminanceReading(host, illumChip)) : nothing}
          ${h?.humidity_sensor ? reading(h.humidity_sensor, 'Humidity', html`
            <span class="main-reading">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              <span class="humidity-value">${format(h.humidity_sensor, 0, '%')}</span>
            </span>
          `) : nothing}
        </span>
      `);
    }
    return lines;
  };
  const readings = renderReadings(false);

  const onAction = (ev: CustomEvent) => {
    if (typeof host?._onMainAction === 'function') host._onMainAction(ev, h, h?.tap_entity, h?.hold_entity, defaultToggleTarget);
  };

  return html`
    <div class=${`tile-wrap main-wrap${flat ? ' flat-wrap' : ''}${unavailable ? ' tile-unavailable' : ''}`}>
      <!-- glow rendered as a sibling so it can appear under/around the tile -->
      <div class="glow-under" style=${wrapStyle}>${glowOverlay}</div>
      <ha-control-button
        class=${`main-tile${isOn ? ' on' : ''}${flat ? ' flat' : ''}`}
        @hass-action=${onAction}
        .actionHandler=${actionHandler({ hasHold: true, hasDoubleClick: hasDbl })}
        role="button" tabindex="0"
      >
        <div class="main-inner">
          <span class="main-disc"><ha-icon class="main-icon" .icon=${icon}></ha-icon></span>
          <span class="main-text">
            ${name ? html`<span class="main-name">${name}</span>` : nothing}
            ${hasBulb || interactiveChips.length ? html`
              <span class="main-chips" data-role="chips">
                ${hasBulb ? renderLightChip(host, h.light_group_entity, isOn) : nothing}
                ${interactiveChips}
              </span>
            ` : nothing}
          </span>
          <!-- keeps the room for the readings, which lie above this button -->
          ${readings.length ? html`<span class="main-readings">${readings}</span>` : nothing}
        </div>
      </ha-control-button>
      ${readings.length ? html`<div class="main-readings live">${renderReadings(true)}</div>` : nothing}
    </div>
  `;
}
