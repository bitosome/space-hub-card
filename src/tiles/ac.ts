/* eslint-disable @typescript-eslint/no-explicit-any */
import { html, TemplateResult } from 'lit';
import { actionHandler } from '../action-handler-directive';
import { acPulseColors, buildTileGlow, GlowMode } from '../glow';
import { isEntityUnavailable } from '../shared/availability';
import { normalizeAcMode } from '../shared/state';
import { UNAVAILABLE_TEXT } from '../shared/state-text';

const MODE_TEXT = { off: 'Off', cool: 'Cool', heat: 'Heat', dry: 'Dry', fan: 'Fan', auto: 'Auto', default: 'On' };

export function renderACTile(host: any, config: { entity?: string; glow_mode?: GlowMode }): TemplateResult {
  const entityId = config?.entity || '';
  const mode = (host?.hass?.states?.[entityId]?.state || '').toLowerCase();
  const climateUnavailable = isEntityUnavailable(host, entityId);
  const active = !climateUnavailable && !!mode && mode !== 'off';
  const chipDef = typeof host?._acChip === 'function'
    ? host._acChip(mode)
    : { icon: 'mdi:air-conditioner' };
  const icon = climateUnavailable ? 'mdi:alert-circle-outline' : (chipDef?.icon || 'mdi:air-conditioner');
  const modeKey = normalizeAcMode(mode);
  const modeText = climateUnavailable ? UNAVAILABLE_TEXT : (mode === 'heat_cool' ? 'Heat/Cool' : MODE_TEXT[modeKey]);
  const { style: wrapStyle, overlay: glowOverlay, unavailable } = buildTileGlow(
    host, config, acPulseColors(mode), (config?.glow_mode ?? 'static') as any, active,
  );
  const onAction = (ev: CustomEvent) => {
    if (typeof host?._onACAction === 'function') host._onACAction(ev, config);
  };
  const stateClass = climateUnavailable ? 'unavailable' : `ac-mode-${modeKey}`;
  return html`
    <div class=${`tile-wrap climate-wrap${unavailable ? ' tile-unavailable' : ''}`}>
      <div class="glow-under" style=${wrapStyle}>${glowOverlay}</div>
      <ha-control-button
        class=${`climate-tile ac-tile${active ? ' on' : ''}${climateUnavailable ? ' ac-unavailable' : ''}`}
        @hass-action=${onAction}
        .actionHandler=${actionHandler({ hasHold: true, hasDoubleClick: false })}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ac-inner ${stateClass}`}>
          <span class="climate-disc">
            <ha-icon class=${`ac-fan${active ? ' spinning' : ''}`} icon="mdi:fan"></ha-icon>
          </span>
          <span class="climate-name">AC</span>
          <span class="climate-state">
            <ha-icon class="ac-mode-icon" .icon=${icon}></ha-icon>
            <span class="ac-mode-text">${modeText}</span>
          </span>
        </div>
      </ha-control-button>
    </div>
  `;
}
