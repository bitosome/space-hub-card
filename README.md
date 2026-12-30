# Space Hub Card

`space-hub-card` is a custom Home Assistant Lovelace card for dense room dashboards. It combines room tiles, switch rows, optional climate controls, embedded Home Assistant cards, and a full weather station tile in one consistent visual system.

The card is designed for dashboards where the first screen should show useful state immediately: temperatures, humidity, lights, locks, doors, sensors, switch controls, weather station readings, and forecast trends.

## Highlights

- Multiple header rows in one card.
- Main room tile with room name, icon, temperature, humidity, status chips, and light-group control. A card about one room shows it as a plain header; a list of rooms shows every room as its own tile.
- Device tiles show on and off with the icon colour and glow; any other state (Locked, Unavailable) is named in words. AC and thermostat tiles always name their state.
- The layout follows the card's own width: on a phone, AC and thermostat move under the room and three-across tiles use a smaller icon. The icon is always to the left of the name.
- Optional weather tile per header row.
- Optional AC and thermostat companion tiles.
- Switch rows with `switch`, `smart_plug`, and `lock` styles.
- Lock tiles show a spinner throughout HA's `locking`, `unlocking`, or `opening` states, including changes initiated elsewhere. Main-tile lock badges show a spinner on a transparent background. Both use `--lock-spinner-color`, which defaults to the theme's primary text color. Stable lock states keep their usual colors without a movement animation.
- Native Home Assistant action support for tap, hold, and double tap.
- Tap a room's temperature, humidity or illuminance to open that sensor's history; the rest of the tile keeps its own actions.
- Scrolling, dragging, interrupted touch gestures and removed cards cancel pending control actions.
- Switch confirmation dialogs.
- Live readings on device tiles from Home Assistant templates.
- Embedded standard Home Assistant cards below switch rows or at the bottom of the card.
- Unavailable-state pulse detection across configured entities.
- Visual editor with entity selectors, icon pickers, YAML mode, reordering, and embedded-card editing.
- HACS-ready release artifact.

## Weather Tile

The weather tile can combine two data sources:

- Local sensor data from a weather station integration such as Ecowitt.
- Forecast data from a Home Assistant `weather` entity.

Local sensor values are used for the current readings and metric grid. Forecast values are used for the animated condition icon, temperature graph, precipitation graph, and daily forecast.

Current weather tile features:

- Current temperature and humidity.
- Feels-like temperature.
- Locally bundled Meteocons animated weather icons, plus configurable custom icon packs.
- Sensor metric grid with configurable column count.
- Configurable custom metrics.
- Special rain metric with configurable raining and no-rain MDI icons.
- Clickable local sensor values and grid metrics that open the related entity more-info.
- Apple Weather-style temperature graph.
- Apple Weather-style precipitation probability graph.
- Optional combined temperature and precipitation graph.
- Synced graph selectors, with pointer and keyboard scrubbing and a now marker.
- Full date and time labels on graphs.
- Configurable forecast graph hours.
- Configurable graph height.
- Configurable forecast graph horizontal grid-line count.
- Configurable temperature graph icon count.
- Daily forecast rows with min/max temperatures, min/max times where hourly data is available, rain probability, current-temperature marker, and temperature-color range bars.
- Optional stale-data glow based on entity `last_updated`.

## Installation

### HACS

1. Open HACS.
2. Go to `Frontend`.
3. Search for `Space Hub Card`.
4. Download the card.
5. Refresh the browser.

If the repository is not available in your HACS list, add it as a custom repository:

```text
https://github.com/bitosome/space-hub-card
```

Use category `Lovelace`.

HACS installs the resource as:

```yaml
url: /hacsfiles/space-hub-card/space-hub-card.js
type: module
```

### Manual

1. Download `space-hub-card.js` from the latest GitHub release.
2. Copy it to Home Assistant, for example:

```text
/config/www/space-hub-card/space-hub-card.js
```

3. Add the Lovelace resource:

```yaml
url: /local/space-hub-card/space-hub-card.js
type: module
```

4. Refresh the browser.

## Minimal Example

```yaml
type: custom:space-hub-card
headers:
  - main:
      main_name: Living Room
      main_icon: mdi:sofa-outline
      light_group_entity: light.living_room
      temp_sensor: sensor.living_room_temperature
      humidity_sensor: sensor.living_room_humidity
switch_rows:
  - row:
      - entity: switch.floor_lamp
        name: Floor Lamp
        icon: mdi:floor-lamp
      - entity: switch.media_corner
        name: Media
        icon: mdi:television-speaker
```

## Weather Example

