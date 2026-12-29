import { css, CSSResultGroup } from 'lit';

/** Layout shared by the thermostat and AC tiles; colours of each are below and in ac-tile. */
export const thermostatTileStyles: CSSResultGroup = css`
  /* Beside the room: icon and state on one line, the value under them. */
  .climate-inner {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template: "disc state" auto "value value" auto / auto auto;
    align-content: center;
    justify-content: center;
    align-items: center;
    justify-items: center;
    gap: 2px 4px;
    padding: 4px;
    box-sizing: border-box;
  }
  .climate-disc { grid-area: disc; display: grid; place-items: center; }
  .climate-disc ha-icon { display: flex; width: 18px; height: 18px; --mdc-icon-size: 18px; }
  .climate-state {
    grid-area: state;
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .climate-value {
    grid-area: value;
    font-size: 18px;
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .climate-name { display: none; }
  /* No value to show: the word takes its line. */
  .climate-inner.unavailable:not(.ac-inner) { grid-template: "disc" auto "state" auto / auto; }

  .thermostat-icon { color: var(--thermostat-idle-color); }
  .thermostat-icon.heating { color: var(--thermostat-heating-color); }
  .thermostat-icon.off { color: var(--secondary-text-color); }
  .thermostat-icon.unavailable { color: var(--family-error); }

  /* On their own row on a phone: the same shape as the device tiles below. */
  @container space-hub (max-width: 430px) {
    .main-plus-two .climate-inner {
      grid-template: "disc value" auto "disc state" auto / 36px minmax(0, 1fr);
      justify-content: stretch;
      justify-items: start;
      gap: 0 10px;
      padding: 4px 10px;
    }
    .main-plus-two .climate-inner.unavailable:not(.ac-inner) { grid-template: "disc state" auto / 36px minmax(0, 1fr); }
    .main-plus-two .climate-disc { width: 36px; height: 36px; border-radius: 50%; background: var(--disc-rest); }
    .main-plus-two .climate-disc ha-icon { width: 20px; height: 20px; --mdc-icon-size: 20px; }
    .main-plus-two .climate-value { font-size: 14px; line-height: 18px; }
    .main-plus-two .climate-inner.heating .climate-disc { background: var(--thermostat-heating-color); }
    .main-plus-two .climate-inner.heating .thermostat-icon { color: var(--icon-on-fill); }
  }
`;
