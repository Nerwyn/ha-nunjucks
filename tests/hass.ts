import { MessageBase } from 'home-assistant-js-websocket';
import { REGISTRY_UPDATED } from '../src/helpers';
import { HomeAssistant } from '../src/models/interfaces/hass';

// Types of the messages sent with hass.connection.sendMessagePromise
export const sentMessages: string[] = [];
// The ones sent while ha-nunjucks initialized, before the tests
export const initMessages: string[] = [];

// Callbacks of the events hass.connection.subscribeEvents and hass.connection.addEventListener listen for
export const eventCallbacks: Record<string, (() => Promise<void>)[]> = {};

const emptyRegistries = {
	labelRegistry: { labelId: {}, name2LabelId: {} },
	entityRegistry: { entityId2ConfigEntryId: {}, configEntryId2EntityIds: {} },
	repairsIssues: { issues: {} },
};

// Forget a registry and its data, as if no function had needed it yet
export function resetRegistry(registry: keyof typeof emptyRegistries) {
	clearTimeout(window.haNunjucks[registry].timeout);
	Object.assign(window.haNunjucks[registry], {
		initialized: false,
		...emptyRegistries[registry],
	});
}

export function waitForRegistryUpdatedEvent() {
	return new Promise((resolve) => {
		window.addEventListener(REGISTRY_UPDATED, (e) => resolve(e), {
			once: true,
		});
	});
}

