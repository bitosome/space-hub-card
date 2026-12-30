import { css, CSSResultGroup } from 'lit';

export const mainTileStyles: CSSResultGroup = css`
  /* The header of a card about one room needs no surface of its own. */
  .tile-wrap > ha-control-button.main-tile.flat { background: transparent; }

  .main-wrap { --readings-inset: 14px; }
  .main-wrap.flat-wrap { --readings-inset: 10px; }
  .main-inner {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 4px var(--readings-inset) 4px 10px;
    box-sizing: border-box;
    text-align: start;
  }
  .main-tile.flat .main-inner { gap: 10px; padding-left: 4px; }

  .main-disc {
    /* Room for the icon inside the tile, whatever size either is set to. */
    --disc: min(max(42px, calc(var(--main-icon-size, 26px) + 16px)), calc(var(--tile-h) - 14px));
    flex: none;
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: calc(var(--disc) * 0.31);
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .main-tile.on .main-disc { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .main-icon {
    --glyph: min(var(--main-icon-size, 26px), calc(var(--disc) - 12px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }

  .main-text { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .main-name {
    font-size: 16px;
    line-height: 20px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .main-readings {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .main-tile .main-readings { visibility: hidden; }
  /* Above the tile face, on the exact place of the hidden copy. The buttons share the whole
   * height of the tile, so each is as easy to hit as its size allows. */
  .main-readings.live {
    position: absolute;
    z-index: 2;
    inset: 0 0 0 auto;
    align-items: stretch;
    pointer-events: none;
  }
  .live > * { flex: 1 1 auto; }
  .live > .reading-button { align-items: flex-end; }
  .live > .reading-button:only-child { align-items: center; }
  .live > .main-secondary { align-items: stretch; justify-content: flex-end; gap: 0; }
  .live > .main-secondary > * { padding-left: 4px; padding-right: 4px; }
  .live > .main-secondary > :first-child { padding-left: 12px; }
  .live > .main-secondary > :last-child { padding-right: var(--readings-inset); }
  .live > .main-secondary:only-child > * { align-items: center; }
  .reading-button {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 0 var(--readings-inset) 0 12px;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: end;
    white-space: nowrap;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
  }
  .reading-button > :last-child { border-radius: 4px; transition: background-color 0.12s ease, box-shadow 0.12s ease; }
  @media (hover: hover) {
    .reading-button:hover > :last-child { --hover: color-mix(in srgb, var(--primary-color) 18%, var(--tile-face)); background: var(--hover); box-shadow: 0 0 0 3px var(--hover); }
  }
  .reading-button:active > :last-child { --hover: color-mix(in srgb, var(--primary-color) 28%, var(--tile-face)); background: var(--hover); box-shadow: 0 0 0 3px var(--hover); }

  .temperature-value { font-size: 22px; line-height: 25px; font-weight: 600; letter-spacing: -0.01em; }
  .temperature-value.missing { font-size: 14px; letter-spacing: 0; color: var(--family-error); }
  .main-secondary,
  .main-reading { display: flex; align-items: center; }
  .main-secondary {
    gap: 8px;
    font-size: calc(var(--chip-text-font-size) + 1px);
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .main-reading { gap: 2px; }
  .main-reading ha-icon {
    display: flex;
    width: var(--chip-icon-size);
    height: var(--chip-icon-size);
    --mdc-icon-size: var(--chip-icon-size);
  }

  .room-header .main-name { font-size: 18px; line-height: 22px; font-weight: 700; }
  .room-header .main-text { gap: 6px; }
  .room-header .temperature-value { font-size: 28px; line-height: 30px; }
  .room-header .temperature-value.missing { font-size: 14px; }

  @container space-hub (max-width: 430px) {
    .main-inner, .main-tile.flat .main-inner { gap: 8px; }
    .main-disc { --disc: min(46px, calc(var(--tile-h) - 14px)); }
    /* Four chips on one line beside a thermostat. */
    .main-chips { --chip-pad: 6px; gap: 3px; }
  }
  @container space-hub (max-width: 330px) {
    .main-wrap.flat-wrap { --readings-inset: 4px; }
    .main-disc { --disc: 42px; }
    .room-header .main-name { font-size: 16px; }
    .room-header .temperature-value { font-size: 22px; }
    .room-header .temperature-value.missing { font-size: 12px; }
  }
  @container space-hub (max-width: 300px) {
    .main-wrap { --readings-inset: 8px; }
    .main-inner { gap: 6px; padding-left: 6px; }
    .main-tile.flat .main-inner { gap: 6px; padding-left: 2px; }
    .main-disc { --disc: 36px; }
    .main-name, .room-header .main-name { font-size: 15px; }
  }
`;