```yaml
type: custom:space-hub-card
tile_height: 88
headers:
  - weather:
      entity: weather.home
      forecast_sources:
        - entity: weather.forecast_tallinn
          name: Tallinn
      icon_set: meteocons
      temp_sensor: sensor.ecowitt_outdoor_temperature
      humidity_sensor: sensor.ecowitt_outdoor_humidity
      feels_like_sensor: sensor.ecowitt_feels_like_temperature
      wind_speed_sensor: sensor.ecowitt_wind_speed
      wind_gust_sensor: sensor.ecowitt_wind_gust
      wind_direction_sensor: sensor.ecowitt_wind_direction
      rain_rate_sensor: sensor.ecowitt_rain_rate
      rain_state_sensor: binary_sensor.ecowitt_raining
      rain_rate_threshold: 0
      uv_sensor: sensor.ecowitt_uv_index
      solar_lux_sensor: sensor.ecowitt_solar_lux
      pressure_sensor: sensor.ecowitt_relative_pressure
      temp_min_24h_sensor: sensor.outdoor_temperature_24h_min
      temp_max_24h_sensor: sensor.outdoor_temperature_24h_max
      metric_columns: 3
      forecast_graph_mode: combined
      forecast_slots: 48
      graph_height: 140
      graph_horizontal_lines: 5
      temperature_icon_count: 12
      forecast_fields:
        - temperature
        - precipitation_probability
```

## Full Room Example

```yaml
type: custom:space-hub-card
tile_height: 88
chip_icon_size: 14
main_icon_size: 48
chip_font_size: 12
headers:
  - weather:
      entity: weather.home
      icon_set: meteocons
      temp_sensor: sensor.ecowitt_outdoor_temperature
      humidity_sensor: sensor.ecowitt_outdoor_humidity
      feels_like_sensor: sensor.ecowitt_feels_like_temperature
      wind_speed_sensor: sensor.ecowitt_wind_speed
      wind_gust_sensor: sensor.ecowitt_wind_gust
      rain_rate_sensor: sensor.ecowitt_rain_rate
      uv_sensor: sensor.ecowitt_uv_index
      solar_lux_sensor: sensor.ecowitt_solar_lux
      pressure_sensor: sensor.ecowitt_relative_pressure
      metric_columns: 3
      forecast_slots: 48
  - main:
      main_name: Outdoors
      main_icon: mdi:tree-outline
      temp_sensor: sensor.ecowitt_outdoor_temperature
      humidity_sensor: sensor.ecowitt_outdoor_humidity
      chips:
        - type: gate
          entity: binary_sensor.garden_gate
        - type: smart_plug
          entity: switch.garden_lights
    ac:
      entity: climate.living_room_ac
    thermostat:
      entity: climate.living_room_thermostat
switch_rows:
  - row:
      - entity: switch.entrance_light
        name: Entrance
        icon: mdi:lightbulb-outline
        type: switch
      - entity: lock.front_door
        name: Door
        type: lock
        icon_active: mdi:lock
        icon_inactive: mdi:lock-open-variant
      - entity: switch.hallway_plug
        name: Plug
        type: smart_plug
        info_templates:
          - "{{ states('sensor.hallway_plug_power') }} W"
cards:
  - type: tile
    entity: alarm_control_panel.home
```

## Layout Model

The top-level layout has three sections:

```yaml
type: custom:space-hub-card
headers:
  - weather: ...
  - main: ...
    ac: ...
    thermostat: ...
switch_rows:
  - row:
      - ...
    cards:
      - ...
cards:
  - ...
```

`headers` can contain any combination of:

- `weather`
- `main`
- `ac`
- `thermostat`

`ac` and `thermostat` are companion tiles for a main tile row. Weather is rendered as its own full-width row.

`switch_rows` renders repeated control tiles. A row can also contain embedded cards below that row.

`cards` renders standard Home Assistant cards after all switch rows.

## Top-Level Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | string | required | Must be `custom:space-hub-card`. |
| `tile_height` | number | by row | Height of room and device tiles. Unset: device tiles 60, the header of a one-room card 68, rooms in a list 60. A configured value applies to every row. Tiles grow when their text needs more. |
| `chip_icon_size` | number | `14` | Icon size for chips. |
| `main_icon_size` | number | by row | Room icon size inside its rounded square. Unset: 30 in a one-room card, 26 in a list. |
| `chip_font_size` | number | `12` | Text size of the humidity and illuminance readings (drawn 1px larger). |
| `card_shadow_color` | string | `#000000` | Base card shadow color. |
| `card_shadow_intensity` | number | `0.5` | Base card shadow opacity. |
| `unavailable_pulse_color` | string | `#ff3b30` | Pulse color when an entity is unavailable. |
| `headers` | array | `[]` | Header rows. |
| `switch_rows` | array | `[]` | Switch rows. |
| `cards` | array | `[]` | Embedded cards after switch rows. |
| `tap_action` | object | optional | Root fallback for main tile tap action. |
| `hold_action` | object | optional | Root fallback for main tile hold action. |
| `double_tap_action` | object | optional | Root fallback for main tile double tap action. |

