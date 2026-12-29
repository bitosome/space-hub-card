import { css, CSSResultGroup } from 'lit';
import { glowStyles } from '@bitosome/ha-card-ui';

// Design tokens (:host CSS custom properties) live in the shared, framework-agnostic
// module so every bitosome card reuses the exact same look & feel. They are composed
// ahead of baseStyles in the card's `static styles` array (see space-hub.ts).
export const baseStyles: CSSResultGroup = [glowStyles, css`
  .metrics, .metrics * { box-sizing: border-box; }
  button:focus-visible, [role=button]:focus-visible, ha-control-button:focus-visible { outline:3px solid var(--primary-color); outline-offset:-3px; }
  button, ha-control-button { min-width:44px; min-height:44px; }
  @media (prefers-reduced-motion:reduce) { *, *::before, *::after { animation:none!important;transition:none!important; } }


  ha-card {
    border-radius: var(--family-radius, var(--ha-card-border-radius, 24px));
    background: var(--ha-card-background, var(--card-background-color));
    box-shadow: 0 10px 30px var(--panel-shadow-color);
    padding: var(--tile-padding-large);
    color: var(--primary-text-color);
    transition: filter 0.12s ease, box-shadow 0.12s ease;
    position: relative;
    /* Glows may fill tile gutters but must never spill onto another HA card. */
    overflow: clip;
  }

  /* Everything below is sized for the card's own width, not the screen's. */
  .metrics {
    container: space-hub / inline-size;
    --large-gap: 8px;
    /* Tiles are rounder than a chip and tighter than the card around them. */
    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));
    --switch-icon-size: 20px;
    /* Opaque tile faces, so a glow can only show around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    /* Icons on the amber, green and blue fills: dark in every theme, white is unreadable there. */
    --icon-on-fill: rgba(0, 0, 0, 0.82);
  }

  /* Single stacking context for all tiles so every glow stays strictly below
   * every tile surface (a tile's glow can never paint over an adjacent tile). */
  .root { display: grid; gap: var(--large-gap); isolation: isolate; }

  /* ==============================================
   * TILE SYSTEM
   * ============================================== */

  /* Base tile-wrap container so sibling glow-under can position reliably.
   * NOTE: no isolation here on purpose — tiles (z-index:1) and glows
   * (z-index:0) resolve within the shared .root stacking context so a glow
   * never renders on top of a neighbouring tile. */
  .tile-wrap { position: relative; width: 100%; min-width: 0; min-height: var(--tile-h); display: grid; }
  .tile-wrap.tile-unavailable { --tile-fault-color: var(--family-error); }

  .tile-wrap > ha-control-button,
  .switch-face {
    position: relative;
    z-index: 1;
    width: 100%;
    height: auto;
    min-width: 0;
    box-sizing: border-box;
    border-radius: var(--tile-border-radius);
    overflow: hidden;
    background: var(--tile-face);
    color: var(--primary-text-color);
    transition: background-color 0.16s ease;
    /* Home Assistant's button draws its own tint, padding and radius. */
    --control-button-border-radius: var(--tile-border-radius);
    --control-button-background-opacity: 0;
    --control-button-padding: 0px;
    --control-button-icon-color: var(--primary-text-color);
  }
  .tile-wrap > ha-control-button.on,
  .switch-tile.on > .switch-face { background: var(--tile-face-active); }

  .extra-cards {
    display: flex;
    flex-direction: column;
    gap: var(--large-gap);
    width: 100%;
  }

  .extra-cards .embedded-card,
  .extra-cards .embedded-card > * {
    width: 100%;
  }

  /* Embedded cards are foreground surfaces too. Keep Space Hub's glows below
   * their hosts without clipping focus outlines or altering card internals. */
  .embedded-card {
    position: relative;
    z-index: 1;
  }

  /* Header row grid: room, then AC and thermostat */
  .header-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--large-gap); align-items: stretch; --tile-h: var(--header-h); }
  .header-row.main-plus-one { grid-template-columns: minmax(0, 1fr) var(--climate-w, 88px); }
  .header-row.main-plus-two { grid-template-columns: minmax(0, 1fr) var(--climate-w, 88px) var(--climate-w, 88px); }
  .header-row.weather-row { align-items: start; }
  .header-row.weather-row > * { display: block; height: auto; min-height: 0; }

  @container space-hub (max-width: 480px) {
    .header-row.main-plus-two { --climate-w: 76px; }
  }
  @container space-hub (max-width: 430px) {
    .header-row { --climate-w: 76px; }
    /* A phone has no room for two climate tiles beside the name: they get their own row. */
    .header-row.main-plus-two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .header-row.main-plus-two > .main-wrap { grid-column: 1 / -1; }
    .header-row.main-plus-two > .climate-wrap { min-height: min(var(--tile-h), 60px); }
  }
  @container space-hub (max-width: 300px) {
    .header-row { --climate-w: 68px; }
  }

  .clickable { cursor: pointer; }
`];