export const hass: HomeAssistant = {
	states: {
		'light.lounge': {
			entity_id: 'light.lounge',
			state: 'on',
			attributes: {
				min_color_temp_kelvin: 2695,
				max_color_temp_kelvin: 6535,
				min_mireds: 153,
				max_mireds: 371,
				supported_color_modes: ['color_temp', 'rgb'],
				color_mode: 'color_temp',
				brightness: 155,
				color_temp_kelvin: 2695,
				color_temp: 371,
				hs_color: [28.406, 65.883],
				rgb_color: [255, 166, 86],
				xy_color: [0.527, 0.388],
				entity_id: ['light.ceiling_bulb_1', 'light.ceiling_bulb_2'],
				icon: 'mdi:ceiling-light',
				friendly_name: 'Lounge Ceiling',
				supported_features: 0,
			},
		},
		'light.ceiling_bulb_1': {
			entity_id: 'light.ceiling_bulb_1',
			state: 'off',
			attributes: {
				min_color_temp_kelvin: 2700,
				max_color_temp_kelvin: 6500,
				min_mireds: 153,
				max_mireds: 370,
				supported_color_modes: ['color_temp', 'rgb'],
				color_mode: null,
				brightness: null,
				color_temp_kelvin: null,
				color_temp: null,
				hs_color: null,
				rgb_color: null,
				xy_color: null,
				togglex_auto: true,
				icon: 'mdi:lightbulb',
				friendly_name: 'Ceiling Light 1',
				supported_features: 32,
			},
			context: {
				parent_id: null,
			},
			last_changed: '2024-09-19T23:45:53.682Z',
			last_updated: '2024-09-19T23:45:53.682Z',
		},
		'light.ceiling_bulb_2': {
			entity_id: 'light.ceiling_bulb_2',
			state: 'off',
			attributes: {
				min_color_temp_kelvin: 2700,
				max_color_temp_kelvin: 6500,
				min_mireds: 153,
				max_mireds: 370,
				supported_color_modes: ['color_temp', 'rgb'],
				color_mode: null,
				brightness: null,
				color_temp_kelvin: null,
				color_temp: null,
				hs_color: null,
				rgb_color: null,
				xy_color: null,
				togglex_auto: true,
				icon: 'mdi:lightbulb',
				friendly_name: 'Ceiling Light 2',
				supported_features: 32,
			},
			context: {
				parent_id: null,
			},
			last_changed: '2024-09-19T23:45:54.052Z',
			last_updated: '2024-09-19T23:45:54.052Z',
		},
		'light.driveway_lamps': {
			entity_id: 'light.driveway_lamps',
			state: 'on',
			attributes: {
				min_color_temp_kelvin: 2700,
				max_color_temp_kelvin: 6500,
				min_mireds: 153,
				max_mireds: 370,
				supported_color_modes: ['color_temp', 'rgb'],
				color_mode: 'color_temp',
				brightness: 255,
				color_temp_kelvin: 2700,
				color_temp: 370,
				hs_color: [28.395, 65.723],
				rgb_color: [255, 167, 87],
				xy_color: [0.525, 0.388],
				entity_id: ['light.driveway_light_1', 'light.driveway_light_2'],
				icon: 'mdi:outdoor-lamp',
				friendly_name: 'Driveway Lamps',
				supported_features: 32,
			},
			context: {
				id: '01K6V9AJATP67J1CJY06PJTBRY',
				parent_id: null,
				user_id: null,
			},
			last_changed: '2025-10-05T22:54:21.547Z',
			last_updated: '2025-10-05T22:54:21.547Z',
		},
		'input_number.volume': {
			entity_id: 'input_number.volume',
			state: 0.4,
			attributes: {
				initial: null,
				editable: true,
				min: 0,
				max: 1,
				step: 0.01,
				mode: 'slider',
				icon: 'mdi:numeric',
				friendly_name: 'Volume Slider',
				unit_of_measurement: '%',
			},
		},
		'zone.home': {
			entity_id: 'zone.home',
			attributes: {
				latitude: 37.27073,
				longitude: -115.801193,
				persons: ['person.jane_doe'],
			},
		},
		'zone.danger': {
			entity_id: 'zone.danger',
			attributes: {
				latitude: -25.715955,
				longitude: -10.415194,
				persons: ['person.jane_doe'],
			},
		},
		'person.john_doe': {
			entity_id: 'person.john_doe',
			attributes: {
				latitude: 46.006823,
				longitude: -105.586907,
			},
		},
		'person.jane_doe': {
			entity_id: 'person.jane_doe',
			attributes: {
				latitude: 56.006823,
				longitude: -115.586907,
			},
		},
		'device_tracker.ark_of_the_covenent': {
			entity_id: 'device_tracker.ark_of_the_covenent',
			attributes: {
				latitude: 28.989944,
				longitude: 29.26883,
			},
		},
		'device_tracker.null_island': {
			entity_id: 'device_tracker.null_island',
			attributes: {
				latitude: 0,
				longitude: 0,
			},
		},
	},
	entities: {
		'light.driveway_light_1': {
			entity_id: 'light.driveway_light_1',
			device_id: '1c81fa4a8d5d3bbc8a9fcf3b9b88b178',
			labels: [],
			platform: 'meross_lan',
			hidden: true,
		},
		'sensor.driveway_light_1_signal_strength': {
			entity_id: 'sensor.driveway_light_1_signal_strength',
			device_id: '1c81fa4a8d5d3bbc8a9fcf3b9b88b178',
			labels: [],
			platform: 'meross_lan',
			entity_category: 'diagnostic',
		},
		'light.driveway_light_2': {
			entity_id: 'light.driveway_light_2',
			device_id: 'e4831420557f6df04603fb0850e7850b',
			labels: [],
			platform: 'meross_lan',
			hidden: true,
		},
		'light.driveway_lamps': {
			entity_id: 'light.driveway_lamps',
			area_id: 'front_yard',
			labels: ['lighting'],
			platform: 'group',
			icon: 'mdi:outdoor-lamp',
		},
		'input_number.volume': {
			entity_id: 'input_number.volume',
			area_id: 'lounge',
			labels: ['lounge_ceiling_fan'],
			platform: 'input_number',
			display_precision: 2,
		},
		'remote.bedroom': {
			entity_id: 'remote.bedroom',
			device_id: '06c14f4b7dd701890e596ebbe354aa97',
			labels: [],
			platform: 'broadlink',
		},
	},
	devices: {
		'08d6a7f58fc934fba97d2ec2a66e7bba': {
			area_id: 'kitchen',
			configuration_url: null,
			created_at: 0,
			disabled_by: null,
			entry_type: null,
			hw_version: '2.0.0',
			id: '08d6a7f58fc934fba97d2ec2a66e7bba',
			labels: [],
			manufacturer: 'Meross',
			model: 'msl120d 2.0.0',
			model_id: null,
			modified_at: 1725659996.044056,
			name_by_user: 'Bar Light 1',
			name: 'Bar Light 1',
			serial_number: null,
			sw_version: '2.1.4',
			via_device_id: null,
		},
		'06c14f4b7dd701890e596ebbe354aa97': {
			area_id: 'bedroom',
			configuration_url: null,
			config_entry_id: '792e847ea882139f4e940941fe51417e',
			created_at: 0,
			disabled_by: null,
			entry_type: null,
			hw_version: null,
			id: '06c14f4b7dd701890e596ebbe354aa97',
			identifiers: [['broadlink', 'a043b0708858']],
			labels: ['ir'],
			manufacturer: 'Broadlink',
			model: 'RM4 mini',
			model_id: null,
			modified_at: 0,
			name_by_user: 'Bedroom Remote',
			name: 'Bedroom Remote',
			primary_config_entry: '792e847ea882139f4e940941fe51417e',
			serial_number: null,
			sw_version: 52079,
			via_device_id: null,
		},
		'1c81fa4a8d5d3bbc8a9fcf3b9b88b178': {
			area_id: 'front_yard',
			configuration_url: null,
			config_entry_id: '93277d23619a17d4e4e55ca7a7e3190f',
			created_at: 0,
			disabled_by: null,
			entry_type: null,
			hw_version: '3.0.0',
			id: '1c81fa4a8d5d3bbc8a9fcf3b9b88b178',
			identifiers: [['meross_lan', '2204113366714352050148e1e98ef959']],
			labels: [],
			manufacturer: 'Meross',
			model: 'msl120d 3.0.0',
			model_id: null,
			modified_at: 1725659995.974389,
			name_by_user: 'Driveway Lamp 1',
			name: 'Driveway Light 1',
			primary_config_entry: '93277d23619a17d4e4e55ca7a7e3190f',
			serial_number: null,
			sw_version: '3.2.3',
			via_device_id: null,
		},
		e4831420557f6df04603fb0850e7850b: {
			area_id: 'front_yard',
			configuration_url: null,
			config_entry_id: 'fbe6da823c94a9a04623c4d683b00167',
			created_at: 0,
			disabled_by: null,
			entry_type: null,
			hw_version: '3.0.0',
			id: 'e4831420557f6df04603fb0850e7850b',
			identifiers: [['meross_lan', '2204119681230052050148e1e98f0afa']],
			labels: [],
			manufacturer: 'Meross',
			model: 'msl120d 3.0.0',
			model_id: null,
			modified_at: 1725659995.951973,
			name_by_user: null,
			name: 'Driveway Light 2',
			primary_config_entry: 'fbe6da823c94a9a04623c4d683b00167',
			serial_number: null,
			sw_version: '3.2.3',
			via_device_id: null,
		},
	},
	areas: {
		bedroom: {
			aliases: [],
			area_id: 'bedroom',
			floor_id: 'second_floor',
			icon: 'mdi:bed-king',
			labels: [],
			name: 'Bedroom',
			picture: null,
			created_at: 0,
			modified_at: 0,
		},
		front_yard: {
			aliases: ['Driveway'],
			area_id: 'front_yard',
			floor_id: 'first_floor',
			icon: 'mdi:garage',
			labels: ['outside'],
			name: 'Front Yard',
			picture: null,
			created_at: 0,
			modified_at: 0,
		},
		kitchen: {
			aliases: [],
			area_id: 'kitchen',
			floor_id: 'first_floor',
			icon: 'mdi:countertop',
			labels: [],
			name: 'Kitchen',
			picture: null,
			created_at: 0,
			modified_at: 0,
		},
		lounge: {
			aliases: ['Living Room'],
			area_id: 'lounge',
			floor_id: 'first_floor',
			icon: 'mdi:sofa',
			labels: [],
			name: 'Lounge',
			picture: null,
			created_at: 0,
			modified_at: 0,
		},
	},
	floors: {
		first_floor: {
			aliases: ['Ground Floor'],
			created_at: 0,
			floor_id: 'first_floor',
			icon: null,
			level: 1,
			name: 'First Floor',
			modified_at: 0,
		},
		second_floor: {
			aliases: [],
			created_at: 0,
			floor_id: 'second_floor',
			icon: null,
			level: 2,
			name: 'Second Floor',
			modified_at: 0,
		},
	},
	connected: true,
	connection: {
		connected: true,
		sendMessagePromise: (message: MessageBase) => {
			sentMessages.push(message.type);
			switch (message.type) {
				case 'repairs/list_issues':
					return {
						issues: [
							{
								breaks_in_ha_version: '2023.12.0',
								created: '2022-12-05T01:42:25.001221+00:00',
								dismissed_version: '2023.12.0',
								ignored: true,
								domain: 'mass',
								is_fixable: false,
								issue_domain: 'mass',
								issue_id: 'move_integration_to_ha_coremass',
								learn_more_url:
									'https://music-assistant.io/integration/installation/#migrating-from-the-hacs-integration-to-the-ha-integration',
								severity: 'warning',
								translation_key: 'move_integration_to_ha_core',
								translation_placeholders: {
									domain: 'mass',
									integration_title: 'mass',
								},
							},
							{
								breaks_in_ha_version: '2024.12.0',
								created: '2024-12-05T01:42:25.001221+00:00',
								dismissed_version: '2024.12.0',
								ignored: false,
								domain: 'mass',
								is_fixable: false,
								issue_domain: 'mass',
								issue_id: 'move_integration_to_ha_coremass',
								learn_more_url:
									'https://music-assistant.io/integration/installation/#migrating-from-the-hacs-integration-to-the-ha-integration',
								severity: 'warning',
								translation_key: 'move_integration_to_ha_core',
								translation_placeholders: {
									domain: 'mass',
									integration_title: 'mass',
								},
							},
						],
					};
				case 'config/entity_registry/list':
					return [
						{
							area_id: null,
							categories: {},
							config_entry_id: '6e90d52c9ed31698e6be9a5b2df42c74',
							config_subentry_id: null,
							created_at: 0,
							device_id: 'b482c9c4c6b862ba6e0c9a5560310ca1',
							disabled_by: null,
							entity_category: null,
							entity_id: 'light.ceiling_bulb_1',
							has_entity_name: true,
							hidden_by: 'integration',
							icon: 'mdi:lightbulb',
							id: '02b06ad433b826ebbaf8c731be9f84a2',
							labels: [],
							modified_at: 0,
							name: 'Ceiling Light 1',
							options: {
								conversation: {
									should_expose: false,
								},
							},
							original_name: null,
							platform: 'meross_lan',
							translation_key: null,
							unique_id: '2010230039678090831848e1e9375232_0',
							aliases: [],
							capabilities: {
								min_color_temp_kelvin: 2700,
								max_color_temp_kelvin: 6500,
								min_mireds: 153,
								max_mireds: 370,
								supported_color_modes: ['color_temp', 'rgb'],
							},
							device_class: null,
							original_device_class: null,
							original_icon: null,
						},
						{
							area_id: null,
							categories: {},
							config_entry_id: 'b2a208c58f6ed7b83b83e0ced9392303',
							config_subentry_id: null,
							created_at: 0,
							device_id: '65471c4bd1b66fe48a51df2c29e3cc36',
							disabled_by: null,
							entity_category: null,
							entity_id: 'light.ceiling_bulb_2',
							has_entity_name: true,
							hidden_by: 'integration',
							icon: 'mdi:lightbulb',
							id: '0601c97c3308c3a719954215c0a487f0',
							labels: [],
							modified_at: 0,
							name: 'Ceiling Light 2',
							options: {
								conversation: {
									should_expose: false,
								},
							},
							original_name: null,
							platform: 'meross_lan',
							translation_key: null,
							unique_id: '2010237843735090831848e1e9378766_0',
							aliases: [],
							capabilities: {
								min_color_temp_kelvin: 2700,
								max_color_temp_kelvin: 6500,
								min_mireds: 153,
								max_mireds: 370,
								supported_color_modes: ['color_temp', 'rgb'],
							},
							device_class: null,
							original_device_class: null,
							original_icon: null,
						},
						{
							config_entry_id: '4f5b4f0bd3e1a5f6e1c1d3c2b8a9e7d6',
							device_id: '1c81fa4a8d5d3bbc8a9fcf3b9b88b178',
							entity_id: 'sensor.driveway_light_1_energy',
							platform: 'integration',
						},
					];
				case 'config/label_registry/list':
					return [
						{
							color: 'yellow',
							created_at: 0,
							description: null,
							icon: 'm3s:light-group-rounded-filled',
							label_id: 'lighting',
							name: 'Lighting',
							modified_at: 0,
						},
						{
							color: 'light-green',
							created_at: 0,
							description: null,
							icon: 'mdi:ceiling-fan',
							label_id: 'lounge_ceiling_fan',
							name: 'Lounge Ceiling Fan',
							modified_at: 0,
						},
						{
							color: 'red',
							created_at: 0,
							description: null,
							icon: 'mdi:remote',
							label_id: 'ir',
							name: 'Infrared Remote',
							modified_at: 0,
						},
						{
							color: 'green',
							created_at: 0,
							description: 'There be bugs here',
							icon: 'mdi:weather-sunny',
							label_id: 'outside',
							name: 'Outside',
							modified_at: 0,
						},
					];
				default:
					return [];
			}
		},
		subscribeMessage<Result>(
			callback: (result: Result) => void,
			subscribeMessage: MessageBase,
		) {
			let updates: Result | never[] = [];
			switch (subscribeMessage.type) {
				case 'config_entries/subscribe':
					updates = [
						{
							entry: {
								created_at: 0,
								entry_id: '6e90d52c9ed31698e6be9a5b2df42c74',
								domain: 'meross_lan',
								modified_at: 1765689454.941518,
								title: 'Ceiling Light 1',
								source: 'user',
								state: 'loaded',
								supports_options: true,
								supports_remove_device: false,
								supports_unload: true,
								supports_reconfigure: false,
								supported_subentry_types: {},
								pref_disable_new_entities: false,
								pref_disable_polling: false,
								disabled_by: null,
								reason: null,
								error_reason_translation_key: null,
								error_reason_translation_placeholders: null,
								num_subentries: 0,
							},
							type: null,
						},
						{
							entry: {
								created_at: 0,
								entry_id: 'b2a208c58f6ed7b83b83e0ced9392303',
								domain: 'meross_lan',
								modified_at: 1765689449.76734,
								title: 'Ceiling Light 2',
								source: 'user',
								state: 'loaded',
								supports_options: true,
								supports_remove_device: false,
								supports_unload: true,
								supports_reconfigure: false,
								supported_subentry_types: {},
								pref_disable_new_entities: false,
								pref_disable_polling: false,
								disabled_by: null,
								reason: null,
								error_reason_translation_key: null,
								error_reason_translation_placeholders: null,
								num_subentries: 0,
							},
							type: null,
						},
						{
							entry: {
								entry_id: '93277d23619a17d4e4e55ca7a7e3190f',
								domain: 'meross_lan',
								title: 'Driveway Light 1',
								state: 'loaded',
							},
							type: null,
						},
					] as Result;
				default:
					break;
			}
			callback(updates as Result);
		},
		subscribeEvents: (callback: () => Promise<void>, eventType: string) => {
			(eventCallbacks[eventType] ??= []).push(callback);
		},
		addEventListener: (eventType: string, callback: () => Promise<void>) => {
			(eventCallbacks[eventType] ??= []).push(callback);
		},
	},
	config: {
		unit_system: {
			length: 'mi',
		},
	},
	language: 'en',
	locale: {
		language: 'en',
		number_format: 'language',
		time_format: 'language',
		date_format: 'language',
		time_zone: 'local',
		first_weekday: 'language',
	},
} as unknown as HomeAssistant;
