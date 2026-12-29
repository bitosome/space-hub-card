import { css, CSSResultGroup } from 'lit';

export const acTileStyles: CSSResultGroup = css`
  .ac-inner { --ac-color: var(--secondary-text-color); }
  .ac-inner.ac-mode-cool { --ac-color: var(--ac-fan-color-cool); }
  .ac-inner.ac-mode-heat { --ac-color: var(--ac-fan-color-heat); }
  .ac-inner.ac-mode-dry { --ac-color: var(--ac-fan-color-dry); }
  .ac-inner.ac-mode-fan { --ac-color: var(--ac-fan-color-fan); }
  .ac-inner.ac-mode-auto { --ac-color: var(--ac-fan-color-auto); }
  .ac-inner.ac-mode-default { --ac-color: var(--primary-text-color); }
  .ac-inner.unavailable { --ac-color: var(--family-error); }

  /* Beside the room: the mode in words, the fan under it. */
  .ac-inner { grid-template: "state" auto "disc" auto / auto; }
  .ac-inner .climate-disc ha-icon { width: 24px; height: 24px; --mdc-icon-size: 24px; }
  .ac-mode-icon { display: flex; width: 16px; height: 16px; --mdc-icon-size: 16px; color: var(--ac-color); }
  .ac-fan { color: var(--ac-color); }
  /* "Unavailable" needs the full width, so the alert icon stands where the fan was. */
  .ac-inner.unavailable .climate-disc { display: none; }
  .ac-inner.unavailable .climate-state { flex-direction: column; }

  @container space-hub (max-width: 430px) {
    .main-plus-two .ac-inner { grid-template: "disc name" auto "disc state" auto / 36px minmax(0, 1fr); }
    .main-plus-two .ac-inner .climate-disc { display: grid; }
    .main-plus-two .ac-inner .climate-disc ha-icon { width: 20px; height: 20px; --mdc-icon-size: 20px; }
    .main-plus-two .ac-inner .climate-state { flex-direction: row; }
    .main-plus-two .climate-name { grid-area: name; display: block; font-size: 14px; line-height: 18px; font-weight: 600; }
    .main-plus-two .ac-tile.on .climate-disc { background: var(--ac-color); }
    .main-plus-two .ac-tile.on .ac-fan { color: var(--icon-on-fill); }
  }
  @container space-hub (max-width: 300px) {
    .main-plus-two .climate-inner { gap: 0 8px; padding: 4px 8px; }
    .main-plus-two .ac-inner.unavailable .ac-mode-icon { display: none; }
  }
`;
