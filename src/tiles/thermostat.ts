/* eslint-disable @typescript-eslint/no-explicit-any */
import { html, nothing, TemplateResult } from 'lit';
import { actionHandler } from '../action-handler-directive';
import { THERMOSTAT_HEAT_PULSE, buildTileGlow, GlowMode } from '../glow';
import { isEntityUnavailable } from '../shared/availability';
import { UNAVAILABLE_TEXT } from '../shared/state-text';

const STATE_TEXT = { heating: 'Heating', idle: 'Idle', off: 'Off', unavailable: UNAVAILABLE_TEXT };

export function renderThermostatTile(host: any, config: { entity?: string; glow_mode?: GlowMode }): TemplateResult {
  const entityId = config?.entity || '';
  const st = host?.hass?.states?.[entityId];
  const climateUnavailable = isEntityUnavailable(host, entityId);
  const fmt = typeof host?._fmtNumber === 'function' ? host._fmtNumber.bind(host) : (v: any) => (v === undefined || v === null ? '—' : String(v));
  const target = st?.attributes?.temperature ?? st?.attributes?.target_temp ?? st?.attributes?.target_temperature;
  const hvacAction = (st?.attributes?.hvac_action || '').toLowerCase();
  const state = (st?.state || '').toLowerCase();
  const isHeating = !climateUnavailable && hvacAction === 'heating';
  const thermostatState = climateUnavailable ? 'unavailable' : (state === 'off' ? 'off' : (isHeating ? 'heating' : 'idle'));
  const { style: wrapStyle, overlay: glowOverlay, unavailable } = buildTileGlow(
    host, config, THERMOSTAT_HEAT_PULSE, (config?.glow_mode ?? 'static') as any, isHeating,
  );
  const onAction = (ev: CustomEvent) => {
    if (typeof host?._onThermostatAction === 'function') host._onThermostatAction(ev, config);
  };
  return html`
    <div class=${`tile-wrap climate-wrap${unavailable ? ' tile-unavailable' : ''}`}>
      <div class="glow-under" style=${wrapStyle}>${glowOverlay}</div>
      <ha-control-button
        class=${`climate-tile thermostat-tile ${thermostatState}${isHeating ? ' on' : ''}`}
        @hass-action=${onAction}
        .actionHandler=${actionHandler({ hasHold: true, hasDoubleClick: false })}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ${thermostatState}`}>
          <span class="climate-disc">
            <ha-icon class=${`thermostat-icon ${thermostatState}`} .icon=${climateUnavailable ? 'mdi:alert-circle-outline' : 'mdi:thermostat'}></ha-icon>
          </span>
          <span class="climate-state">${STATE_TEXT[thermostatState as keyof typeof STATE_TEXT]}</span>
          ${climateUnavailable ? nothing : html`<span class="climate-value thermostat-target">${fmt(target, 1)}°</span>`}
        </div>
      </ha-control-button>
    </div>
  `;
}