## Weather Configuration

Weather is configured at `headers[].weather`.

### Weather Sources

| Option | Type | Description |
| --- | --- | --- |
| `enabled` | boolean | Set to `false` to keep the weather tile configured but hide it. Hidden tiles do not trigger unavailable-entity glow. Defaults to `true`. |
| `entity` | entity ID | Primary Home Assistant `weather` entity. Used as the default forecast source and weather more-info target. |
| `forecast_sources` | array | Additional Home Assistant `weather` entities that can be selected in the weather tile. Each entry can be an entity string or an object with `entity` and optional `name`. An unavailable forecast source, primary or extra, gets a warning dot in the picker and, when selected, a warning notice above its last forecast. The weather tile has no glow. |
| `temp_sensor` | entity ID | Current local temperature sensor. |
| `humidity_sensor` | entity ID | Current local humidity sensor. |
| `feels_like_sensor` | entity ID | Local feels-like temperature sensor. |
| `temp_min_24h_sensor` | entity ID | Local 24-hour minimum temperature sensor. |
| `temp_max_24h_sensor` | entity ID | Local 24-hour maximum temperature sensor. |
| `wind_speed_sensor` | entity ID | Local wind speed sensor. |
| `wind_gust_sensor` | entity ID | Local wind gust sensor. |
| `wind_direction_sensor` | entity ID | Wind direction in degrees. Displayed as compass text with wind speed. |
| `rain_state_sensor` | entity ID | Binary rain state fallback. |
| `rain_rate_sensor` | entity ID | Rain rate sensor. Preferred for current raining state. |
| `rain_rate_threshold` | number | Minimum rain rate that counts as raining. Default is `0`. |
| `uv_sensor` | entity ID | UV index sensor. Displays the numeric index with a color-coded Low, Moderate, High, Very High, or Extreme risk level. |
| `solar_lux_sensor` | entity ID | Solar/lux sensor. Displayed in the sensor unit, for example `lx`. |
| `pressure_sensor` | entity ID | Pressure sensor. |

If `rain_rate_sensor` is configured, current rain state is based on rain rate being greater than `rain_rate_threshold`. The binary `rain_state_sensor` is only used as a fallback when no rate sensor is available.

### Weather Forecast

The card subscribes to Home Assistant weather forecasts from the primary `entity` and every configured `forecast_sources` entry:

- Hourly forecast for graphs and animated condition icons.
- Daily forecast for the daily forecast rows.

When more than one forecast source is available, the weather tile shows a compact source picker. Changing the source switches all forecast-derived data together: large weather icon, temperature graph, precipitation graph, and daily forecast. Local station readings and sensor metrics stay unchanged.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `show_forecast` | boolean | `true` | Set to `false` to hide forecast graphs and daily forecast. |
| `forecast_slots` | number | `8` | Number of hourly forecast entries used by graphs, clamped to `72`. |
| `forecast_fields` | array or comma string | `temperature, precipitation_probability` | Visible graph sections to render. |
| `forecast_graph_mode` | `separate` or `combined` | `separate` | `separate` renders the temperature and precipitation graphs as two cards. `combined` renders one graph card with temperature, precipitation chance, shared selection, condition icons, high/low markers, and both selected readouts. |
| `sync_graphs` | boolean | `true` | Keep graph selectors synchronized. |
| `graph_height` | number | `118` | Forecast graph height in pixels, clamped to `82..260`. |
| `graph_horizontal_lines` | number | `5` | Horizontal grid lines in each forecast graph, with matching right-side axis labels. Clamped to `2..9`. |
| `conditions_icon_size` | number | default CSS value | Weather icon size above the temperature graph. |
| `temperature_icon_count` | number | `8` | Maximum number of condition icons above the temperature graph. Use `0` to hide them. |
| `daily_icon_size` | number | default CSS value | Icon size in the daily forecast rows. |

Additional forecast sources example:

```yaml
headers:
  - weather:
      entity: weather.forecast_home
      forecast_sources:
        - entity: weather.forecast_tallinn
          name: Tallinn
        - entity: weather.forecast_parnu
          name: Parnu
```

Currently rendered graph fields:

- `temperature`
- `precipitation_probability`

Accepted aliases:

