import { css, CSSResultGroup } from 'lit';

export const chipStyles: CSSResultGroup = css`
  /* ==============================================
   * CHIP STYLING SYSTEM
   * ============================================== */

  /* Base chip styling - used by all chip types */
  .chip {
    padding: var(--chip-padding);
    border-radius: var(--chip-border-radius);
    display:flex; align-items:center; justify-content:center;
    line-height:0; 
    background: var(--chip-background-color);
    min-width: var(--chip-icon-size);
    min-height: var(--chip-icon-size);
  }

  .chip ha-icon { 
    --mdc-icon-size: var(--chip-icon-size); 
    width: var(--chip-icon-size); 
    height: var(--chip-icon-size); 
    display:flex; 
    align-items:center; 
    justify-content:center; 
    margin:0; 
    padding:0; 
    line-height:0; 
    pointer-events:none; 
    color: var(--secondary-text-color); 
  }

  /* Lock movement: the shared pendingIndicator() at the chip icon size. */
  .chip .family-pending-indicator {
    width: var(--chip-icon-size);
    height: var(--chip-icon-size);
    flex-basis: var(--chip-icon-size);
  }

  .chip-unavailable {
    background: var(--chip-unavailable-background, rgba(0,0,0,0.12)) !important;
    opacity: 0.88;
  }

  .chip-unavailable ha-icon,
  ha-icon.icon-unavailable {
    color: var(--state-unavailable-color, var(--disabled-text-color, var(--secondary-text-color))) !important;
  }

  /* Ensure native HA elements pick up theme border radiuses */
  ha-chip, ha-badge { 
    border-radius: var(--chip-border-radius); 
  }

  /* ==============================================
   * ROOM STATUS CHIPS (under the room name)
   * ============================================== */

  .main-chips {
    display: flex;
    /* The light chip comes first in the markup and last on screen. */
    flex-direction: row-reverse;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 4px;
    --chip-background-color: var(--disc-rest);
    --chip-unavailable-background: var(--disc-rest);
    --status-icon-on-color: var(--icon-on-fill);
  }
  .main-chips .chip {
    box-sizing: border-box;
    width: calc(var(--chip-icon-size) + var(--chip-pad, 10px));
    height: calc(var(--chip-icon-size) + var(--chip-pad, 10px));
    padding: 0;
    border-radius: 50%;
  }
  .main-light-chip { color: var(--secondary-text-color); transition: background-color 0.16s ease, color 0.16s ease; }
  .main-light-chip.on { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .main-light-chip ha-icon { color: inherit; }
`;
