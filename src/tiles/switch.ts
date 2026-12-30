/* eslint-disable @typescript-eslint/no-explicit-any */
import { html, nothing, TemplateResult } from 'lit';
import { pendingIndicator } from '@bitosome/ha-card-ui';
import { actionHandler } from '../action-handler-directive';
import { buildTileGlow, LOCK_GLOW, STATIC_GLOW, SMART_PLUG_GLOW } from '../glow';
import { isEntityUnavailable } from '../shared/availability';
import { entityStateText, isPlainOnOff } from '../shared/state-text';

const joinClasses = (...parts: Array<string | false | null | undefined>): string => parts.filter(Boolean).join(' ');

/** Rendered `info_templates` lines, blank ones dropped. */
const infoLines = (values: unknown[]): string[] => values
  .map((value) => (value === undefined || value === null ? '' : String(value).trim()))
  .filter(Boolean)
  .slice(0, 2);

export function renderSwitchRows(host: any, rows?: any[]): TemplateResult | typeof nothing {
  if (!rows || !rows.length) return nothing;
  return html`${rows.map((row, rowIndex) => renderSwitchRow(host, row, rowIndex))}`;
}

function renderSwitchRow(host: any, row: any, rowIndex: number): TemplateResult {
  const r: any = row as any;
  const items = (Array.isArray(row) ? row : (Array.isArray(r?.row) ? r.row : []))
    .filter((item: any) => item?.enabled !== false);
  let extraCards = Array.isArray(r?.cards) ? r.cards : (Array.isArray(r?.extra_cards) ? r.extra_cards : []);
  if (!Array.isArray(extraCards) || !extraCards.length) {
    const single = r?.card || r?.extra_card;
    if (single && typeof single === 'object') extraCards = [single];
  }
  const cols = Math.max(1, items.length || 1);
  const cardsTpl = (Array.isArray(extraCards) && extraCards.length && typeof host?._renderEmbeddedRowCard === 'function')
    ? html`<div class="switch-row-cards">
        ${extraCards.map((cfg: any, cardIndex: number) => host._renderEmbeddedRowCard(cfg, `switch-row-${rowIndex}-card-${cardIndex}`))}
      </div>`
    : nothing;

  if (!items.length && cardsTpl === nothing) return html``;

  return html`
    <div class="switch-row-wrap">
      <div class="switch-row" style=${`--cols:${cols}`}>${items.map((sw: any) => renderSwitchTile(host, sw))}</div>
      ${cardsTpl}
    </div>
  `;
}