- Temperature: `temp`, `temperature`
- Precipitation probability: `rain_chance`, `precipitation_probability`, `precip_probability`, `probability`, `pop`

The graph labels use the Home Assistant locale, time format and time zone setting. If Home Assistant is set to 24-hour time, graph labels use 24-hour time. If Home Assistant is set to 12-hour time, graph labels use 12-hour time. With the profile time zone set to the server zone, the graph labels, the daily forecast days and its low/high times all use the server zone.

The graphs use the shared family chart from `@bitosome/ha-card-ui`. Hover or drag across a graph, or focus it and use the arrow keys, Page Up/Down, Home and End, to read another hour; Escape returns to the current hour. A vertical swipe on a graph scrolls the dashboard. Hours with no forecast value (a missing or `null` value) show as gaps. A forecast that changes resolution part-way, such as hourly and then 6-hourly, stays one line. Hovering previews an hour; moving the pointer away returns to the picked hour, or to now. With `sync_graphs`, the graphs share the selected time; if one graph has no value at that hour, its cursor stays at that time and its readout shows `–`. In combined mode a legend names both series.

### Weather Display Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | string | `Weather` | Weather tile accessible name. |
| `icon` | icon | automatic | Optional MDI icon override for the main weather icon. |
| `icon_set` | `meteocons` or `custom` | `meteocons` | Animated weather icon source used by the main weather icon, temperature graph icons, and daily forecast icons. `meteocons` is bundled locally. `custom` loads icons from your configured local path. |
| `icon_pack.base_path` | string | none | Base path for a custom icon pack, for example `/local/weather-icons`. Used only when `icon_set: custom`. |
| `icon_pack.extension` | string | `svg` | File extension for custom icons when no per-icon mapping is supplied. |
| `icon_pack.icons` | map | none | Optional per-icon filename or path overrides for custom packs with different filenames. |
| `temp_size` | number | `31` | Current temperature font size, clamped to `18..56`. |
| `temperature_size` | number | alias | Alias for `temp_size`. |
| `icon_size` | number | `42` | Main weather icon size, clamped to `28..160`. |
| `icon_offset_x` | number | `0` | Main icon horizontal offset in pixels. |
| `icon_offset_y` | number | `0` | Main icon vertical offset in pixels. |
| `metric_columns` | number | `3` | Sensor grid columns, clamped to `1..4`. |
| `stale_minutes` | number | disabled | Show a "Data stale · since HH:MM" label when no station sensor (temperature, humidity, feels like) has reported for this many minutes. Uses `last_reported`, so unchanged readings that keep arriving are not stale. The weather tile has no glow. |
| `metrics` | array | automatic | Custom metric grid. If omitted, metrics are built from known weather sensors. |
| `chips` | array | `[]` | Optional compact chips in the lower-right corner of the weather tile. |

Custom icon pack example:

```yaml
headers:
  - weather:
      entity: weather.home
      icon_set: custom
      icon_pack:
        base_path: /local/weather-icons
        extension: svg
```

With that configuration the card loads files such as:

```text
/local/weather-icons/clear-day.svg
/local/weather-icons/partly-cloudy-day.svg
/local/weather-icons/rain.svg
```

If your pack uses different filenames, add explicit mappings:

```yaml
icon_pack:
  base_path: /local/my-weather-pack
  extension: svg
  icons:
    clear-day: sunny.svg
    clear-night: night-clear.svg
    partly-cloudy-day: partly-cloudy.svg
    cloudy: overcast.svg
    rain: rainy.svg
    thunderstorms-rain: storm-rain.svg
    snow: snow.svg
    sleet: sleet.svg
    fog: fog.svg
    hail: hail.svg
    wind: wind.svg
    wind-alert: wind-alert.svg
    weather-alarm: alert.svg
```

Custom icon files should be hosted locally in Home Assistant, for example under `/config/www/weather-icons`, which is served as `/local/weather-icons`.

### Weather Metrics

If `metrics` is omitted, the card builds a metric grid from these configured sensors:

- `wind_speed_sensor`
- `wind_gust_sensor`
- `temp_min_24h_sensor`
- `temp_max_24h_sensor`
- `rain_state_sensor` or `rain_rate_sensor`
- `uv_sensor`
- `solar_lux_sensor`
- `pressure_sensor`

Custom metric:

```yaml
metrics:
  - entity: sensor.ecowitt_solar_lux
    name: Solar
    icon: mdi:white-balance-sunny
```

Rain metric:

```yaml
metrics:
  - type: rain
    name: Rain
    rain_rate_sensor: sensor.ecowitt_rain_rate
    rain_state_sensor: binary_sensor.ecowitt_raining
    rain_rate_threshold: 0
    icon_active: mdi:weather-rainy
    icon_inactive: mdi:water-off-outline
```

