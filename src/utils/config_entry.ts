import { initRegistry, isEmpty } from '../helpers';
import { HomeAssistant } from '../models/interfaces/hass';
import {
	ConfigEntry,
	ConfigEntryUpdate,
} from '../models/interfaces/registries';

export async function subscribeConfigEntries(hass: HomeAssistant) {
	await hass.connection.subscribeMessage(
		(updates: ConfigEntryUpdate[]) => {
			const entryId: Record<string, ConfigEntry> =
				window.haNunjucks.configEntries.entryId || {};
			const title2EntryId: Record<string, string[]> =
				window.haNunjucks.configEntries.title2EntryId || {};

			for (const update of updates) {
				if (update.type == 'removed') {
					delete entryId[update.entry.entry_id];

					if (title2EntryId[update.entry.title]) {
						title2EntryId[update.entry.title] = title2EntryId[
							update.entry.title
						].filter((id) => id != update.entry.entry_id);
						if (!title2EntryId[update.entry.title].length) {
							delete title2EntryId[update.entry.title];
						}
					}
				} else {
					if (
						entryId[update.entry.entry_id] &&
						entryId[update.entry.entry_id].title != update.entry.title
					) {
						delete title2EntryId[entryId[update.entry.entry_id].title];
					}

					entryId[update.entry.entry_id] = update.entry;

					title2EntryId[update.entry.title] ??= [];
					if (
						!title2EntryId[update.entry.title].includes(update.entry.entry_id)
					) {
						title2EntryId[update.entry.title].push(update.entry.entry_id);
					}
				}
			}

			window.haNunjucks.configEntries = {
				...window.haNunjucks.configEntries,
				entryId,
				title2EntryId,
			};
		},
		{
			type: 'config_entries/subscribe',
		},
	);
}

/**
 * Get the config entry ID of an entity from its device, if the device has one config entry of the entity's integration
 * @param {string} entity_id The entity ID
 */
function getDeviceConfigEntryId(entity_id: string) {
	const { hass, configEntries } = window.haNunjucks;
	const entity = hass.entities[entity_id];
	const device = entity?.device_id && hass.devices[entity.device_id];
	if (!device) {
		return undefined;
	}

	// Devices have a single config_entry_id, config_entries is deprecated and goes away in Home Assistant 2027.8
	const entryIds = (
		device.config_entry_id ? [device.config_entry_id] : device.config_entries
	).filter(
		// The entity can be on a device of another integration, like a helper
		(entryId) => configEntries.entryId[entryId]?.domain == entity.platform,
	);
	return entryIds.length == 1 ? entryIds[0] : undefined;
}

export function config_entry_id(entity_id: string) {
	const { hass, configEntries, entityRegistry } = window.haNunjucks;
	if (entityRegistry.entityId2ConfigEntryId[entity_id]) {
		return entityRegistry.entityId2ConfigEntryId[entity_id];
	}

	// These arrive after the page loads, and until then the device can't tell
	if (!hass.entities || !hass.devices || isEmpty(configEntries.entryId)) {
		return undefined;
	}

	// Only fetch the entity registry if the device can't tell
	const entryId = getDeviceConfigEntryId(entity_id);
	if (!entryId) {
		initRegistry('entityRegistry');
	}
	return entryId;
}

const ConfigEntryAttributes = [
	'domain',
	'title',
	'state',
	'source',
	'disabled_by',
] as const;
type ConfigEntryAttribute = (typeof ConfigEntryAttributes)[number];

export function config_entry_attr(
	config_entry_id: string,
	attr: ConfigEntryAttribute,
) {
	if (!ConfigEntryAttributes.includes(attr)) {
		throw Error('Invalid config entry attribute');
	}
	return window.haNunjucks.configEntries.entryId[config_entry_id]?.[attr];
}
