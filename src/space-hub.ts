import {
  CHART_FRAME_CHROME_PX,
  CHART_LEGEND_PX,
  FamilyChartController,
  formatHassNumber,
  isAvailableValue,
  showEntityMoreInfo,
} from '@bitosome/ha-card-ui';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { LitElement, html, CSSResultGroup, TemplateResult, nothing } from 'lit';
import { until } from 'lit/directives/until.js';
import { customElement, property, state } from 'lit/decorators';
import type { HomeAssistant } from 'custom-card-helpers';
import { createThing } from 'custom-card-helpers';
import type { LovelaceCard, LovelaceCardConfig } from 'custom-card-helpers';
import type { PropertyValues } from 'lit';
import type { UnsubscribeFunc } from 'home-assistant-js-websocket';
import { CARD_VERSION, clone } from './const';
import type { SpaceHubActionConfig } from './action-config';
import { hasActionOverride, normalizeActionConfig, normalizeConfirmation } from './action-config';
import './editor';
// glow utilities used by tiles
import { renderMainTile } from './tiles/main';
import { renderWeatherTile } from './tiles/weather';
import { renderACTile } from './tiles/ac';
import { renderThermostatTile } from './tiles/thermostat';
import { renderSwitchRows } from './tiles/switch';
import { designTokens } from './shared/design-tokens';
import { chartStyles, componentStyles, familyStyles, tileStyles } from './shared/card-primitives';
import { baseStyles } from './styles/base.styles';
import { chipStyles } from './styles/chip.styles';
import { animationStyles } from './styles/animation.styles';
import { mainTileStyles } from './styles/main-tile.styles';
import { weatherTileStyles } from './styles/weather-tile.styles';
import { acTileStyles } from './styles/ac-tile.styles';
import { thermostatTileStyles } from './styles/thermostat-tile.styles';
import { switchTileStyles } from './styles/switch-tile.styles';
import { isLockTransition } from './shared/state';

interface SwitchTemplateEntry {
  value: string;
  ready?: boolean;
  error?: string;
  unsub?: UnsubscribeFunc;
  pending?: boolean;
}

interface SwitchPendingEntry {
  initialState: string;
  showTimer?: number;
  timeoutTimer?: number;
}

interface WeatherForecastEntry {
  forecast: unknown[];
  ready?: boolean;
  error?: string;
  unsub?: UnsubscribeFunc;
  pending?: boolean;
}

interface WeatherForecastSource {
  entity: string;
  name?: string;
}

export interface HeaderMain {
  enabled?: boolean;
  // Core configuration
  tap_entity?: string;
  hold_entity?: string;
  light_group_entity?: string;
  glow_mode?: string;
  main_name?: string;
  main_icon?: string;
  // Sensors
  temp_sensor?: string;
  humidity_sensor?: string;
  chips?: unknown[];
  // Actions
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}

export interface HeaderAC {
  enabled?: boolean;
  entity?: string;
  glow_mode?: string;
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}
export interface HeaderThermostat {
  enabled?: boolean;
  entity?: string;
  glow_mode?: string;
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}

export interface HeaderWeather {
  enabled?: boolean;
  entity?: string;
  forecast_sources?: Array<string | { entity?: string; name?: string }>;
  name?: string;
  icon?: string;
  height?: number;
  temp_size?: number;
  temperature_size?: number;
  icon_size?: number;
  icon_offset_x?: number;
  icon_offset_y?: number;
  conditions_icon_size?: number;
  conditions_icon_scale?: number;
  temperature_icon_count?: number;
  temperature_readout_icon_size?: number;
  temperature_readout_icon_scale?: number;
  daily_icon_size?: number;
  graph_height?: number;
  graph_horizontal_lines?: number;
  forecast_graph_mode?: string;
  metric_columns?: number;
  icon_set?: string;
  icon_pack?: {
    base_path?: string;
    extension?: string;
    icons?: Record<string, string>;
  };
  icon_base_path?: string;
  icon_extension?: string;
  icon_map?: Record<string, string>;
  animated_icons?: boolean;
  show_forecast?: boolean;
  sync_graphs?: boolean;
  stale_minutes?: number;
  rain_rate_threshold?: number;
  forecast_slots?: number;
  forecast_fields?: string[] | string;
  temp_sensor?: string;
  temp_min_24h_sensor?: string;
  temp_max_24h_sensor?: string;
  humidity_sensor?: string;
  feels_like_sensor?: string;
  dewpoint_sensor?: string;
  wind_speed_sensor?: string;
  wind_gust_sensor?: string;
  wind_direction_sensor?: string;
  rain_state_sensor?: string;
  rain_today_sensor?: string;
  rain_rate_sensor?: string;
  uv_sensor?: string;
  solar_lux_sensor?: string;
  pressure_sensor?: string;
  metrics?: Array<{
    type?: string;
    entity?: string;
    name?: string;
    icon?: string;
    icon_active?: string;
    icon_inactive?: string;
    rain_state_sensor?: string;
    rain_rate_sensor?: string;
    rain_rate_threshold?: number;
    tap_action?: SpaceHubActionConfig;
    hold_action?: SpaceHubActionConfig;
    double_tap_action?: SpaceHubActionConfig;
  }>;
  chips?: unknown[];
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}

export interface SpaceHubHeader {
  // New structured format
  main?: HeaderMain;
  weather?: HeaderWeather;
  ac?: HeaderAC;
  thermostat?: HeaderThermostat;
  // No legacy fields
  // Optional per-header icon sizing override
  main_icon_size?: number;
  // Typo tolerance (maicon_size)
  maicon_size?: number;
}

export interface SpaceHubConfig {
  type?: string;
  tile_height?: number;
  chip_icon_size?: number;
  main_icon_size?: number;
  chip_font_size?: number;
  card_shadow_color?: string;
  card_shadow_intensity?: number;
  unavailable_pulse_color?: string;
  headers?: SpaceHubHeader[];
  switch_rows?: unknown[];
  cards?: unknown[];
  // Main tile actions (boilerplate-style)
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}

interface SpaceHubActionEnvelope {
  entity?: string;
  tap_action?: SpaceHubActionConfig;
  hold_action?: SpaceHubActionConfig;
  double_tap_action?: SpaceHubActionConfig;
}