Rain metrics intentionally use configured MDI icons, not animated Meteocons.

### Weather More-Info Behavior

Clickable weather elements open Home Assistant more-info:

| Element | Opens |
| --- | --- |
| Current temperature | `temp_sensor` |
| Humidity | `humidity_sensor` |
| Feels-like line | `feels_like_sensor` |
| Metric grid item | that metric entity |
| Weather chips | chip entity |

The large animated weather icon is display-only.

## Main Tile Configuration

Main tiles are configured at `headers[].main`.

| Option | Type | Description |
| --- | --- | --- |
| `main_name` | string | Visible room name. |
| `main_icon` | icon | Main room icon. |
| `light_group_entity` | entity ID | Used for light status and default tap toggle. |
| `tap_entity` | entity ID | Default tap target when no custom tap action is set. |
| `hold_entity` | entity ID | Default hold more-info target. Falls back to `tap_entity`. |
| `temp_sensor` | entity ID | Temperature shown on the right of the tile. Tap it for its history. |
| `humidity_sensor` | entity ID | Humidity shown under the temperature. Tap it for its history. |
| `enabled` | boolean | Set to `false` to keep the tile configured but hide it. Hidden tiles do not trigger unavailable-entity glow. Defaults to `true`. |
| `glow_mode` | string | `static`, `pulse`, or `none`. Unset: `static` in a list of rooms. The header of a one-room card has no surface and no glow unless you set `static` or `pulse`. |
| `chips` | array | Status chips. |
| `tap_action` | object | Optional action override. |
| `hold_action` | object | Optional action override. |
| `double_tap_action` | object | Optional action override. |

Default main tile behavior:

- Tap toggles `light_group_entity` or `tap_entity`.
- Hold opens more-info for `hold_entity` or `tap_entity`.
- Double tap is active only when configured.

## AC and Thermostat Tiles

AC and thermostat tiles are configured beside a main tile in the same header row.

```yaml
headers:
  - main:
      main_name: Living Room
    ac:
      entity: climate.living_room_ac
      glow_mode: static
    thermostat:
      entity: climate.living_room_thermostat
      glow_mode: pulse
```

Supported options:

| Option | Type | Description |
| --- | --- | --- |
| `enabled` | boolean | Set to `false` to keep the tile configured but hide it. Hidden tiles do not trigger unavailable-entity glow. Defaults to `true`. |
| `entity` | entity ID | Climate entity. |
| `glow_mode` | string | `static`, `pulse`, or `none`. |
| `tap_action` | object | Optional action override. |
| `hold_action` | object | Optional action override. |
| `double_tap_action` | object | Optional action override. |

Default AC behavior:

- Tap calls `climate.turn_on` or `climate.turn_off`.
- Hold opens more-info.

Default thermostat behavior:

- Tap calls `climate.set_hvac_mode`.
- Hold opens more-info.

## Switch Rows

Switch rows are configured at `switch_rows`.

```yaml
switch_rows:
  - row:
      - entity: switch.floor_lamp
        name: Floor Lamp
        icon: mdi:floor-lamp
      - entity: lock.front_door
        name: Door
        type: lock
```

Each row can be either:

```yaml
switch_rows:
  - row:
      - entity: switch.example
```

or the shorter raw-array form:

```yaml
switch_rows:
  - - entity: switch.example
```

### Switch Item Options

| Option | Type | Description |
| --- | --- | --- |
| `enabled` | boolean | Set to `false` to keep the tile configured but hide it. Hidden tiles do not trigger unavailable-entity glow. Defaults to `true`. |
| `entity` | entity ID | Controlled entity. |
| `name` | string | Display name. |
| `type` | string | `switch`, `smart_plug`, `lock`, `gate`, or `sliding_gate`. Gates share the lock warning colors. |
| `icon` | icon | Base icon. |
| `icon_active` | icon | Active-state icon. |
| `icon_inactive` | icon | Inactive-state icon. |
| `icon_on` | icon | Alias for active/inactive migration support. |
| `icon_off` | icon | Alias for active/inactive migration support. |
| `icon_size` | string or number | Icon size. Numeric values are treated as pixels. |
| `font_size` | string or number | Label font size. |
| `font_weight` | string or number | Label font weight. |
| `glow_mode` | string | `static`, `pulse`, or `none`. |
| `hold_entity` | entity ID | Entity opened by default hold more-info. |
| `confirmation` | boolean or object | Legacy/default tap confirmation. An explicit action-level setting, including `false`, takes precedence. |
| `tap_action` | object | Optional action override. |
| `hold_action` | object | Optional action override. |
| `double_tap_action` | object | Optional action override. |
| `info_templates` | array | Up to two Home Assistant templates shown on the right of the tile (under the name on narrow tiles). A line without digits, such as `Not closed`, is taken as your own wording of the state and replaces the state word. |
| `active_states` | array | Optional entity states that activate tile colour and glow, instead of the default on/unlocked rule. An empty list disables active styling. |
| `pending_states` | array | Optional entity states that show the pending spinner, including changes started outside this dashboard. Unknown/unavailable never activate these state lists. |