export function renderSwitchTile(host: any, sw: any): TemplateResult {
  const tap = typeof sw?.entity === 'string' ? sw.entity : '';
  const baseIcon = sw?.icon || '';
  const name = sw?.name || '';
  const friendlyName = host?.hass?.states?.[tap]?.attributes?.friendly_name || '';
  const displayName = name || friendlyName || tap;
  const type = String(sw?.type || 'switch').toLowerCase();
  const isSmart = type === 'smart_plug';
  const isLock = type === 'lock' || tap.startsWith('lock.');
  const isGate = type === 'gate' || type === 'sliding_gate';
  // Share lock warning colors without changing the gate's action semantics.
  const isSecurity = isLock || isGate;
  const state = String(host?.hass?.states?.[tap]?.state || '').toLowerCase();
  const matchesStates = (states: unknown): boolean => Array.isArray(states)
    && !['', 'unknown', 'unavailable'].includes(state)
    && states.some((value) => typeof value === 'string' && value.toLowerCase() === state);
  const on = Array.isArray(sw?.active_states) ? matchesStates(sw.active_states) : isGate
    ? ['on', 'open', 'opening', 'closing'].includes(state)
    : typeof host?._isSwitchActive === 'function'
    ? host._isSwitchActive(tap, type)
    : (isLock
      ? (host?.hass?.states?.[tap]?.state || '').toLowerCase() === 'unlocked'
      : (typeof host?._isOn === 'function' ? host._isOn(tap) : false));
  const iconSize = sw?.icon_size || sw?.['icon-size'];
  const nameWeight = sw?.font_weight || sw?.['font-weight'];
  const nameSize = sw?.font_size || sw?.['font-size'];
  const activeIcon = sw?.icon_active || sw?.icon_on || sw?.['icon-active'] || sw?.['icon-on'];
  const inactiveIcon = sw?.icon_inactive || sw?.icon_off || sw?.['icon-inactive'] || sw?.['icon-off'];
  const icon = on ? (activeIcon || baseIcon || inactiveIcon) : (inactiveIcon || baseIcon);
  const toPx = (v: any) => {
    if (v === undefined || v === null || v === '') return '';
    const value = String(v).trim();
    if (!value) return '';
    return /^-?\d+(\.\d+)?$/.test(value) ? `${value}px` : value;
  };
  const iconDim = toPx(iconSize);
  const nameDim = toPx(nameSize);
  const discStyle = iconDim ? `--switch-icon-size:${iconDim};` : '';
  const nameStyle = `${nameWeight ? `font-weight:${nameWeight};` : ''}${nameDim ? `font-size:${nameDim};` : ''}`;
  const hasControlBtn = typeof customElements !== 'undefined' && !!customElements.get('ha-control-button');
  const typeClass = isSmart ? 'smart' : (isSecurity ? 'lock' : '');
  const stateClass = on ? 'on' : 'off';
  const iconClass = joinClasses('switch-icon', typeClass, stateClass);
  const nameClass = joinClasses('name', 'switch-name', typeClass, stateClass);
  const resolvedTemplates = typeof host?._resolveSwitchTemplates === 'function'
    ? host._resolveSwitchTemplates(sw)
    : [];
  const lines = infoLines(Array.isArray(resolvedTemplates)
    ? resolvedTemplates.map((entry: any) => (entry && typeof entry === 'object' ? entry.value : entry))
    : []);
  const entityMissing = isEntityUnavailable(host, tap);
  // A template line without digits is the owner's own wording of the state ("Not closed"):
  // it takes the place of the state word instead of standing next to it.
  const ownStateText = entityMissing ? undefined : lines.find((line) => !/\d/.test(line));
  // On and off are already told by the icon and the glow; only other states get a word.
  const plainOnOff = !entityMissing && isPlainOnOff(host, tap);
  const stateText = ownStateText ?? (plainOnOff ? '' : entityStateText(host, tap));
  const pressed = plainOnOff ? String(state === 'on') : nothing;
  const readings = lines.filter((line) => line !== ownStateText);
  const pending = matchesStates(sw?.pending_states)
    || (typeof host?._isSwitchPending === 'function' ? host._isSwitchPending(tap) : false);
  const tileClass = joinClasses('switch-tile', typeClass, stateClass, pending && 'pending');

  const onAction = (ev: CustomEvent) => {
    if (typeof host?._onSwitchAction === 'function') host._onSwitchAction(ev, sw);
  };

  // Glow mode per-switch (static|pulse|none). Default to 'static'.
  const glowMode = sw?.glow_mode || 'static';
  const pulse = isSecurity ? LOCK_GLOW : (isSmart ? SMART_PLUG_GLOW : STATIC_GLOW);
  const { style: glowStyle, overlay: glowOverlay, unavailable } = buildTileGlow(host, sw, pulse, glowMode as any, on && glowMode !== 'none');

  // The entity itself is fine but something its action needs is not: say so next to the state.
  const controlMissing = unavailable && !entityMissing;
  const tileIcon = entityMissing ? 'mdi:alert-circle-outline' : icon;
  const content = html`
    <div class="tile-inner">
      ${tileIcon || pending ? html`
        <span class=${joinClasses(iconClass, entityMissing && 'unavailable')} style=${discStyle || nothing}>
          ${pending
            ? html`<span class=${joinClasses('switch-pending-spinner', typeClass, stateClass)} aria-hidden="true">${pendingIndicator()}</span>`
            : html`<ha-icon .icon=${tileIcon}></ha-icon>`}
        </span>
      ` : nothing}
      <span class="switch-text">
        ${displayName ? html`<span class=${nameClass} style=${nameStyle || nothing}>${displayName}</span>` : nothing}
        ${stateText || controlMissing ? html`
          <span class="switch-state">
            ${controlMissing ? html`<ha-icon icon="mdi:alert-circle-outline" title="Control unavailable"></ha-icon>` : nothing}
            <span>${stateText || 'Control unavailable'}</span>
          </span>
        ` : nothing}
      </span>
      ${readings.length ? html`
        <span class=${joinClasses('switch-info', typeClass, stateClass)}>${readings.map((line) => html`<span>${line}</span>`)}</span>
      ` : nothing}
    </div>
  `;

  if (hasControlBtn) {
    return html`
      <div class=${`tile-wrap${unavailable ? ' tile-unavailable' : ''}`}>
        <div class="glow-under" style=${glowStyle}>${glowOverlay}</div>
        <ha-control-button
          class=${joinClasses('switch-tile-btn', typeClass, stateClass, pending && 'pending')}
          @hass-action=${onAction}
          .actionHandler=${actionHandler({ hasHold: true, hasDoubleClick: !!sw?.double_tap_action })}
          role="button" tabindex="0" aria-pressed=${pressed} aria-busy=${pending ? 'true' : 'false'}
        >${content}</ha-control-button>
      </div>
    `;
  }

  return html`
    <div class=${`tile-wrap ${tileClass}${unavailable ? ' tile-unavailable' : ''}`}
         @hass-action=${onAction}
         .actionHandler=${actionHandler({ hasHold: true, hasDoubleClick: !!sw?.double_tap_action })}
         role="button" tabindex="0" aria-pressed=${pressed} aria-busy=${pending ? 'true' : 'false'}>
      <div class="glow-under" style=${glowStyle}>${glowOverlay}</div>
      <div class="switch-face">${content}</div>
    </div>
  `;
}
