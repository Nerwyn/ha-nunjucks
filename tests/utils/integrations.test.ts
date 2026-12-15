import assert from 'assert';
import { renderTemplate } from '../../src';
import { initRegistry } from '../../src/helpers';
import { hass, resetRegistry, sentMessages } from '../hass';

const wait = () => new Promise((resolve) => setTimeout(resolve));
const lists = () =>
	sentMessages.filter((type) => type == 'config/entity_registry/list').length;

describe('integration_entities', () => {
	it('should return a stringified array of entity IDs given an integration', () => {
		assert.equal(
			renderTemplate(hass, '{{ integration_entities("meross_lan") }}'),
			'light.driveway_light_1,light.driveway_light_2,sensor.driveway_light_1_signal_strength',
		);
	});

	it('should return a stringified array of entity IDs given a config entry title', () => {
		assert.equal(
			renderTemplate(hass, '{{ integration_entities("Ceiling Light 1") }}'),
			'light.ceiling_bulb_1',
		);
	});

	describe('before the entity registry is fetched', () => {
		beforeEach(() => resetRegistry('entityRegistry'));
		afterEach(() => initRegistry('entityRegistry'));

		it('should return an empty array for an unknown integration or title without fetching it', async () => {
			const count = lists();
			assert.equal(
				renderTemplate(hass, '{{ integration_entities("unknown") | length }}'),
				'0',
			);
			await wait();
			assert.equal(lists(), count);
		});
	});
});