### Switch Confirmation

In the visual editor, use the pencil to edit a row, then a tile. Under **Actions**, open the gesture and set **Require confirmation**. There is one effective setting per gesture. All actions use Home Assistant's native confirmation dialog, including translated defaults and user exemptions; there is no card-specific dialog.

Existing tile-level `confirmation` remains supported for dynamic default actions (including lock/unlock). Explicit actions use `tap_action.confirmation`, `hold_action.confirmation`, or `double_tap_action.confirmation`. An explicit `false` overrides legacy confirmation. Editing an explicit tap's confirmation removes the competing legacy setting while preserving targets, action data, and exemptions. Native action-type changes retain confirmation settings.

While a confirmation is unanswered, the card does not show an optimistic command spinner. Device-reported transitions such as `unlocking` still animate, including actions initiated elsewhere.

```yaml
switch_rows:
  - row:
      - entity: lock.front_door
        name: Front Door
        type: lock
        confirmation:
          title: Confirm door action
          text: Are you sure?
          confirm_text: Unlock
          dismiss_text: Cancel
```

### Switch Template Indicators

Switch templates are subscribed with Home Assistant `render_template` and update live.

```yaml
switch_rows:
  - row:
      - entity: switch.desk
        name: Desk
        info_templates:
          - "{{ states('sensor.desk_power') }} W"
          - "{{ states('sensor.desk_daily_energy') }} kWh"
```

## Chips

Chips can be used on main tiles and weather tiles.

Supported `type` values:

- `lock`
- `door`
- `presence`
- `illuminance`
- `gate`
- `sliding_gate`
- `smart_plug`
- `custom`

Chip options:

| Option | Type | Description |
| --- | --- | --- |
| `type` | string | Chip type. |
| `entity` | entity ID | Entity to read. |
| `icon` | icon | Base icon override. |
| `icon_active` | icon | Active-state icon. |
| `icon_inactive` | icon | Inactive-state icon. |
| `icon_unavailable` | icon | Unavailable-state icon. |
| `background` | CSS color | Base background override. |
| `background_active` | CSS color | Active background. |
| `background_inactive` | CSS color | Inactive background. |
| `background_unavailable` | CSS color | Unavailable background. |
| `icon_color` | CSS color | Base icon color. |
| `icon_color_active` | CSS color | Active icon color. |
| `icon_color_inactive` | CSS color | Inactive icon color. |
| `icon_color_unavailable` | CSS color | Unavailable icon color. |

Main-tile chips are compact status indicators. Weather-tile chips are also clickable and open the chip entity more-info.

## Actions

The card accepts Home Assistant-style action objects in:

- `headers[].main.tap_action`
- `headers[].main.hold_action`
- `headers[].main.double_tap_action`
- `headers[].ac.*_action`
- `headers[].thermostat.*_action`
- `switch_rows[].row[].*_action`
- root fallback `tap_action`, `hold_action`, and `double_tap_action` for main tiles

Supported action values:

- `more-info`
- `toggle`
- `perform-action`
- `navigate`
- `url`
- `assist`
- `none`
- `fire-dom-event`
- `call-service` as a legacy alias normalized to `perform-action`

Examples:

```yaml
tap_action:
  action: more-info
  entity: light.living_room
```

```yaml
tap_action:
  action: perform-action
  perform_action: light.turn_on
  target:
    entity_id: light.living_room
  data:
    brightness_pct: 70
```

```yaml
tap_action:
  action: navigate
  navigation_path: /lovelace/living-room
```

## Embedded Cards

Embedded cards are normal Home Assistant card configs.

At the bottom of the card:

```yaml
cards:
  - type: tile
    entity: alarm_control_panel.home
```

Below a switch row:

```yaml
switch_rows:
  - row:
      - entity: switch.example
    cards:
      - type: entities
        entities:
          - sensor.example
```

## Styling Hooks

The card follows Home Assistant theme variables where possible. Useful overrides:

