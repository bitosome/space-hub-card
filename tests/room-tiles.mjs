import assert from 'node:assert/strict';
import { Window } from 'happy-dom';

const win = new Window({ url: 'http://localhost' });
for (const key of ['window', 'document', 'Document', 'HTMLElement', 'customElements', 'CSSStyleSheet', 'navigator', 'CustomEvent', 'Event', 'requestAnimationFrame', 'cancelAnimationFrame', 'ResizeObserver', 'DocumentFragment', 'Node', 'getComputedStyle', 'MutationObserver']) {
  if (win[key] !== undefined) Object.defineProperty(globalThis, key, { value: win[key], configurable: true });
}
await import('../dist/space-hub-card.js');

const text = (node) => (node ? node.textContent.replace(/\s+/g, ' ').trim() : null);
const base = {
  'light.room': { state: 'on', attributes: {} },
  'sensor.temp': { state: '21.4', attributes: {} },
  'sensor.hum': { state: '46', attributes: {} },
  'sensor.power': { state: '86', attributes: {} },
  'climate.floor': { state: 'heat', attributes: { hvac_action: 'heating', temperature: 22 } },
  'climate.ac': { state: 'cool', attributes: {} },
  'switch.lamp': { state: 'off', attributes: {} },
  'cover.gate': { state: 'open', attributes: {} },
  'lock.door': { state: 'locked', attributes: {} },
  'button.go': { state: '2026-09-05T15:00:00Z', attributes: {} },
};
const main = (extra = {}) => ({ main: { main_name: 'Room', light_group_entity: 'light.room', temp_sensor: 'sensor.temp', humidity_sensor: 'sensor.hum', ...extra } });
const lamp = { switch_rows: [{ row: [{ entity: 'switch.lamp', name: 'Lamp', icon: 'mdi:lamp' }] }] };

async function render(config, states = {}, hass = {}) {
  document.body.innerHTML = '';
  const card = document.createElement('space-hub-card');
  document.body.append(card);
  card.setConfig({ type: 'custom:space-hub-card', ...config });
  card.hass = { states: { ...base, ...states }, localize: (key) => key, ...hass };
  await card.updateComplete;
  return { card, root: card.shadowRoot, sizes: card.shadowRoot.querySelector('.metrics').getAttribute('style') };
}