@customElement('space-hub-card')
export class SpaceHubCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config!: SpaceHubConfig;
  @state() private _visiblePendingSwitches = new Set<string>();
  @state() private _weatherForecastSourceSelections = new Map<string, string>();

  // Forecast graphs: measured widths and the selected time per graph (or per synced pair).
  public _charts = new FamilyChartController(this);
  private _helpersPromise?: Promise<any>;
  private _rowCardElements = new Map<string, LovelaceCard>();
  private _rowCardConfigs = new Map<string, LovelaceCardConfig>();
  private _rowCardPromises = new Map<string, Promise<LovelaceCard>>();
  private _switchTemplateValues = new Map<string, SwitchTemplateEntry>();
  private _weatherForecastValues = new Map<string, WeatherForecastEntry>();
  private _pendingSwitches = new Map<string, SwitchPendingEntry>();
  private readonly _switchPendingDelayMs = 300;
  private readonly _switchPendingTimeoutMs = 10000;

  static getConfigElement(): HTMLElement {
    return document.createElement('space-hub-card-editor');
  }

  static getStubConfig(): SpaceHubConfig {
    // No tile_height or main_icon_size: unset, they follow the kind of row (see _rowSizes).
    return {
      chip_icon_size: 14,
      chip_font_size: 12,
      card_shadow_color: '#000000',
      card_shadow_intensity: 0.5,
      unavailable_pulse_color: '#ff3b30',
  // Note: stub contains visual defaults only. No default header/main to avoid
  // accidental rendering of a main tile in user configurations.
      switch_rows: [],
      cards: [],
    };
  }

  public setConfig(config: SpaceHubConfig): void {
    if (!config) {
      throw new Error('Configuration is required');
    }

    // Live editor previews regularly send partial rows/tiles before an entity is chosen.
    // Validate only fatal schema issues here and tolerate incomplete edit-time entries.
    this._validateConfig(config, { allowIncomplete: true });

    // Keep the provided config as-is and ensure headers is an array
    const c = clone(config || {} as SpaceHubConfig);
    if (!Array.isArray(c.headers)) c.headers = [];
    if (!Array.isArray(c.switch_rows)) c.switch_rows = [];
    if (!Array.isArray(c.cards)) c.cards = [];
    this._clearRowCardCache();
    this._config = c;
    this._syncTemplateEntries(c.switch_rows);
    this._syncWeatherForecastEntries(c.headers);
  }

  private _isValidEntityId(value: unknown): value is string {
    return typeof value === 'string' && value.includes('.') && !value.includes(' ');
  }

  private _validateConfig(config: SpaceHubConfig, options: { allowIncomplete?: boolean } = {}): void {
    const allowIncomplete = !!options.allowIncomplete;
    const errors: string[] = [];

    // Validate headers if provided
    if (config.headers && Array.isArray(config.headers)) {
      config.headers.forEach((header, index) => {
        if (!header) {
          errors.push(`Header ${index + 1}: Header configuration cannot be empty`);
          return;
        }

        // Validate AC configuration
        if (header.ac) {
          if (!header.ac.entity) {
            if (!allowIncomplete) {
              errors.push(`Header ${index + 1}: AC tile requires an 'entity' field`);
            }
          } else if (!this._isValidEntityId(header.ac.entity)) {
            errors.push(`Header ${index + 1}: AC entity '${header.ac.entity}' must be a valid entity ID (e.g., 'climate.living_room')`);
          }
        }

        // Validate Thermostat configuration
        if (header.thermostat) {
          if (!header.thermostat.entity) {
            if (!allowIncomplete) {
              errors.push(`Header ${index + 1}: Thermostat tile requires an 'entity' field`);
            }
          } else if (!this._isValidEntityId(header.thermostat.entity)) {
            errors.push(`Header ${index + 1}: Thermostat entity '${header.thermostat.entity}' must be a valid entity ID (e.g., 'climate.bedroom')`);
          }
        }

        // Validate Main configuration
        if (header.main) {
          const main = header.main;

          // Check if main tile has at least one meaningful configuration
          const hasContent = !!(
            main.main_name || main.main_icon || main.tap_entity ||
            main.light_group_entity || main.temp_sensor || main.humidity_sensor ||
            (Array.isArray(main.chips) && main.chips.length > 0)
          );

          if (!hasContent && !allowIncomplete) {
            errors.push(`Header ${index + 1}: Main tile must have at least one of: main_name, main_icon, tap_entity, light_group_entity, temp_sensor, humidity_sensor, or chips`);
          }

          // Validate entity IDs if provided
          const entityFields = ['tap_entity', 'hold_entity', 'light_group_entity', 'temp_sensor', 'humidity_sensor'] as const;
          entityFields.forEach((field) => {
            const value = main[field as keyof typeof main];
            if (value && !this._isValidEntityId(value)) {
              errors.push(`Header ${index + 1}: Main tile ${field} '${value}' must be a valid entity ID`);
            }
          });
        }

        // Validate Weather configuration
        if (header.weather) {
          const weather = header.weather;
          const hasContent = !!(
            weather.name || weather.icon || weather.entity ||
            weather.animated_icons !== undefined || weather.show_forecast !== undefined ||
            weather.icon_set || weather.icon_pack || weather.icon_base_path || weather.icon_map ||
            weather.forecast_slots || weather.forecast_fields || weather.forecast_graph_mode || weather.graph_horizontal_lines ||
            (Array.isArray(weather.forecast_sources) && weather.forecast_sources.length > 0) ||
            weather.height || weather.temp_size || weather.temperature_size || weather.icon_size || weather.graph_height ||
            weather.conditions_icon_scale ||
            weather.temperature_readout_icon_size ||
            weather.temperature_readout_icon_scale ||
            weather.temperature_icon_count || weather.metric_columns ||
            weather.temp_sensor || weather.temp_min_24h_sensor || weather.temp_max_24h_sensor ||
            weather.humidity_sensor ||
            weather.feels_like_sensor || weather.dewpoint_sensor ||
            weather.wind_speed_sensor || weather.wind_gust_sensor ||
            weather.wind_direction_sensor || weather.rain_state_sensor ||
            weather.rain_today_sensor || weather.rain_rate_sensor ||
            weather.uv_sensor || weather.solar_lux_sensor ||
            weather.pressure_sensor ||
            (Array.isArray(weather.chips) && weather.chips.length > 0)
          );

          if (!hasContent && !allowIncomplete) {
            errors.push(`Header ${index + 1}: Weather tile must have at least one weather entity, sensor, name, icon, or chip`);
          }

          const entityFields = [
            'entity',
            'temp_sensor',
            'temp_min_24h_sensor',
            'temp_max_24h_sensor',
            'humidity_sensor',
            'feels_like_sensor',
            'dewpoint_sensor',
            'wind_speed_sensor',
            'wind_gust_sensor',
            'wind_direction_sensor',
            'rain_state_sensor',
            'rain_today_sensor',
            'rain_rate_sensor',
            'uv_sensor',
            'solar_lux_sensor',
            'pressure_sensor',
          ] as const;
          entityFields.forEach((field) => {
            const value = weather[field as keyof typeof weather];
            if (value && !this._isValidEntityId(value)) {
              errors.push(`Header ${index + 1}: Weather tile ${field} '${value}' must be a valid entity ID`);
            }
          });
          if (Array.isArray(weather.forecast_sources)) {
            weather.forecast_sources.forEach((source, sourceIndex) => {
              const value = typeof source === 'string' ? source : source?.entity;
              if (value && !this._isValidEntityId(value)) {
                errors.push(`Header ${index + 1}: Weather tile forecast_sources ${sourceIndex + 1} '${value}' must be a valid weather entity ID`);
              }
            });
          }

          const positiveNumberFields = [
            'height',
            'temp_size',
            'temperature_size',
            'icon_size',
            'graph_height',
            'conditions_icon_scale',
            'temperature_readout_icon_size',
            'temperature_readout_icon_scale',
          ] as const;
          positiveNumberFields.forEach((field) => {
            const raw = weather[field as keyof typeof weather];
            if (raw !== undefined && raw !== null) {
              const value = Number(raw);
              if (!Number.isFinite(value) || value <= 0) {
                errors.push(`Header ${index + 1}: Weather tile ${field} must be a positive number, got: ${raw}`);
              }
            }
          });

          if (weather.temperature_icon_count !== undefined && weather.temperature_icon_count !== null) {
            const value = Number(weather.temperature_icon_count);
            if (!Number.isFinite(value) || value < 0) {
              errors.push(`Header ${index + 1}: Weather tile temperature_icon_count must be zero or a positive number, got: ${weather.temperature_icon_count}`);
            }
          }

          if (weather.graph_horizontal_lines !== undefined && weather.graph_horizontal_lines !== null) {
            const value = Number(weather.graph_horizontal_lines);
            if (!Number.isFinite(value) || value < 2) {
              errors.push(`Header ${index + 1}: Weather tile graph_horizontal_lines must be 2 or greater, got: ${weather.graph_horizontal_lines}`);
            }
          }

          if (weather.metric_columns !== undefined && weather.metric_columns !== null) {
            const value = Number(weather.metric_columns);
            if (!Number.isFinite(value) || value < 1) {
              errors.push(`Header ${index + 1}: Weather tile metric_columns must be a positive number, got: ${weather.metric_columns}`);
            }
          }

          if (weather.icon_set !== undefined && weather.icon_set !== null) {
            const iconSet = String(weather.icon_set).trim().toLowerCase();
            if (iconSet && iconSet !== 'meteocons' && iconSet !== 'custom') {
              errors.push(`Header ${index + 1}: Weather tile icon_set must be 'meteocons' or 'custom', got: ${weather.icon_set}`);
            }
          }

          if (weather.forecast_slots !== undefined && weather.forecast_slots !== null) {
            const slots = Number(weather.forecast_slots);
            if (!Number.isFinite(slots) || slots <= 0) {
              errors.push(`Header ${index + 1}: Weather tile forecast graph hours must be a positive number, got: ${weather.forecast_slots}`);
            }
          }

          if (weather.forecast_graph_mode !== undefined && weather.forecast_graph_mode !== null) {
            const mode = String(weather.forecast_graph_mode).trim().toLowerCase();
            if (mode && mode !== 'separate' && mode !== 'combined') {
              errors.push(`Header ${index + 1}: Weather tile forecast_graph_mode must be 'separate' or 'combined', got: ${weather.forecast_graph_mode}`);
            }
          }

          if (weather.forecast_fields !== undefined && weather.forecast_fields !== null) {
            const fields = Array.isArray(weather.forecast_fields)
              ? weather.forecast_fields
              : String(weather.forecast_fields).split(',');
            const allowedFields = new Set([
              'temp',
              'temperature',
              'rain_chance',
              'precipitation_probability',
              'precip_probability',
              'probability',
              'pop',
              'rain',
              'precipitation',
              'hum',
              'humidity',
              'wind',
              'wind_speed',
              'gust',
              'wind_gust',
              'wind_gust_speed',
              'uv',
              'uv_index',
              'cloud',
              'clouds',
              'cloud_coverage',
            ]);
            fields.forEach((field) => {
              const normalized = String(field || '').trim().toLowerCase().replace(/[-\s]/g, '_');
              if (normalized && !allowedFields.has(normalized)) {
                errors.push(`Header ${index + 1}: Weather tile forecast field '${field}' is not supported`);
              }
            });
          }
        }

        // The visual editor allows users to add AC/Thermostat before the main tile exists.
        if ((header.ac || header.thermostat) && !header.main && !allowIncomplete) {
          errors.push(`Header ${index + 1}: AC and Thermostat tiles require a 'main' configuration block`);
        }
      });
    }

    // Validate switch_rows if provided
    if (config.switch_rows && Array.isArray(config.switch_rows)) {
      config.switch_rows.forEach((row: any, index) => {
        if (!row) {
          errors.push(`Switch row ${index + 1}: Switch row configuration cannot be empty`);
          return;
        }

        const items = Array.isArray(row) ? row : (Array.isArray(row.row) ? row.row : []);
        if ((!Array.isArray(items) || items.length === 0) && !allowIncomplete) {
          errors.push(`Switch row ${index + 1}: Switch row must contain at least one switch item`);
          return;
        }

        items.forEach((item: any, itemIndex) => {
          if (!item || !item.entity) {
            if (!allowIncomplete) {
              errors.push(`Switch row ${index + 1}, item ${itemIndex + 1}: Switch item requires an 'entity' field`);
            }
          } else if (!this._isValidEntityId(item.entity)) {
            errors.push(`Switch row ${index + 1}, item ${itemIndex + 1}: Switch entity '${item.entity}' must be a valid entity ID`);
          }
          // Validate hold_entity if provided
          if (item?.hold_entity && !this._isValidEntityId(item.hold_entity)) {
            errors.push(`Switch row ${index + 1}, item ${itemIndex + 1}: hold_entity '${item.hold_entity}' must be a valid entity ID`);
          }
        });
      });
    }

    // Validate numeric configuration values
    const numericFields = {
      tile_height: 'Tile height',
      chip_icon_size: 'Chip icon size',
      main_icon_size: 'Main icon size',
      chip_font_size: 'Chip font size',
      card_shadow_intensity: 'Card shadow intensity'
    };

    Object.entries(numericFields).forEach(([field, label]) => {
      const value = config[field as keyof SpaceHubConfig];
      if (value !== undefined && value !== null) {
        const num = Number(value);
        if (!Number.isFinite(num) || num < 0) {
          errors.push(`${label} must be a positive number, got: ${value}`);
        }
      }
    });

    // Validate shadow intensity is between 0 and 1
    if (config.card_shadow_intensity !== undefined && config.card_shadow_intensity !== null) {
      const intensity = Number(config.card_shadow_intensity);
      if (Number.isFinite(intensity) && (intensity < 0 || intensity > 1)) {
        errors.push(`Card shadow intensity must be between 0 and 1, got: ${intensity}`);
      }
    }

    // Validate colors if provided
    const colorFields = ['card_shadow_color', 'unavailable_pulse_color'];
    colorFields.forEach((field) => {
      const value = config[field as keyof SpaceHubConfig];
      if (value && typeof value === 'string') {
        // Basic color validation - check for hex colors, named colors, or CSS color functions
        const colorRegex = /^(#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|hsla\(|[a-zA-Z]+).*$/;
        if (!colorRegex.test(value)) {
          errors.push(`${field.replace(/_/g, ' ')} '${value}' is not a valid color format`);
        }
      }
    });

    // If there are validation errors, throw them
    if (errors.length > 0) {
      throw new Error(`Invalid space-hub-card configuration:\n${errors.map((e) => `• ${e}`).join('\n')}`);
    }
  }

  public getCardSize(): number {
    const config = (this._config || {}) as SpaceHubConfig;
    const { header: headerHeight, tile: tileHeight } = this._rowSizes(config);
    const rowGap = 8;
    let pixelHeight = 24;

    const headers = Array.isArray(config.headers) ? config.headers : [];
    headers.forEach((header) => {
      if (!header || typeof header !== 'object') return;
      if (this._hasWeatherForCardSize(header.weather)) {
        pixelHeight += this._weatherHeightForCardSize(header.weather || {}, this._positiveNumber(config.tile_height) || 80) + rowGap;
      }
      if (this._hasMainForCardSize(header)) {
        pixelHeight += headerHeight + rowGap;
      }
    });

    const switchRows = Array.isArray(config.switch_rows)
      ? config.switch_rows.filter((row: any) => {
        const items = Array.isArray(row) ? row : (Array.isArray(row?.row) ? row.row : []);
        const cards = Array.isArray(row?.cards) ? row.cards : (Array.isArray(row?.extra_cards) ? row.extra_cards : []);
        return items.some((item: any) => item?.enabled !== false)
          || cards.length > 0 || !!row?.card || !!row?.extra_card;
      }).length
      : 0;
    pixelHeight += switchRows * (tileHeight + rowGap);

    const extraCards = Array.isArray(config.cards) ? config.cards.length : 0;
    pixelHeight += extraCards * 120;

    return Math.max(6, Math.ceil(pixelHeight / 50));
  }

  private _positiveNumber(value: unknown): number | undefined {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) && numberValue > 0 ? numberValue : undefined;
  }

  /** One room with its own devices, as opposed to a list of rooms. */
  private _isRoomCard(config: SpaceHubConfig): boolean {
    const rooms = (Array.isArray(config.headers) ? config.headers : [])
      .filter((header) => header && typeof header === 'object' && this._hasMainForCardSize(header));
    const hasContent = [config.switch_rows, config.cards].some((list) => Array.isArray(list) && list.length > 0);
    return rooms.length === 1 && hasContent;
  }

  /** Row heights and room icon size. A configured tile_height applies to every row. */
  private _rowSizes(config: SpaceHubConfig): { header: number; tile: number; icon: number } {
    const configured = this._positiveNumber(config.tile_height);
    const isRoomCard = this._isRoomCard(config);
    return {
      header: configured || (isRoomCard ? 68 : 60),
      tile: configured || 60,
      icon: isRoomCard ? 30 : 26,
    };
  }

  private _hasMainForCardSize(header: SpaceHubHeader): boolean {
    const main = header.main || {};
    return main.enabled !== false && !!(main && (
      main.main_name || (main as any).name || main.light_group_entity || (main as any).entity ||
      main.main_icon || (main as any).icon || main.temp_sensor || main.humidity_sensor ||
      (Array.isArray(main.chips) && main.chips.length)
    ));
  }

  private _hasWeatherForCardSize(weather?: HeaderWeather): boolean {
    return weather?.enabled !== false && !!(weather && (
      weather.name || (weather as any).main_name || weather.icon || (weather as any).main_icon ||
      weather.animated_icons !== undefined || weather.show_forecast !== undefined ||
      weather.icon_set || weather.icon_pack || weather.icon_base_path || weather.icon_map ||
      weather.forecast_slots || weather.forecast_fields || weather.forecast_graph_mode || weather.graph_horizontal_lines ||
      (Array.isArray(weather.forecast_sources) && weather.forecast_sources.length > 0) ||
      weather.height || weather.temp_size || weather.temperature_size || weather.icon_size || weather.graph_height ||
      weather.conditions_icon_scale ||
      weather.temperature_readout_icon_size ||
      weather.temperature_readout_icon_scale ||
      weather.temperature_icon_count || weather.metric_columns ||
      weather.entity || weather.temp_sensor || weather.temp_min_24h_sensor || weather.temp_max_24h_sensor ||
      weather.humidity_sensor ||
      weather.feels_like_sensor || weather.dewpoint_sensor ||
      weather.wind_speed_sensor || weather.wind_gust_sensor ||
      weather.wind_direction_sensor || weather.rain_state_sensor ||
      weather.rain_today_sensor || weather.rain_rate_sensor ||
      weather.uv_sensor || weather.solar_lux_sensor ||
      weather.pressure_sensor ||
      (Array.isArray(weather.chips) && weather.chips.length)
    ));
  }

  private _weatherHeightForCardSize(weather: HeaderWeather, tileHeight: number): number {
    const graphHeight = Math.max(82, Math.min(260, this._positiveNumber(weather.graph_height) || 118));
    const metricColumns = Math.max(1, Math.min(4, Math.round(this._positiveNumber(weather.metric_columns) || 3)));
    const metricCount = this._weatherMetricCountForCardSize(weather);
    const metricRows = metricCount > 0 ? Math.ceil(metricCount / metricColumns) : 0;
    const fields = this._weatherForecastFieldsForCardSize(weather);
    const combined = String(weather.forecast_graph_mode || '').toLowerCase() === 'combined';
    const graphCount = weather.show_forecast === false || !weather.entity
      ? 0
      : (combined ? Math.min(1, fields.size) : fields.size);
    // The condition icon strip (icon + 5px frame gap) sits above the temperature graph.
    const iconCountRaw = Number(weather.temperature_icon_count);
    const iconCount = Number.isFinite(iconCountRaw) ? Math.floor(iconCountRaw) : 8;
    const hasIconStrip = graphCount > 0 && (combined || fields.has('temperature')) && iconCount > 0;
    const iconStrip = hasIconStrip
      ? Math.max(8, Math.min(48, this._positiveNumber(weather.conditions_icon_size) || 15)) + 5
      : 0;
    // The combined graph with both series adds the shared legend row.
    const legendRow = graphCount > 0 && combined && fields.size > 1 ? CHART_LEGEND_PX : 0;
    const graphHeightEstimate = graphCount > 0
      ? (graphCount * (graphHeight + CHART_FRAME_CHROME_PX)) + iconStrip + legendRow + ((graphCount - 1) * 8)
      : 0;
    const dailyForecastHeight = graphCount > 0 ? 250 : 0;
    const contentHeightEstimate =
      96 +
      (metricRows * 40) +
      (metricRows > 1 ? (metricRows - 1) * 5 : 0) +
      graphHeightEstimate +
      dailyForecastHeight +
      32;

    return Math.max(contentHeightEstimate, tileHeight);
  }

  private _weatherMetricCountForCardSize(weather: HeaderWeather): number {
    if (Array.isArray(weather.metrics) && weather.metrics.length) {
      return weather.metrics.filter((metric) => {
        if (!metric) return false;
        return metric.type === 'rain'
          ? !!(metric.rain_state_sensor || metric.rain_rate_sensor)
          : !!metric.entity;
      }).length;
    }

    let count = [
      weather.wind_speed_sensor,
      weather.wind_gust_sensor,
      weather.temp_min_24h_sensor,
      weather.temp_max_24h_sensor,
      weather.uv_sensor,
      weather.solar_lux_sensor,
      weather.pressure_sensor,
    ].filter(Boolean).length;

    if (weather.rain_state_sensor || weather.rain_rate_sensor) count += 1;
    return count;
  }

  private _weatherForecastFieldsForCardSize(weather: HeaderWeather): Set<string> {
    const aliases: Record<string, string> = {
      temp: 'temperature',
      temperature: 'temperature',
      rain_chance: 'precipitation_probability',
      precipitation_probability: 'precipitation_probability',
      precip_probability: 'precipitation_probability',
      probability: 'precipitation_probability',
      pop: 'precipitation_probability',
    };
    const rawValues = Array.isArray(weather.forecast_fields)
      ? weather.forecast_fields
      : (typeof weather.forecast_fields === 'string' ? weather.forecast_fields.split(',') : ['temperature', 'precipitation_probability']);
    const fields = new Set<string>();
    rawValues.forEach((value) => {
      const field = aliases[String(value || '').trim().toLowerCase().replace(/[-\s]/g, '_')];
      if (field) fields.add(field);
    });
    return fields.size ? fields : new Set(['temperature', 'precipitation_probability']);
  }

  static styles: CSSResultGroup = [
    designTokens,
    familyStyles,
    componentStyles,
    chartStyles,
    tileStyles,
    baseStyles,
    chipStyles,
    animationStyles,
    mainTileStyles,
    weatherTileStyles,
    thermostatTileStyles,
    acTileStyles, // after the shared climate layout it adjusts
    switchTileStyles,
  ];

  protected render(): TemplateResult | typeof nothing {
    if (!this._config) return nothing;
    // Don't merge the full stub (it contains a default header).
    // Apply visual defaults but keep header(s) strictly from user config.
    const defaults = SpaceHubCard.getStubConfig();
    const userCfg = this._config || {} as SpaceHubConfig;

    // Build a rendering config that uses defaults for visuals only.
    const c: SpaceHubConfig = {
      chip_icon_size: userCfg.chip_icon_size ?? defaults.chip_icon_size,
      chip_font_size: userCfg.chip_font_size ?? defaults.chip_font_size,
      card_shadow_color: userCfg.card_shadow_color ?? defaults.card_shadow_color,
      card_shadow_intensity: userCfg.card_shadow_intensity ?? defaults.card_shadow_intensity,
      unavailable_pulse_color: userCfg.unavailable_pulse_color ?? defaults.unavailable_pulse_color,
      // Keep headers exactly as provided by user
      headers: Array.isArray(userCfg.headers) && userCfg.headers.length ? userCfg.headers : [],
      switch_rows: Array.isArray(userCfg.switch_rows) ? userCfg.switch_rows : [],
      cards: Array.isArray(userCfg.cards) ? userCfg.cards : [],
      tap_action: userCfg.tap_action,
      hold_action: userCfg.hold_action,
      double_tap_action: userCfg.double_tap_action,
    } as SpaceHubConfig;

    // Use the headers array directly
    const headers: SpaceHubHeader[] = Array.isArray(c.headers) && c.headers.length ? c.headers : [];

    const isRoomCard = this._isRoomCard(userCfg);
    const { header: headerH, tile: tileH, icon: defaultMainIcon } = this._rowSizes(userCfg);
    const chipIconSize = Number(c.chip_icon_size) || Number(defaults.chip_icon_size) || 14;
    const chipFont = Number(c.chip_font_size) || Number(defaults.chip_font_size) || 12;
    // Allow header-level override for main icon size (use first header if provided)
    const headerCfg: any = headers[0] || {};
    const headerMainIconSize = Number(headerCfg?.main_icon_size ?? headerCfg?.maicon_size);
    const mainIcon = Number.isFinite(headerMainIconSize) && headerMainIconSize > 0
      ? headerMainIconSize
      : (this._positiveNumber(userCfg.main_icon_size) || defaultMainIcon);
    const panelShadowColor = this._rgbaFromColor(c.card_shadow_color || defaults.card_shadow_color, c.card_shadow_intensity ?? defaults.card_shadow_intensity);
    const unavailColor = c.unavailable_pulse_color || defaults.unavailable_pulse_color || '#ff3b30';
    const unavailWeak = this._rgbaFromColor(unavailColor, 0.18);
    const unavailStrong = this._rgbaFromColor(unavailColor, 0.36);

    return html`
      <ha-card style=${`--panel-shadow-color:${panelShadowColor}; --unavail-weak:${unavailWeak}; --unavail-strong:${unavailStrong}`}>
        <div class="metrics" style=${`--tile-h:${tileH}px; --header-h:${headerH}px; --chip-icon-size:${chipIconSize}px; --main-icon-size:${mainIcon}px; --chip-font-size:${chipFont}px;`}>
          <div class=${isRoomCard ? 'root room-card' : 'root'}>
            ${headers.map((h, index) => this._renderHeaderRow(h, index, isRoomCard))}
            ${renderSwitchRows(this, c.switch_rows as any[])}
            ${Array.isArray(c.cards) && c.cards.length
              ? html`
                  <div class="extra-cards">
                    ${c.cards.map((card: any, index: number) =>
                      this._renderEmbeddedRowCard(card as LovelaceCardConfig, `standalone-card-${index}`)
                    )}
                  </div>
                `
              : nothing}
          </div>
        </div>
      </ha-card>
    `;
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has('hass')) {
      this._rowCardElements.forEach((card) => {
        if (card) card.hass = this.hass;
      });
      this._resumeTemplateSubscriptions();
      this._resumeWeatherForecastSubscriptions();
      this._syncPendingSwitches();
    }
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._resumeTemplateSubscriptions();
    this._resumeWeatherForecastSubscriptions();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._switchTemplateValues.forEach((entry) => this._disposeTemplateEntry(entry));
    this._weatherForecastValues.forEach((entry) => this._disposeWeatherForecastEntry(entry));
    this._clearAllPendingSwitches();
  }

  private _renderHeaderRow(h: SpaceHubHeader, index: number, isRoomCard: boolean): TemplateResult {
    const mainRaw: any = h.main || {};
    const weatherRaw: any = h.weather || {};
    const main: any = {
      entity: mainRaw.entity,
      tap_entity: mainRaw.tap_entity,
      hold_entity: mainRaw.hold_entity || mainRaw.tap_entity,
      glow_mode: mainRaw.glow_mode,
      light_group_entity: mainRaw.light_group_entity,
      name: mainRaw.main_name || mainRaw.name,
      icon: mainRaw.main_icon || mainRaw.icon,
      temp_sensor: mainRaw.temp_sensor,
      humidity_sensor: mainRaw.humidity_sensor,
      chips: Array.isArray(mainRaw.chips) ? mainRaw.chips : [],
      tap_action: mainRaw.tap_action,
      hold_action: mainRaw.hold_action,
      double_tap_action: mainRaw.double_tap_action,
      room_header: isRoomCard,
    };
    const forecastSources = this._weatherForecastSources(weatherRaw);
    const forecastSourceKey = `weather-${index}-forecast-source`;
    const selectedForecastEntity = this._getWeatherForecastSourceSelection(forecastSourceKey, forecastSources) || weatherRaw.entity;
    const weather: any = {
      entity: weatherRaw.entity,
      forecast_entity: selectedForecastEntity,
      selected_forecast_entity: selectedForecastEntity,
      forecast_sources: forecastSources,
      forecast_source_key: forecastSourceKey,
      name: weatherRaw.name || weatherRaw.main_name,
      icon: weatherRaw.icon || weatherRaw.main_icon,
      height: weatherRaw.height,
      temp_size: weatherRaw.temp_size,
      temperature_size: weatherRaw.temperature_size,
      icon_size: weatherRaw.icon_size,
      icon_offset_x: weatherRaw.icon_offset_x,
      icon_offset_y: weatherRaw.icon_offset_y,
      conditions_icon_size: weatherRaw.conditions_icon_size,
      conditions_icon_scale: weatherRaw.conditions_icon_scale,
      temperature_icon_count: weatherRaw.temperature_icon_count,
      temperature_readout_icon_size: weatherRaw.temperature_readout_icon_size,
      temperature_readout_icon_scale: weatherRaw.temperature_readout_icon_scale,
      daily_icon_size: weatherRaw.daily_icon_size,
      graph_height: weatherRaw.graph_height,
      graph_horizontal_lines: weatherRaw.graph_horizontal_lines,
      metric_columns: weatherRaw.metric_columns,
      icon_set: weatherRaw.icon_set,
      icon_pack: weatherRaw.icon_pack,
      icon_base_path: weatherRaw.icon_base_path,
      icon_extension: weatherRaw.icon_extension,
      icon_map: weatherRaw.icon_map,
      animated_icons: weatherRaw.animated_icons,
      show_forecast: weatherRaw.show_forecast,
      sync_graphs: weatherRaw.sync_graphs,
      stale_minutes: weatherRaw.stale_minutes,
      rain_rate_threshold: weatherRaw.rain_rate_threshold,
      forecast_slots: weatherRaw.forecast_slots,
      forecast_fields: weatherRaw.forecast_fields,
      forecast_graph_mode: weatherRaw.forecast_graph_mode,
      forecast_graph_key: `weather-${index}-${selectedForecastEntity || 'default'}`,
      temp_sensor: weatherRaw.temp_sensor,
      temp_min_24h_sensor: weatherRaw.temp_min_24h_sensor,
      temp_max_24h_sensor: weatherRaw.temp_max_24h_sensor,
      humidity_sensor: weatherRaw.humidity_sensor,
      feels_like_sensor: weatherRaw.feels_like_sensor,
      dewpoint_sensor: weatherRaw.dewpoint_sensor,
      wind_speed_sensor: weatherRaw.wind_speed_sensor,
      wind_gust_sensor: weatherRaw.wind_gust_sensor,
      wind_direction_sensor: weatherRaw.wind_direction_sensor,
      rain_state_sensor: weatherRaw.rain_state_sensor,
      rain_today_sensor: weatherRaw.rain_today_sensor,
      rain_rate_sensor: weatherRaw.rain_rate_sensor,
      uv_sensor: weatherRaw.uv_sensor,
      solar_lux_sensor: weatherRaw.solar_lux_sensor,
      pressure_sensor: weatherRaw.pressure_sensor,
      metrics: Array.isArray(weatherRaw.metrics) ? weatherRaw.metrics : undefined,
      chips: Array.isArray(weatherRaw.chips) ? weatherRaw.chips : [],
      tap_action: weatherRaw.tap_action,
      hold_action: weatherRaw.hold_action,
      double_tap_action: weatherRaw.double_tap_action,
      forecast: weatherRaw.show_forecast === false ? [] : this._getWeatherForecast(selectedForecastEntity, 'hourly'),
      daily_forecast: weatherRaw.show_forecast === false ? [] : this._getWeatherForecast(selectedForecastEntity, 'daily'),
    };
    const ac = h.ac || {} as any;
    const thermostat = h.thermostat || {} as any;
    const initialShowAC = ac?.enabled !== false && !!ac?.entity;
    const initialShowThermostat = thermostat?.enabled !== false && !!thermostat?.entity;
    // Determine whether a main is explicitly defined (avoid injecting defaults)
    const hasMain = mainRaw.enabled !== false && !!(mainRaw && (mainRaw.main_name || mainRaw.name || mainRaw.light_group_entity || mainRaw.entity || mainRaw.main_icon || mainRaw.icon || mainRaw.temp_sensor || mainRaw.humidity_sensor || (Array.isArray(mainRaw.chips) && mainRaw.chips.length)));
    const hasWeather = weatherRaw.enabled !== false && !!(weatherRaw && (
      weatherRaw.name || weatherRaw.main_name || weatherRaw.icon || weatherRaw.main_icon ||
      weatherRaw.animated_icons !== undefined || weatherRaw.show_forecast !== undefined ||
      weatherRaw.icon_set || weatherRaw.icon_pack || weatherRaw.icon_base_path || weatherRaw.icon_map ||
      weatherRaw.forecast_slots || weatherRaw.forecast_fields || weatherRaw.forecast_graph_mode || weatherRaw.graph_horizontal_lines ||
      (Array.isArray(weatherRaw.forecast_sources) && weatherRaw.forecast_sources.length > 0) ||
      weatherRaw.height || weatherRaw.temp_size || weatherRaw.temperature_size || weatherRaw.icon_size || weatherRaw.graph_height ||
      weatherRaw.conditions_icon_scale ||
      weatherRaw.temperature_readout_icon_size ||
      weatherRaw.temperature_readout_icon_scale ||
      weatherRaw.temperature_icon_count || weatherRaw.metric_columns ||
      weatherRaw.entity || weatherRaw.temp_sensor || weatherRaw.temp_min_24h_sensor || weatherRaw.temp_max_24h_sensor ||
      weatherRaw.humidity_sensor ||
      weatherRaw.feels_like_sensor || weatherRaw.dewpoint_sensor ||
      weatherRaw.wind_speed_sensor || weatherRaw.wind_gust_sensor ||
      weatherRaw.wind_direction_sensor || weatherRaw.rain_state_sensor ||
      weatherRaw.rain_today_sensor || weatherRaw.rain_rate_sensor ||
      weatherRaw.uv_sensor || weatherRaw.solar_lux_sensor ||
      weatherRaw.pressure_sensor ||
      (Array.isArray(weatherRaw.chips) && weatherRaw.chips.length)
    ));

    // AC/Thermostat must be defined only inside a `main` block. If they exist
    // outside of main, ignore them and warn the user in the console.
    const showAC = hasMain && initialShowAC;
    const showThermostat = hasMain && initialShowThermostat;

    if (!hasMain && (initialShowAC || initialShowThermostat)) {
      // eslint-disable-next-line no-console
      console.warn('space-hub-card: header contains `ac`/`thermostat` outside of `main` — ignoring per configured rules.');
    }

    const climateTiles = Number(showAC) + Number(showThermostat);
    const cls = `header-row${['', ' main-plus-one', ' main-plus-two'][climateTiles]}${isRoomCard ? ' room-header' : ''}`;

    return html`
      ${hasWeather ? html`
        <div class="header-row weather-row">
          ${renderWeatherTile(this, weather as any)}
        </div>
      ` : nothing}
      ${hasMain ? html`<div class=${cls}>
        ${hasMain ? renderMainTile(this, main as any) : nothing}
        ${showAC ? renderACTile(this, ac as any) : nothing}
        ${showThermostat ? renderThermostatTile(this, thermostat as any) : nothing}
      </div>` : nothing}
    `;
  }

  // Renders an arbitrary Lovelace card beneath a switch row, reusing helpers for creation.
  public _renderEmbeddedRowCard(cardConfig: LovelaceCardConfig, key: string): TemplateResult | typeof nothing {
    if (!cardConfig || typeof cardConfig !== 'object') return nothing;

    const cachedConfig = this._rowCardConfigs.get(key);
    if (cachedConfig !== cardConfig) {
      this._rowCardElements.delete(key);
      this._rowCardPromises.delete(key);
    }
    this._rowCardConfigs.set(key, cardConfig);

    const existing = this._rowCardElements.get(key);
    if (existing) {
      existing.hass = this.hass;
      return html`<div class="embedded-card">${existing}</div>`;
    }

    const cardPromise = this._createRowCardElement(key, cardConfig).then((card) => {
      card.hass = this.hass;
      return html`${card}`;
    }).catch((err) => {
      const message = err instanceof Error ? err.message : String(err);
      const errorCard = this._createErrorCard(message, cardConfig);
      errorCard.hass = this.hass;
      return html`${errorCard}`;
    });

    return html`<div class="embedded-card">${until(cardPromise, nothing)}</div>`;
  }

  // Creates or reuses a cached Lovelace card element for embedded usage.
  private async _createRowCardElement(key: string, cardConfig: LovelaceCardConfig): Promise<LovelaceCard> {
    const existingPromise = this._rowCardPromises.get(key);
    if (existingPromise) return existingPromise;

    const creation: Promise<LovelaceCard> = (async () => {
      const helpers = await this._getCardHelpers();
      let card: LovelaceCard;
      try {
        if (helpers?.createCardElement) {
          card = await helpers.createCardElement(cardConfig);
        } else {
          card = createThing(cardConfig) as LovelaceCard;
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        card = this._createErrorCard(message, cardConfig);
      }

      card.addEventListener('ll-rebuild', (ev: Event) => {
        ev.stopPropagation();
        // A replaced child can finish loading or emit rebuild after its config
        // changed. It must never invalidate the replacement occupying this key.
        if (this._rowCardElements.get(key) !== card) return;
        this._rowCardElements.delete(key);
        this._rowCardPromises.delete(key);
        const cfg = this._rowCardConfigs.get(key) || cardConfig;
        this._createRowCardElement(key, cfg).then(() => this.requestUpdate());
      });

      return card;
    })().then((card) => {
      if (this._rowCardPromises.get(key) === creation && this._rowCardConfigs.get(key) === cardConfig) {
        this._rowCardElements.set(key, card);
        this._rowCardPromises.delete(key);
      }
      return card;
    });

    this._rowCardPromises.set(key, creation);
    return creation;
  }

  private _createErrorCard(message: string, cardConfig: LovelaceCardConfig): LovelaceCard {
    try {
      const errCard = document.createElement('hui-error-card') as LovelaceCard;
      errCard.setConfig({ type: 'error', error: message, origConfig: cardConfig });
      return errCard;
    } catch (_e) {
      return createThing({
        type: 'hui-error-card',
        error: message,
        origConfig: cardConfig,
      }) as LovelaceCard;
    }
  }

  private async _getCardHelpers(): Promise<any> {
    if (!this._helpersPromise) {
      const loader = (window as any).loadCardHelpers;
      this._helpersPromise = typeof loader === 'function'
        ? loader()
        : Promise.resolve(undefined);
    }
    return this._helpersPromise;
  }

  private _clearRowCardCache(): void {
    this._rowCardElements.clear();
    this._rowCardConfigs.clear();
    this._rowCardPromises.clear();
  }

  private _dispatchNativeAction(action: string, config: SpaceHubActionEnvelope): void {
    const event = new Event('hass-action', {
      bubbles: true,
      composed: true,
    }) as Event & { detail?: { action: string; config: SpaceHubActionEnvelope } };
    event.detail = { action, config };
    this.dispatchEvent(event);
  }

  private _withActionOverrides(base: SpaceHubActionEnvelope, overrides?: Record<string, unknown>): SpaceHubActionEnvelope {
    const merged: SpaceHubActionEnvelope = { ...base };

    if (typeof overrides?.entity === 'string' && overrides.entity) {
      merged.entity = overrides.entity;
    }

    const tapAction = normalizeActionConfig(overrides?.tap_action);
    if (tapAction) merged.tap_action = tapAction;

    const holdAction = normalizeActionConfig(overrides?.hold_action);
    if (holdAction) merged.hold_action = holdAction;

    const doubleTapAction = normalizeActionConfig(overrides?.double_tap_action);
    if (doubleTapAction) merged.double_tap_action = doubleTapAction;

    return merged;
  }

  private _dispatchActionEnvelope(action: string, config: SpaceHubActionEnvelope): void {
    const selected = action === 'double_tap'
      ? config.double_tap_action
      : (action === 'hold' ? config.hold_action : config.tap_action);
    if (!selected) return;
    this._dispatchNativeAction(action, config);
  }

  private _selectedAction(action: string, config: SpaceHubActionEnvelope): SpaceHubActionConfig | undefined {
    return action === 'double_tap'
      ? config.double_tap_action
      : (action === 'hold' ? config.hold_action : config.tap_action);
  }

  private _isLockSwitch(type?: unknown, entityId?: string | null): boolean {
    return String(type || '').toLowerCase() === 'lock' || !!entityId?.startsWith('lock.');
  }

  private _buildDefaultSwitchTapAction(
    entityId: string | undefined,
    type: unknown,
    confirmation: ReturnType<typeof normalizeConfirmation>
  ): SpaceHubActionConfig | undefined {
    if (!entityId) return undefined;
    if (this._isLockSwitch(type, entityId)) {
      const state = (this.hass?.states?.[entityId]?.state || '').toLowerCase();
      return {
        action: 'perform-action',
        perform_action: state === 'unlocked' ? 'lock.lock' : 'lock.unlock',
        target: { entity_id: entityId },
        confirmation,
      };
    }

    return { action: 'toggle', confirmation };
  }

  private _applySwitchTapConfirmation(
    config: SpaceHubActionEnvelope,
    confirmation: ReturnType<typeof normalizeConfirmation>
  ): SpaceHubActionEnvelope {
    if (confirmation === undefined || !config.tap_action) return config;
    const tapConfirmation = normalizeConfirmation(config.tap_action.confirmation);
    if (tapConfirmation !== undefined) return config;

    return {
      ...config,
      tap_action: {
        ...config.tap_action,
        confirmation,
      },
    };
  }

  private _entityState(entityId: string): string {
    const state = this.hass?.states?.[entityId]?.state;
    return state === undefined || state === null ? '' : String(state);
  }

  private _targetContainsEntity(target: unknown, entityId: string): boolean {
    if (!target || typeof target !== 'object') return false;
    const raw = (target as { entity_id?: unknown }).entity_id;
    if (Array.isArray(raw)) return raw.includes(entityId);
    return raw === entityId;
  }

  private _actionCanChangeSwitchEntity(
    action: string,
    entityId: string | undefined,
    config: SpaceHubActionEnvelope
  ): boolean {
    if (!entityId || action === 'hold') return false;
    const selected = this._selectedAction(action, config);
    if (!selected) return false;

    if (selected.action === 'toggle') {
      return config.entity === entityId;
    }

    if (selected.action === 'perform-action') {
      return this._targetContainsEntity(selected.target, entityId)
        || this._targetContainsEntity(selected.data, entityId);
    }

    return false;
  }

  private _setPendingSwitchVisible(entityId: string, visible: boolean): void {
    const currentlyVisible = this._visiblePendingSwitches.has(entityId);
    if (currentlyVisible === visible) return;

    const next = new Set(this._visiblePendingSwitches);
    if (visible) {
      next.add(entityId);
    } else {
      next.delete(entityId);
    }
    this._visiblePendingSwitches = next;
  }

  private _clearPendingSwitch(entityId: string): void {
    const entry = this._pendingSwitches.get(entityId);
    if (!entry) {
      this._setPendingSwitchVisible(entityId, false);
      return;
    }

    if (entry.showTimer !== undefined) window.clearTimeout(entry.showTimer);
    if (entry.timeoutTimer !== undefined) window.clearTimeout(entry.timeoutTimer);
    this._pendingSwitches.delete(entityId);
    this._setPendingSwitchVisible(entityId, false);
  }

  private _clearAllPendingSwitches(): void {
    [...this._pendingSwitches.keys()].forEach((entityId) => this._clearPendingSwitch(entityId));
  }

  private _trackPendingSwitch(entityId: string | undefined, action: string, config: SpaceHubActionEnvelope): void {
    if (!entityId || !this.hass || !this._actionCanChangeSwitchEntity(action, entityId, config)) return;

    this._clearPendingSwitch(entityId);

    const initialState = this._entityState(entityId);
    const entry: SwitchPendingEntry = { initialState };

    entry.showTimer = window.setTimeout(() => {
      const current = this._entityState(entityId);
      if (current !== initialState) {
        this._clearPendingSwitch(entityId);
        return;
      }
      this._setPendingSwitchVisible(entityId, true);
    }, this._switchPendingDelayMs);

    entry.timeoutTimer = window.setTimeout(() => {
      this._clearPendingSwitch(entityId);
    }, this._switchPendingTimeoutMs);

    this._pendingSwitches.set(entityId, entry);
  }

  private _syncPendingSwitches(): void {
    this._pendingSwitches.forEach((entry, entityId) => {
      if (this._entityState(entityId) !== entry.initialState) {
        this._clearPendingSwitch(entityId);
      }
    });
  }

  private _onMainAction(ev: CustomEvent, tileCfg?: any, tap?: string, hold?: string, lightGroup?: string): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const defaultToggleTarget = lightGroup || tap;
    const defaultMoreInfoTarget = hold || tap || lightGroup;
    const baseConfig: SpaceHubActionEnvelope = {
      entity: defaultToggleTarget,
      tap_action: defaultToggleTarget ? { action: 'toggle' } : undefined,
      hold_action: defaultMoreInfoTarget ? { action: 'more-info', entity: defaultMoreInfoTarget } : undefined,
    };
    const overrides = hasActionOverride(tileCfg)
      ? tileCfg as Record<string, unknown>
      : (hasActionOverride(this._config) ? this._config as unknown as Record<string, unknown> : undefined);
    this._dispatchActionEnvelope(action, this._withActionOverrides(baseConfig, overrides));
  }

  private _onWeatherAction(ev: CustomEvent, weather?: any): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const defaultEntity = weather?.entity || weather?.temp_sensor || weather?.humidity_sensor;
    const baseConfig: SpaceHubActionEnvelope = {
      entity: defaultEntity,
      tap_action: defaultEntity ? { action: 'more-info', entity: defaultEntity } : undefined,
      hold_action: defaultEntity ? { action: 'more-info', entity: defaultEntity } : undefined,
    };
    this._dispatchActionEnvelope(action, this._withActionOverrides(baseConfig, weather as Record<string, unknown>));
  }

  private _onWeatherMetricAction(ev: CustomEvent, metric?: any): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const defaultEntity = metric?.entity || metric?.stateEntity;
    const baseConfig: SpaceHubActionEnvelope = {
      entity: defaultEntity,
      tap_action: defaultEntity ? { action: 'more-info', entity: defaultEntity } : undefined,
      hold_action: defaultEntity ? { action: 'more-info', entity: defaultEntity } : undefined,
    };
    this._dispatchActionEnvelope(action, this._withActionOverrides(baseConfig, metric as Record<string, unknown>));
  }

  private _onACAction(ev: CustomEvent, ac?: any): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const entity = ac?.entity;
    if (!entity) return;

    const mode = (this.hass?.states?.[entity]?.state || '').toLowerCase();
    const active = !!mode && mode !== 'off';
    const baseConfig: SpaceHubActionEnvelope = {
      entity,
      tap_action: {
        action: 'perform-action',
        perform_action: active ? 'climate.turn_off' : 'climate.turn_on',
        target: { entity_id: entity },
      },
      hold_action: { action: 'more-info', entity },
    };
    this._dispatchActionEnvelope(action, this._withActionOverrides(baseConfig, ac as Record<string, unknown>));
  }

  private _onThermostatAction(ev: CustomEvent, thermostat?: any): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const entity = thermostat?.entity;
    if (!entity) return;

    const mode = (this.hass?.states?.[entity]?.state || '').toLowerCase();
    const nextMode = mode === 'off' ? 'heat' : 'off';
    const baseConfig: SpaceHubActionEnvelope = {
      entity,
      tap_action: {
        action: 'perform-action',
        perform_action: 'climate.set_hvac_mode',
        target: { entity_id: entity },
        data: { hvac_mode: nextMode },
      },
      hold_action: { action: 'more-info', entity },
    };
    this._dispatchActionEnvelope(action, this._withActionOverrides(baseConfig, thermostat as Record<string, unknown>));
  }

  private _onSwitchAction(ev: CustomEvent, sw?: any): void {
    ev.stopPropagation();

    const action = (ev.detail && (ev.detail as any).action) || 'tap';
    const entity = typeof sw?.entity === 'string' ? sw.entity : undefined;
    const holdEntity = typeof sw?.hold_entity === 'string' ? sw.hold_entity : entity;
    const confirmation = normalizeConfirmation(sw?.confirmation);
    const baseTapAction = this._buildDefaultSwitchTapAction(entity, sw?.type, confirmation);
    const baseConfig: SpaceHubActionEnvelope = {
      entity,
      tap_action: baseTapAction,
      hold_action: holdEntity ? { action: 'more-info', entity: holdEntity } : undefined,
      double_tap_action: entity ? { action: 'toggle' } : undefined,
    };
    const mergedConfig = this._withActionOverrides(baseConfig, sw as Record<string, unknown>);
    const finalConfig = this._applySwitchTapConfirmation(mergedConfig, confirmation);
    const selected = this._selectedAction(action, finalConfig);
    if (!selected || selected.action === 'none') return;

    // HA owns confirmation and exemptions for every tile type. Do not start
    // optimistic feedback while a native dialog may still be awaiting consent.
    const prompt = normalizeConfirmation(selected.confirmation);
    const exempt = typeof prompt === 'object'
      && prompt.exemptions?.some((entry) => entry.user === this.hass?.user?.id);
    if (!prompt || exempt) this._trackPendingSwitch(entity, action, finalConfig);
    this._dispatchActionEnvelope(action, finalConfig);
  }

  public _resolveSwitchTemplates(sw: unknown): Array<{ template: string; value: string }> {
    const templates = this._extractTemplatesFromSwitch(sw);
    if (!templates.length) return [];
    return templates.map((tpl) => ({ template: tpl, value: this._getTemplateDisplayValue(tpl) }));
  }

  private _extractTemplatesFromSwitch(sw: unknown): string[] {
    if (!sw || typeof sw !== 'object') return [];
    const cfg = sw as Record<string, unknown>;
    const lookup = (...keys: string[]): unknown => {
      for (const key of keys) {
        if (key in cfg) return cfg[key];
      }
      return undefined;
    };
    const raw = lookup(
      'info_templates', 'infoTemplates', 'info-templates',
      'info_template', 'infoTemplate', 'info-template',
      'top_right_templates', 'topRightTemplates', 'top-right-templates',
      'top_right_template', 'topRightTemplate', 'top-right-template'
    );
    if (raw === undefined || raw === null) return [];
    const list = Array.isArray(raw) ? raw : [raw];
    const templates: string[] = [];
    list.some((entry: any) => {
      let tpl: string | undefined;
      if (typeof entry === 'string') {
        tpl = entry;
      } else if (entry && typeof entry === 'object') {
        tpl = entry.template || entry.value || entry.value_template || entry.text;
      }
      const normalized = typeof tpl === 'string' ? tpl.trim() : '';
      if (normalized) templates.push(normalized);
      return templates.length >= 2;
    });
    return templates.slice(0, 2);
  }

  private _syncTemplateEntries(rows?: unknown[]): void {
    const needed = this._collectTemplatesFromRows(rows);
    if (!needed.size && !this._switchTemplateValues.size) return;
    // Drop any entries that are no longer referenced
    const remove: string[] = [];
    this._switchTemplateValues.forEach((_entry, tpl) => {
      if (!needed.has(tpl)) remove.push(tpl);
    });
    remove.forEach((tpl) => {
      const entry = this._switchTemplateValues.get(tpl);
      if (entry) this._disposeTemplateEntry(entry);
      this._switchTemplateValues.delete(tpl);
    });
    // Ensure new templates are tracked
    needed.forEach((tpl) => this._ensureTemplateEntry(tpl));
  }

  private _collectTemplatesFromRows(rows?: unknown[]): Set<string> {
    const templates = new Set<string>();
    if (!Array.isArray(rows)) return templates;
    rows.forEach((row: any) => {
      const items = Array.isArray(row) ? row : (Array.isArray(row?.row) ? row.row : []);
      if (!Array.isArray(items)) return;
      items.forEach((sw: any) => {
        this._extractTemplatesFromSwitch(sw).forEach((tpl) => templates.add(tpl));
      });
    });
    return templates;
  }

  private _ensureTemplateEntry(template: string): SwitchTemplateEntry | undefined {
    const key = (template || '').trim();
    if (!key) return undefined;
    let entry = this._switchTemplateValues.get(key);
    if (!entry) {
      entry = { value: '', ready: false };
      this._switchTemplateValues.set(key, entry);
    }
    this._startTemplateSubscription(key, entry);
    return entry;
  }

  private _getTemplateDisplayValue(template: string): string {
    const entry = this._ensureTemplateEntry(template);
    if (!entry) return '';
    if (entry.error) return '!';
    if (!entry.ready) return '…';
    return entry.value ?? '';
  }

  private _startTemplateSubscription(template: string, entry: SwitchTemplateEntry): void {
    if (!this.hass?.connection || entry.unsub || entry.pending) return;
    entry.pending = true;
    this.hass.connection.subscribeMessage<{ result?: unknown }>(
      (payload) => {
        entry.ready = true;
        entry.error = undefined;
        const nextValue = (payload && typeof payload === 'object' && 'result' in payload)
          ? (payload as any).result
          : payload;
        entry.value = nextValue !== undefined && nextValue !== null ? String(nextValue) : '';
        this.requestUpdate();
      },
      { type: 'render_template', template },
      { resubscribe: true },
    ).then((unsub) => {
      entry.unsub = unsub;
    }).catch((err) => {
      entry.ready = true;
      entry.error = err?.message || 'error';
      entry.unsub = undefined;
      // eslint-disable-next-line no-console
      console.warn(`[space-hub-card] Template subscription failed for "${template}":`, err);
      this.requestUpdate();
    }).finally(() => {
      entry.pending = false;
    });
  }

  private _disposeTemplateEntry(entry: SwitchTemplateEntry): void {
    if (entry.unsub) {
      try { entry.unsub(); } catch (e) { /* no-op */ }
      entry.unsub = undefined;
    }
    entry.pending = false;
  }

  private _resumeTemplateSubscriptions(): void {
    if (!this.hass) return;
    this._switchTemplateValues.forEach((entry, template) => this._startTemplateSubscription(template, entry));
  }

  private _normalizeForecastType(value: unknown): string {
    const type = String(value || 'hourly');
    return type === 'daily' ? 'daily' : 'hourly';
  }

  private _weatherForecastSources(weather: any): WeatherForecastSource[] {
    const sources: WeatherForecastSource[] = [];
    const addSource = (raw: unknown, fallbackName?: unknown) => {
      let entity = '';
      let name = '';
      if (typeof raw === 'string') {
        entity = raw.trim();
      } else if (raw && typeof raw === 'object') {
        const record = raw as { entity?: unknown; name?: unknown };
        entity = typeof record.entity === 'string' ? record.entity.trim() : '';
        name = typeof record.name === 'string' ? record.name.trim() : '';
      }
      if (!entity || sources.some((source) => source.entity === entity)) return;
      const fallback = typeof fallbackName === 'string' ? fallbackName.trim() : '';
      sources.push({ entity, name: name || fallback || undefined });
    };

    addSource(weather?.entity, weather?.name || weather?.main_name);
    if (Array.isArray(weather?.forecast_sources)) {
      weather.forecast_sources.forEach((source: unknown) => addSource(source));
    }
    return sources;
  }

  public _getWeatherForecastSourceSelection(key: string | undefined, sources: WeatherForecastSource[]): string | undefined {
    if (!sources.length) return undefined;
    const selected = key ? this._weatherForecastSourceSelections.get(key) : undefined;
    return selected && sources.some((source) => source.entity === selected)
      ? selected
      : sources[0].entity;
  }

  public _setWeatherForecastSourceSelection(key: string | undefined, entityId: string | undefined): void {
    if (!key || !entityId) return;
    if (this._weatherForecastSourceSelections.get(key) === entityId) return;
    const next = new Map(this._weatherForecastSourceSelections);
    next.set(key, entityId);
    this._weatherForecastSourceSelections = next;
  }

  private _weatherForecastKey(entityId: string | undefined, forecastType?: unknown): string {
    const entity = typeof entityId === 'string' ? entityId.trim() : '';
    if (!entity) return '';
    return `${entity}|${this._normalizeForecastType(forecastType)}`;
  }

  private _collectWeatherForecastKeys(headers?: unknown[]): Set<string> {
    const keys = new Set<string>();
    if (!Array.isArray(headers)) return keys;
    headers.forEach((header: any) => {
      const weather = header?.weather;
      if (!weather || weather.show_forecast === false) return;
      this._weatherForecastSources(weather).forEach((source) => {
        const key = this._weatherForecastKey(source.entity, 'hourly');
        if (key) keys.add(key);
        const dailyKey = this._weatherForecastKey(source.entity, 'daily');
        if (dailyKey) keys.add(dailyKey);
      });
    });
    return keys;
  }

  private _syncWeatherForecastEntries(headers?: unknown[]): void {
    const needed = this._collectWeatherForecastKeys(headers);
    const remove: string[] = [];
    this._weatherForecastValues.forEach((_entry, key) => {
      if (!needed.has(key)) remove.push(key);
    });
    remove.forEach((key) => {
      const entry = this._weatherForecastValues.get(key);
      if (entry) this._disposeWeatherForecastEntry(entry);
      this._weatherForecastValues.delete(key);
    });
    needed.forEach((key) => this._ensureWeatherForecastEntry(key));
  }

  private _ensureWeatherForecastEntry(key: string): WeatherForecastEntry | undefined {
    const normalized = (key || '').trim();
    if (!normalized) return undefined;
    let entry = this._weatherForecastValues.get(normalized);
    if (!entry) {
      entry = { forecast: [], ready: false };
      this._weatherForecastValues.set(normalized, entry);
    }
    this._startWeatherForecastSubscription(normalized, entry);
    return entry;
  }

  private _getWeatherForecast(entityId: string | undefined, forecastType?: unknown): unknown[] {
    const key = this._weatherForecastKey(entityId, forecastType);
    if (!key) return [];
    const entry = this._ensureWeatherForecastEntry(key);
    if (!entry || !Array.isArray(entry.forecast)) return [];
    return entry.forecast;
  }

  private _extractForecast(payload: unknown): unknown[] {
    if (!payload || typeof payload !== 'object') return [];
    const record = payload as any;
    if (Array.isArray(record.forecast)) return record.forecast;
    if (Array.isArray(record.event?.forecast)) return record.event.forecast;
    if (Array.isArray(record.result?.forecast)) return record.result.forecast;
    return [];
  }

  private _startWeatherForecastSubscription(key: string, entry: WeatherForecastEntry): void {
    if (!this.hass?.connection || entry.unsub || entry.pending) return;
    const [entityId, forecastTypeRaw] = key.split('|');
    const forecastType = this._normalizeForecastType(forecastTypeRaw);
    if (!entityId) return;

    entry.pending = true;
    this.hass.connection.subscribeMessage<unknown>(
      (payload) => {
        entry.ready = true;
        entry.error = undefined;
        entry.forecast = this._extractForecast(payload);
        this.requestUpdate();
      },
      {
        type: 'weather/subscribe_forecast',
        entity_id: entityId,
        forecast_type: forecastType,
      },
      { resubscribe: true },
    ).then((unsub) => {
      entry.unsub = unsub;
    }).catch((err) => {
      entry.ready = true;
      entry.error = err?.message || 'error';
      entry.unsub = undefined;
      // eslint-disable-next-line no-console
      console.warn(`[space-hub-card] Weather forecast subscription failed for "${key}":`, err);
      this.requestUpdate();
    }).finally(() => {
      entry.pending = false;
    });
  }

  private _disposeWeatherForecastEntry(entry: WeatherForecastEntry): void {
    if (entry.unsub) {
      try { entry.unsub(); } catch (_err) { /* noop */ }
    }
    entry.unsub = undefined;
    entry.pending = false;
  }

  private _resumeWeatherForecastSubscriptions(): void {
    if (!this.hass) return;
    this._weatherForecastValues.forEach((entry, key) => this._startWeatherForecastSubscription(key, entry));
  }

  private _fmt2(entityId: string | undefined, digits: number, suffix: string): string {
    if (!entityId || !this.hass) return '—' + (suffix || '');
    const st = this.hass.states[entityId];
    if (!st || st.state === '' || st.state === 'unknown' || st.state === 'unavailable') return '—' + (suffix || '');
    // HA profile language and number format; callers pass the quantity's precision.
    const value = isAvailableValue(st.state) ? formatHassNumber(this.hass, st.state, { digits }) : String(st.state);
    return value + (suffix || '');
  }

  private _fmtNumber(v: any, digits: number): string {
    if (v === undefined || v === null || v === '' || v === 'unknown' || v === 'unavailable') return '—';
    return isAvailableValue(v) ? formatHassNumber(this.hass, v, { digits }) : String(v);
  }

  private _acChip(mode: string): { icon: string } {
    if (!mode || mode === 'off') return { icon: 'mdi:power' };
    if (mode.includes('cool')) return { icon: 'mdi:snowflake' };
    if (mode.includes('heat')) return { icon: 'mdi:fire' };
    if (mode.includes('dry')) return { icon: 'mdi:water-percent' };
    if (mode.includes('fan')) return { icon: 'mdi:fan' };
    if (mode.includes('auto')) return { icon: 'mdi:autorenew' };
    return { icon: 'mdi:air-conditioner' };
  }

  private _openMoreInfo(entityId?: string | null): void {
    if (!entityId) return;
    showEntityMoreInfo(this, entityId);
  }

  private _acToggle(entityId?: string | null): void {
    if (!entityId || !this.hass) return;
    const st = this.hass.states[entityId];
    const mode = (st?.state || '').toLowerCase();
    const on = !!mode && mode !== 'off';
    this.hass.callService('climate', on ? 'turn_off' : 'turn_on', { entity_id: entityId });
  }

  private _thermostatToggle(entityId?: string | null): void {
    if (!entityId || !this.hass) return;
    const st = this.hass.states[entityId];
    const mode = (st?.state || '').toLowerCase();
    const next = (mode === 'off') ? 'heat' : 'off';
    this.hass.callService('climate', 'set_hvac_mode', { entity_id: entityId, hvac_mode: next });
  }

  private _toggleGeneric(entityId?: string | null): void {
    if (!entityId || !this.hass) return;
    const domain = entityId.split('.')[0];
    const svc = (domain === 'switch' || domain === 'light') ? `${domain}.toggle` : 'homeassistant.toggle';
    const [d, s] = svc.split('.');
    this.hass.callService(d, s, { entity_id: entityId });
  }

  private _isOn(entityId?: string | null): boolean {
    if (!entityId || !this.hass) return false;
    const st = this.hass.states[entityId];
    return (st?.state || '').toLowerCase() === 'on';
  }

  public _isSwitchActive(entityId?: string | null, type?: string): boolean {
    if (!entityId || !this.hass) return false;
    const st = this.hass.states[entityId];
    if (this._isLockSwitch(type, entityId)) {
      return (st?.state || '').toLowerCase() === 'unlocked';
    }
    return (st?.state || '').toLowerCase() === 'on';
  }

  public _isSwitchPending(entityId?: string | null): boolean {
    if (!entityId) return false;
    return this._visiblePendingSwitches.has(entityId)
      || (entityId.startsWith('lock.') && isLockTransition(this._entityState(entityId)));
  }

  private _rgbaFromColor(color: string | undefined, alpha = 0.5): string {
    const a = Math.max(0, Math.min(1, Number(alpha) || 0));
    if (!color || typeof color !== 'string') return `rgba(0,0,0,${a})`;
    const c = color.trim();
    if (c.startsWith('rgba(') || c.startsWith('rgb(') || c.startsWith('hsl(') || c.startsWith('var(')) return c;
    const hex = c.replace('#', '');
    const to255 = (h: string) => parseInt(h, 16);
    if (hex.length === 3) {
      const r = to255(hex[0] + hex[0]), g = to255(hex[1] + hex[1]), b = to255(hex[2] + hex[2]);
      return `rgba(${r},${g},${b},${a})`;
    }
    if (hex.length >= 6) {
      const r = to255(hex.slice(0,2)), g = to255(hex.slice(2,4)), b = to255(hex.slice(4,6));
      return `rgba(${r},${g},${b},${a})`;
    }
    return `rgba(0,0,0,${a})`;
  }

}

// Card registration (HA UI shows in list)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare global { interface Window { customCards?: any[] } }
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'space-hub-card',
  name: 'Space Hub Card',
  description: 'Space control hub card',
  preview: false,
  version: CARD_VERSION,
});

// Fancy console banner (logs once)
try {
  const w = window as any;
  if (!w.__SPACE_HUB_CARD_LOGGED__) {
    const l1 = 'background:#3f51b5;color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;font-weight:700';
    const l2 = 'background:#e0e0e0;color:#111;padding:2px 6px;border-radius:0 4px 4px 0;';
    // eslint-disable-next-line no-console
    console.info(`%c🚀 Space hub card%c v${CARD_VERSION}`, l1, l2);
    w.__SPACE_HUB_CARD_LOGGED__ = true;
  }
} catch (e) { /* no-op */ }

export default SpaceHubCard;
