import { css, CSSResultGroup } from 'lit';

export const switchTileStyles: CSSResultGroup = css`
  .switch-row-wrap { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row { display:grid; grid-template-columns: repeat(var(--cols,3), minmax(0, 1fr)); gap: var(--large-gap); }
  .switch-row-cards { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row-cards .embedded-card { width:100%; }
  .switch-row-cards .embedded-card > * { width:100%; }
  /* On the face, never on .tile-wrap: a container is a stacking context in Safari, and a
   * wrapper with its own would lift its glow above the neighbouring tile. */
  .switch-tile-btn, .switch-face { container: space-hub-tile / inline-size; }
  .switch-face { display: grid; }
  .switch-tile.pending > .switch-face,
  .switch-tile-btn.pending { filter: saturate(0.94); }

  .tile-inner {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }

  .switch-icon {
    --disc: min(max(36px, calc(var(--switch-icon-size) * 1.5)), calc(var(--tile-h) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .switch-icon ha-icon {
    --glyph: min(var(--switch-icon-size), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  .switch-icon.on { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .switch-icon.smart.on { background: var(--switch-smart-on-color); }
  .switch-icon.lock.on { background: var(--switch-lock-unlocked-color); color: var(--status-icon-on-color); }
  .switch-icon.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }

  .switch-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .switch-name {
    font-size: 14px;
    line-height: 1.25;
    font-weight: 600;
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .switch-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .switch-state ha-icon { flex: none; display: flex; width: 14px; height: 14px; --mdc-icon-size: 14px; color: var(--family-error); }

  .switch-info {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .switch-info span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Shared pendingIndicator() in place of the icon while the device is moving. */
  .switch-pending-spinner { display: flex; color: inherit; }
  .switch-pending-spinner .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  /* Half a phone: readings go under the state. */
  @container space-hub-tile (max-width: 210px) {
    .tile-inner { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .switch-icon { grid-row: 1 / span 2; }
    .switch-text:last-child { grid-row: 1 / span 2; }
    /* The icon is taller than both lines: keep them together instead of spreading them. */
    .switch-text:not(:last-child) { align-self: end; }
    .switch-info { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .switch-info span:first-child { font-size: 12px; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container space-hub-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .tile-inner { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .switch-icon { --disc: 28px; }
    .switch-name { font-size: 12px; }
    .switch-text { align-items: center; text-align: center; }
    .switch-info { justify-content: center; text-align: center; }
  }
  @container space-hub-tile (max-width: 104px) {
    .tile-inner { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .switch-icon { --disc: 24px; }
    .switch-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
  }
`;