async function checkVariant(controlButton) {
  if (controlButton) customElements.define('ha-control-button', class extends HTMLElement {});

  // One room with devices: a header without its own surface, taller than the devices.
  let view = await render({ headers: [main()], ...lamp });
  assert.ok(view.root.querySelector('.main-tile.flat'), 'room card header has no surface');
  assert.match(view.sizes, /--tile-h:60px; --header-h:68px/);
  assert.equal(view.root.querySelector('.main-wrap .glow-under').getAttribute('style'), '', 'no glow around a header without a surface');

  // Readings are buttons beside the tile's own button, and never trigger its action.
  view = await render({ headers: [main({ tap_action: { action: 'navigate', navigation_path: '/x' }, chips: [{ type: 'illuminance', entity: 'sensor.power' }] })], ...lamp });
  const opened = [];
  const acted = [];
  view.card.addEventListener('hass-more-info', (ev) => opened.push(ev.detail.entityId));
  view.card.addEventListener('hass-action', (ev) => acted.push(ev.detail));
  const buttons = [...view.root.querySelectorAll('.main-readings.live button')];
  assert.deepEqual(buttons.map((node) => node.dataset.entity), ['sensor.temp', 'sensor.power', 'sensor.hum']);
  assert.deepEqual(buttons.map(text), ['Room temperature21.4°', 'Room illuminance 86 lx', 'Room humidity 46%']);
  assert.ok(buttons.every((node) => !node.closest('ha-control-button')), 'Home Assistant swallows clicks inside its button');
  buttons.forEach((node) => node.click());
  assert.deepEqual(opened, ['sensor.temp', 'sensor.power', 'sensor.hum']);
  assert.deepEqual(acted, [], 'the room action does not run');
  assert.equal(view.root.querySelectorAll('ha-control-button button').length, 0);
  view = await render({ headers: [{ main: { main_name: 'Bare' } }], ...lamp });
  assert.equal(view.root.querySelector('.main-readings'), null);

  // A glow the owner asked for brings the surface back.
  view = await render({ headers: [main({ glow_mode: 'static' })], ...lamp });
  assert.equal(view.root.querySelector('.main-tile.flat'), null);
  assert.match(view.root.querySelector('.main-wrap .glow-under').getAttribute('style'), /255,193,7/);

  // A list of rooms: every room is a tile and glows by default.
  view = await render({ headers: [main(), main({ glow_mode: 'none' })] });
  assert.equal(view.root.querySelectorAll('.main-tile.flat').length, 0, 'rooms in a list keep their surface');
  assert.match(view.sizes, /--tile-h:60px; --header-h:60px/);
  const glows = [...view.root.querySelectorAll('.main-wrap .glow-under')].map((node) => node.getAttribute('style'));
  assert.match(glows[0], /255,193,7/);
  assert.equal(glows[1], '', 'glow_mode none is respected');

  // Configured sizes still win.
  view = await render({ headers: [main()], ...lamp, tile_height: 80, main_icon_size: 40 });
  assert.match(view.sizes, /--tile-h:80px; --header-h:80px/);
  assert.match(view.sizes, /--main-icon-size:40px/);

  // Climate tiles say their state in words.
  const climate = { headers: [{ ...main(), ac: { entity: 'climate.ac' }, thermostat: { entity: 'climate.floor' } }], ...lamp };
  view = await render(climate);
  assert.ok(view.root.querySelector('.header-row.main-plus-two'));
  assert.equal(text(view.root.querySelector('.thermostat-tile .climate-state')), 'Heating');
  assert.equal(text(view.root.querySelector('.thermostat-target')), '22.0°');
  assert.equal(text(view.root.querySelector('.ac-mode-text')), 'Cool');
  assert.ok(view.root.querySelector('.ac-fan.spinning'));
  view = await render(climate, {
    'climate.floor': { state: 'off', attributes: { temperature: 22 } },
    'climate.ac': { state: 'off', attributes: {} },
  });
  assert.equal(text(view.root.querySelector('.thermostat-tile .climate-state')), 'Off');
  assert.equal(text(view.root.querySelector('.ac-mode-text')), 'Off');
  assert.equal(view.root.querySelector('.ac-fan.spinning'), null);
  view = await render(climate, {
    'climate.floor': { state: 'unavailable', attributes: {} },
    'climate.ac': { state: 'unavailable', attributes: {} },
    'sensor.temp': { state: 'unavailable', attributes: {} },
    'light.room': { state: 'unavailable', attributes: {} },
  });
  assert.equal(text(view.root.querySelector('.thermostat-tile .climate-state')), 'Unavailable');
  assert.equal(view.root.querySelector('.thermostat-target'), null, 'no target for an unavailable thermostat');
  assert.equal(text(view.root.querySelector('.ac-mode-text')), 'Unavailable');
  assert.equal(text(view.root.querySelector('.temperature-value')), 'Unavailable');
  assert.equal(text(view.root.querySelector('.main-light-chip')), 'Lights unavailable', 'missing lights are not shown as off');
  assert.equal(view.root.querySelector('.main-tile.flat'), null, 'a faulty room shows its surface and red glow');

  // Device tiles: state in words, readings apart, the owner's own wording instead of a repeat.
  const device = async (tile, states, hass) => {
    const { card, root } = await render({ switch_rows: [{ row: [{ name: 'Tile', ...tile }] }] }, states, hass);
    if (tile.info_templates) {
      card._resolveSwitchTemplates = () => tile.info_templates.map((value) => ({ value }));
      card.requestUpdate();
      await card.updateComplete;
    }
    return { root, state: text(root.querySelector('.family-device-state')), info: [...root.querySelectorAll('.family-device-readings span')].map(text) };
  };
  for (const [state, pressed] of [['on', 'true'], ['off', 'false']]) {
    const lamp = await device({ entity: 'switch.lamp' }, { 'switch.lamp': { state, attributes: {} } });
    assert.equal(lamp.state, null, `no word for a plain ${state}`);
    assert.equal(lamp.root.querySelector('.switch-row [role="button"]').getAttribute('aria-pressed'), pressed);
  }
  assert.equal((await device({ entity: 'switch.lamp' }, { 'switch.lamp': { state: 'unavailable', attributes: {} } })).state, 'Unavailable');
  assert.equal((await device({ entity: 'binary_sensor.window' }, { 'binary_sensor.window': { state: 'on', attributes: { device_class: 'window' } } }, { formatEntityState: () => 'Open' })).state, 'Open', 'an open window is not a plain on');
  assert.equal((await device({ entity: 'lock.door', type: 'lock' })).state, 'Locked');
  assert.equal((await device({ entity: 'lock.door', type: 'lock' }, {}, { formatEntityState: () => 'Lukus' })).state, 'Lukus', 'uses the HA translation');
  assert.equal((await device({ entity: 'button.go' })).state, null, 'a button has no state to name');
  const plug = await device({ entity: 'switch.lamp', type: 'smart_plug', info_templates: ['86 W', '0.4 A'] });
  assert.deepEqual([plug.state, ...plug.info], [null, '86 W', '0.4 A']);
  const gate = await device({ entity: 'cover.gate', type: 'sliding_gate', info_templates: ['Not closed'] });
  assert.deepEqual([gate.state, ...gate.info], ['Not closed']);
  const lost = await device({ entity: 'cover.gate', type: 'sliding_gate', info_templates: ['Closed'] }, { 'cover.gate': { state: 'unavailable', attributes: {} } });
  assert.equal(lost.state, 'Unavailable', 'a template cannot hide that the entity is gone');
  assert.ok(lost.root.querySelector('.family-device-disc.unavailable'));
  const dead = await device({ entity: 'lock.door', type: 'lock', tap_action: { action: 'perform-action', perform_action: 'button.press', target: { entity_id: 'button.gone' } } });
  assert.equal(dead.root.querySelector('.switch-row [role="button"]').hasAttribute('aria-pressed'), false);
  assert.equal(dead.state, 'Locked', 'the known state stays when only the control is missing');
  assert.ok(dead.root.querySelector('.family-device-state ha-icon[aria-label="Control unavailable"]'));
}

await checkVariant(false);
await checkVariant(true);

const css = [customElements.get('space-hub-card').styles].flat(Infinity).map((sheet) => sheet.cssText).join('\n');
assert.ok(css.indexOf('.ac-inner { grid-template') > css.indexOf('.climate-inner {'), 'the AC layout comes after the shared climate layout it changes');
const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
assert.match(rules, /\.tile-wrap \{[^}]*position: relative/);
assert.doesNotMatch(rules, /\.family-device-layout\s*\{[^}]*grid-template-columns:\s*minmax/, 'the icon stays left of the name at every width');
assert.doesNotMatch(rules, /\.tile-wrap[\w.:()-]*\s*\{[^}]*(container|isolation|contain)\s*:/, 'tile wrappers never form their own stacking context');
document.body.innerHTML = '';
console.log('PASS: room header and room list, default and configured sizes, climate and device states in words, faults, both renderers');
await win.happyDOM.close();
