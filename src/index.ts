import nunjucks from 'nunjucks';
import packageInfo from '../package.json';
import { HassElement, HomeAssistant } from './models/interfaces/hass';

import { addFilters } from './filters';
import { addGlobals } from './globals';
import { handleWhenReady, initRegistry } from './helpers';
import { IHaNunjucks } from './models/types';
import { addTests } from './tests';
import { subscribeConfigEntries } from './utils/config_entry';
import { fetchEntityRegistry } from './utils/entities';
import { fetchRepairsIssues } from './utils/issues';
import { fetchLabelRegistry } from './utils/labels';
import { getNumberFormatter, getTimeFormatter } from './utils/state_translated';
import { buildStatesObject } from './utils/states';
import { version } from './utils/version';

window.haNunjucks ||= {} as IHaNunjucks;
if (
	version(packageInfo.version).compare(window.haNunjucks.version || '0.0.0') > 0
) {
	window.haNunjucks = {
		renderTemplate,
		version: packageInfo.version,
		states: {},
		labelRegistry: {},
		entityRegistry: {},
		configEntries: {},
		repairsIssues: {},
	} as IHaNunjucks;

	// Setup on first import
	try {
		const ready = handleWhenReady(
			() => {
				const hass = (document.querySelector('home-assistant') as HassElement)
					?.hass;

				if (!hass) {
					throw Error(
						'hass object has disappeared after connection was established!',
					);
				}

				// Initialize window object
				window.haNunjucks = {
					...window.haNunjucks,
					hass,
					labelRegistry: {
						updateEvent: 'label_registry_updated',
						fetchRegistry: fetchLabelRegistry,
						labelId: {},
						name2LabelId: {},
					},
					entityRegistry: {
						updateEvent: 'entity_registry_updated',
						fetchRegistry: fetchEntityRegistry,
						entityId2ConfigEntryId: {},
						configEntryId2EntityIds: {},
					},
					repairsIssues: {
						updateEvent: 'repairs_issue_registry_updated',
						fetchRegistry: fetchRepairsIssues,
						issues: {},
					},
					configEntries: {
						entryId: {},
						title2EntryId: {},
					},
				};

				const registries = [
					'labelRegistry',
					'entityRegistry',
					'repairsIssues',
				] as const;
				for (const registry of registries) {
					// Registries are fetched when a function first needs them
					const refetchRegistry = (delay: number) => {
						if (window.haNunjucks[registry].initialized) {
							clearTimeout(window.haNunjucks[registry].timeout);
							window.haNunjucks[registry].timeout = setTimeout(() => {
								// If this fails, the next function that needs the registry fetches it again
								window.haNunjucks[registry].initialized = false;
								initRegistry(registry);
							}, delay);
						}
					};
					hass.connection.subscribeEvents(
						() => refetchRegistry(500),
						window.haNunjucks[registry].updateEvent,
					);
					// Changes made while disconnected, such as during a restart, send no events
					hass.connection.addEventListener('ready', () => refetchRegistry(0));
				}

				subscribeConfigEntries(hass);

				// Number and datetime translators
				window.haNunjucks.numberFormat = getNumberFormatter(hass);
				window.haNunjucks.dateFormat = new Intl.DateTimeFormat(hass.language, {
					dateStyle: 'long',
				});
				window.haNunjucks.timeFormat = getTimeFormatter(hass);
				window.haNunjucks.ordinalFormat = new Intl.PluralRules(
					'en-US', // ha.hass.language, // Use english for proper numeric suffixes
					{ type: 'ordinal' },
				);

				console.info(
					`%c HA-NUNJUCKS v${packageInfo.version}`,
					'color: white; font-weight: bold; background: darkgreen',
				);
			},
			() => {
				const ha = document.querySelector('home-assistant') as HassElement;
				return ha?.hass?.connected && ha?.hass?.connection?.connected;
			},
			10000,
			10,
			'ha-nunjucks failed to initialize - Home Assistant connection timeout',
		);

		// Initialize global ha-nunjucks environment
		nunjucks.installJinjaCompat();
		window.haNunjucks.env = addTests(
			addFilters(
				addGlobals(nunjucks.configure(`${window.location.origin}/local`)),
			),
		);

		await ready;
	} catch (e) {
		// @ts-ignore
		delete window.haNunjucks;
		console.error(e);
	}
}

/**
 * Render a Home Assistant template string using nunjucks
 * @param {HomeAssistant} hass The Home Assistant object
 * @param {string} str The template string to render
 * @param {object} [context] Additional context to expose to nunjucks
 * @param {boolean} [validate=true] Validate that the input contains a template.
 * @returns {string | boolean} The rendered template string if a string was provided, otherwise the unaltered input
 */
export function renderTemplate(
	hass: HomeAssistant,
	str: string,
	context?: object,
	validate: boolean = true,
): string | boolean {
	if ((validate && !hasTemplate(str)) || !window.haNunjucks) {
		return str;
	}

	window.haNunjucks.hass = hass;
	if (str.includes('_states')) {
		buildStatesObject();
	}
	str = window.haNunjucks.env
		.renderString(str, {
			hass,
			_states: window.haNunjucks.states,
			...context,
		})
		.trim();

	if ([undefined, null, 'undefined', 'null', 'None'].includes(str)) {
		return '';
	}

	const lowerStr = str.toLowerCase();
	if (['true', 'false'].includes(lowerStr)) {
		return lowerStr == 'true';
	}

	return str;
}

const hasTemplateRegex = /{{.*?}}|{%.*?%}/;

/**
 * Test if the input contains a valid template
 * @param {any} str the variable to check
 * @returns if the input is a string that contains a template
 */
export function hasTemplate(str: any) {
	return hasTemplateRegex.test(str);
}