| CSS variable | Description |
| --- | --- |
| `--ha-card-background` | Base card background inherited from the Home Assistant theme. |
| `--card-background-color` | Fallback base background. |
| `--space-hub-tile-background` | Explicit weather tile surface background. |
| `--tile-border-radius` | Tile radius. Defaults to `--ha-card-border-radius`, at most 16px. |
| `--space-hub-rain-color` | Weather precipitation graph line and area; in combined mode also its left axis labels and readout value. Defaults to `#38c7f3`. |
| `--family-chart-*` | Shared forecast graph hooks from `@bitosome/ha-card-ui`: `--family-chart-background`, `-grid`, `-text`, `-now`, `-shadow` and `-radius` (defaults to `--tile-border-radius` minus 4px inside the weather tile). |
| `--chip-background-color` | Default chip background. |
| `--switch-on-yellow` | Active switch color. |
| `--switch-on-green` | Smart plug active color. |
| `--switch-unlocked-red` | Unlocked lock color. |

Example card-mod override:

```yaml
card_mod:
  style: |
    space-hub-card {
      --space-hub-tile-background: #242424;
      --tile-border-radius: 18px;
    }
```

## Visual Editor

The visual editor supports:

- Header row creation and native drag-and-drop reordering.
- Weather tile configuration.
- Main tile configuration.
- AC and thermostat tile configuration.
- Chip editing and reordering.
- Weather metric editing and reordering.
- Compact lists with native drag handles, edit/remove controls, and a dedicated detail screen with Back navigation.
- Appearance and advanced settings grouped inside tile details.
- Home Assistant action/service/target selectors and native text, number, entity, and icon controls.
- One confirmation setting per action, including legacy/default tap settings.
- Active and pending state overrides, including intentional empty lists.
- Switch template indicators.
- Home Assistant's card picker and native embedded-card visual/YAML editors.
- Home Assistant's standard **Show code editor** control for the full card YAML.

The editor tolerates incomplete in-progress items while you are building a dashboard.

Use the pencil beside an item to edit it, then **Back** to return to its list. Opening settings does not change the configuration. **Add card** opens the native card picker; cancelling it does not add a placeholder.

Drag the handle to reorder headers, rows, tiles, chips, weather metrics, forecast sources, and embedded cards. Focus a handle and use the up/down arrow keys to reorder without dragging. Reordering retains all configuration, including advanced YAML fields. Tiles reorder within their current row. Header tile types retain their fixed positions.

To edit the whole configuration as YAML, use Home Assistant's **Show code editor** control. An embedded card's detail screen also has its own code/visual switch, which affects only that embedded card.

## Troubleshooting

### The card did not update after installing a new release

Refresh the browser cache. In many browsers a hard reload is enough. In the Home Assistant mobile app, close and reopen the app if the old JavaScript is still cached.

For HACS installs, confirm the resource points to:

```yaml
/hacsfiles/space-hub-card/space-hub-card.js
```

### Forecast graphs do not show

Check:

- `headers[].weather.entity` is a valid `weather` entity.
- `show_forecast` is not `false`.
- The weather integration supports Home Assistant forecast subscriptions.
- `forecast_slots` is greater than `1`.
- `forecast_fields` includes `temperature` or `precipitation_probability`.

### Local readings show dashes

The card shows a dash when an entity is missing, `unknown`, `unavailable`, or not numeric where a numeric value is required. Verify each configured sensor exists and has a valid state.

### Rain says "No rain" while a wet sensor is on

If `rain_rate_sensor` is configured, rain is active only when the numeric rate is greater than `rain_rate_threshold`. This avoids treating a wet sensor with zero rain rate as current rain. Remove `rain_rate_sensor` if you want to rely only on `rain_state_sensor`.

### Weather tile surface blends into the parent card

Set `--space-hub-tile-background` to a tile color that contrasts with the parent card:

```yaml
card_mod:
  style: |
    space-hub-card {
      --space-hub-tile-background: #242424;
    }
```

## Design System & UI Implementation

