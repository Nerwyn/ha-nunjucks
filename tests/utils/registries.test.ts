import assert from 'assert';
import { MessageBase } from 'home-assistant-js-websocket';
import { renderTemplate } from '../../src';
import {
	eventCallbacks,
	hass,
	initMessages,
	resetRegistry,
	sentMessages,
} from '../hass';

const wait = (ms?: number) => new Promise((resolve) => setTimeout(resolve, ms));
const sent = (message: string) =>
	sentMessages.filter((type) => type == message).length;
const emit = (event: string) =>
	eventCallbacks[event].forEach((callback) => callback());

// The message that fetches each registry, the event that updates it, and the templates that need it
const registries = {
	labelRegistry: {
		message: 'config/label_registry/list',
		event: 'label_registry_updated',
		templates: [
			'{{ labels() }}',
			'{{ label_id("Outside") }}',
			'{{ label_name("outside") }}',
			'{{ label_description("outside") }}',
			'{{ label_areas("outside") }}',
			'{{ label_devices("ir") }}',
			'{{ label_entities("lighting") }}',
		],
	},
	entityRegistry: {
		message: 'config/entity_registry/list',
		event: 'entity_registry_updated',
		templates: [
			'{{ config_entry_id("light.ceiling_bulb_1") }}',
			'{{ integration_entities("Ceiling Light 1") }}',
		],
	},
	repairsIssues: {
		message: 'repairs/list_issues',
		event: 'repairs_issue_registry_updated',
		templates: [
			'{{ issues() }}',
			'{{ issue("mass", "move_integration_to_ha_coremass") }}',
		],
	},
} as const;
const names = Object.keys(registries) as (keyof typeof registries)[];

describe('async registries', () => {
	it('should not be fetched while ha-nunjucks initializes', () => {
		for (const { message } of Object.values(registries)) {
			assert(!initMessages.includes(message));
		}
	});

	for (const name of names) {
		for (const template of registries[name].templates) {
			it(`should be fetched once when ${template} needs ${name}`, async () => {
				resetRegistry(name);
				const count = sent(registries[name].message);
				renderTemplate(hass, template);
				renderTemplate(hass, template);
				await wait();
				assert.equal(sent(registries[name].message), count + 1);
			});
		}
	}

	it('should be fetched again the next time it is needed after failing', async () => {
		resetRegistry('labelRegistry');
		const send = hass.connection.sendMessagePromise;
		hass.connection.sendMessagePromise = <Result>(message: MessageBase) => {
			hass.connection.sendMessagePromise = send;
			return Promise.reject(message) as Promise<Result>;
		};
		renderTemplate(hass, '{{ labels() }}');
		await wait();
		assert.equal(hass.connection.sendMessagePromise, send);

		assert.equal(renderTemplate(hass, '{{ labels() }}'), '');
		await wait();
		assert.equal(
			renderTemplate(hass, '{{ labels() }}'),
			'ir,lighting,lounge_ceiling_fan,outside',
		);
	});

	describe('that a function has not needed', () => {
		it('should not be fetched after an event or reconnecting', async () => {
			const counts = names.map((name) => sent(registries[name].message));
			for (const name of names) {
				resetRegistry(name);
				emit(registries[name].event);
			}
			emit('ready');
			await wait(700);
			assert.deepEqual(
				names.map((name) => sent(registries[name].message)),
				counts,
			);
		});
	});

	describe('that a function has needed', () => {
		beforeEach(async () => {
			for (const name of names) {
				resetRegistry(name);
				renderTemplate(hass, registries[name].templates[0]);
			}
			await wait();
		});

		it('should be fetched once, after a delay, when it changes', async () => {
			const counts = names.map((name) => sent(registries[name].message));
			for (const name of names) {
				emit(registries[name].event);
				emit(registries[name].event);
			}
			await wait();
			assert.deepEqual(
				names.map((name) => sent(registries[name].message)),
				counts,
			);
			await wait(700);
			assert.deepEqual(
				names.map((name) => sent(registries[name].message)),
				counts.map((count) => count + 1),
			);
		});

		it('should be fetched again when reconnecting', async () => {
			const counts = names.map((name) => sent(registries[name].message));
			emit('ready');
			await wait();
			assert.deepEqual(
				names.map((name) => sent(registries[name].message)),
				counts.map((count) => count + 1),
			);
		});

		it('should be fetched again the next time it is needed after fetching it again fails', async () => {
			const unhandled: unknown[] = [];
			const onUnhandled = (reason: unknown) => unhandled.push(reason);
			process.on('unhandledRejection', onUnhandled);
			const send = hass.connection.sendMessagePromise;
			// The first registry fetched on reconnecting is the label registry
			hass.connection.sendMessagePromise = <Result>(message: MessageBase) => {
				hass.connection.sendMessagePromise = send;
				return Promise.reject(message) as Promise<Result>;
			};
			try {
				emit('ready');
				await wait();
				assert.equal(hass.connection.sendMessagePromise, send);
				assert.deepEqual(unhandled, []);

				const count = sent(registries.labelRegistry.message);
				renderTemplate(hass, '{{ labels() }}');
				await wait();
				assert.equal(sent(registries.labelRegistry.message), count + 1);
			} finally {
				process.off('unhandledRejection', onUnhandled);
				hass.connection.sendMessagePromise = send;
			}
		});

		it('should be fetched again the next time it is needed after a failed fetch overlaps one that succeeds', async () => {
			const send = hass.connection.sendMessagePromise;
			let fetches = 0;
			hass.connection.sendMessagePromise = <Result>(message: MessageBase) => {
				if (message.type != registries.labelRegistry.message || fetches >= 2) {
					return send<Result>(message);
				}
				// The first label fetch succeeds before the second one fails
				const fetch = ++fetches;
				return wait(fetch * 20).then(() =>
					fetch == 1 ? send<Result>(message) : Promise.reject(message),
				) as Promise<Result>;
			};
			try {
				for (const _ of [1, 2]) {
					emit('ready');
					await wait();
				}
				await wait(60);
				assert.equal(fetches, 2);

				const count = sent(registries.labelRegistry.message);
				renderTemplate(hass, '{{ labels() }}');
				await wait();
				assert.equal(sent(registries.labelRegistry.message), count + 1);
			} finally {
				hass.connection.sendMessagePromise = send;
			}
		});
	});
});
