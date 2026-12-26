import 'global-jsdom/register';
import { handleWhenReady, initRegistry } from '../src/helpers';
import { hass, initMessages, sentMessages } from './hass';

export async function mochaGlobalSetup() {
	const ha = document.createElement('home-assistant');
	ha.hass = hass;
	document.body.appendChild(ha);

	await import('../src/index');

	// ha-nunjucks initializes in the background
	await new Promise((resolve) =>
		handleWhenReady(resolve, () => !!window.haNunjucks.hass),
	);
	initMessages.push(...sentMessages);

	// Registries are fetched when a function needs them, so fetch them now for the tests that read them right away
	await Promise.all(
		['labelRegistry', 'entityRegistry', 'repairsIssues'].map((registry) =>
			initRegistry(registry),
		),
	);
}