Space Hub Card is the visual reference for the `bitosome` Home Assistant family, especially activation glows below sibling tile faces. The reusable implementation now lives in [`@bitosome/ha-card-ui`](https://github.com/bitosome/ha-card-ui), pinned to an immutable release tarball and bundled into each card.

### Source of truth

- `src/shared/design-tokens.ts` and `card-primitives.ts` are compatibility re-exports from `@bitosome/ha-card-ui`.
- Edit tokens, shared components, dialog behavior and generic glow rendering in the library repository; release it, then update the pinned consumer dependency and lockfile.
- Space Hub retains domain-specific colors, availability and action configuration. `src/glow.ts` delegates generic rendering to the package.
- `node scripts/sync-card-design.mjs --check` audits consumer package pins. Copy-based synchronization has been retired.
- No extra Home Assistant resource is required.

### Rules for implementing UI (follow these exactly)

1. **Never hardcode** colors, spacing, radii, or shadows in component code. Reference the CSS custom properties from the design tokens instead — e.g. `var(--tile-border-radius)`, `var(--tile-shadow-default)`, `var(--status-active-color)`.
2. **Compose styles** with the shared tokens first:

   ```ts
   static styles = [designTokens, baseStyles, chipStyles, /* …tile styles */];
   ```

3. **Reuse Home Assistant primitives** — `ha-card`, `ha-control-button`, `ha-icon`. Do not reimplement buttons, ripples, or icons.
4. **Tiles are pure render functions** in `src/tiles/*.ts` returning a Lit template, each paired with a `src/styles/*.styles.ts` module. A tile's surface uses `position: relative; z-index: 1;`.
5. **Glow system** — use `buildGlow()` from `src/glow.ts`. A tile's glow (`.glow-under`, `z-index: 0`) must render **below every tile surface** (`z-index: 1`). To guarantee a glow never bleeds onto an adjacent tile:
   - The tile group container establishes **one shared stacking context** (`isolation: isolate` on `.root`).
   - Individual tile wrappers **must not** create their own stacking context (no `isolation` on `.tile-wrap`).
6. **State interpretation** goes through `src/shared/state.ts` (`isEntityActive`, `isLockType`, `isStateUnavailable`, `normalizeAcMode`) — do not re-derive state logic locally.
7. **Chips** are rendered via `src/chips.ts`.
8. **Actions** (tap / hold / double-tap) use `src/action-config.ts` + `src/action-handler-directive.ts`. Do not hand-roll pointer/gesture handling for standard actions.
9. **Semantic colors** come from the shared status palette (`--status-on-color`, `--status-active-color`, `--status-success-color`, `--status-alert-color`, `--status-warn-color`, `--status-cool-color`, `--status-heat-color`, `--status-dry-color`, `--status-fan-color`, `--status-auto-color`, …).

### Token groups

The `:host` design tokens cover: chip styling (`--chip-*`), main-light and switch colors (`--main-light-*`, `--switch-*`), AC/thermostat colors (`--ac-*`, `--thermostat-*`), the semantic status palette (`--status-*`), spacing/positioning (`--tile-padding*`, `--small-gap`/`--medium-gap`/`--large-gap`, z-index layers), tile shape (`--tile-border-radius`), and elevation (`--tile-shadow-default` / `--tile-shadow-hover` / `--tile-shadow-active`).

### File map

| Path | Responsibility |
| --- | --- |
| `src/shared/design-tokens.ts` | Compatibility import of the pinned UI library |
| `src/shared/state.ts` | Shared entity-state helpers |
| `src/styles/base.styles.ts` | Base layout + tile system CSS |
| `src/styles/*.styles.ts` | Per-tile styles |
| `src/tiles/*.ts` | Per-tile render functions |
| `src/chips.ts` | Chip renderers |
| `src/glow.ts` | Glow / pulse system |
| `src/action-config.ts`, `src/action-handler-directive.ts` | Action config + gesture directive |
| `scripts/sync-card-design.mjs --check` | Audit shared library pins |

## Development

Install dependencies:

```bash
npm install
```

Build:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

The distributable file is written to:

```text
dist/space-hub-card.js
```

## Credits

- Built with Lit and Home Assistant custom-card helpers.
- Animated Meteocons weather icons are bundled locally from `basmilius/meteocons`.
- Third-party notices are listed in `THIRD_PARTY_NOTICES.md`.

## Shared card presentation

Version 2.3.0 consumes `@bitosome/ha-card-ui` 1.7.0; the hourly weather graphs use its shared time-series chart. Space Hub's original two-layer activation glow and pulse geometry are now implemented once in that library; every consumer bundles its pinned version. Embedded card hosts share the foreground layer so neighboring tile glows remain behind their surfaces. Native entity more-info uses the common adapter. Pending switches and lock chips use the shared busy indicator, chips and fault states use the shared status colour aliases (so HA theme colours apply), and room and weather readings use the HA profile's number format. Tile actions, gate and lock policy, availability, editor configuration and native HA interactions remain in this project.

Glows remain visible between tiles and stop at the outer card boundary, protecting adjacent dashboard cards. The card's padding preserves tile focus outlines. Embedded cards that open floating menus must use Home Assistant overlays or native top-layer dialogs/popovers; ordinary positioned content cannot overflow the card boundary.

Run the existing build and interaction suites plus `npm run test:design`. Change shared UI in the library, not in compatibility re-export files. No additional dashboard resource is needed.
