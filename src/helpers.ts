/**
 * Call a handler function when a ready function returns true.
 * If the ready function returns false, this method recursively recalls itself on a timeout.
 * The function continues to recall itself with an exponentially increasing timeout until
 * the ready function returns true or the timeout is exceeded.
 * @param {() => void | Promise<void>} handler The function to call when ready
 * @param {() => boolean | Promise<boolean>} handleReady The function to check and return true when ready
 * @param {number} timeout The max time to wait in milliseconds, defaults to 20000
 * @param {number} delay The initial delay in milliseconds, defaults to 10
 */
export async function handleWhenReady(
	handler: () => void | Promise<void>,
	handleReady: () => boolean | Promise<boolean>,
	timeout: number = 20000,
	delay: number = 10,
	errorMessage: string = `handleWhenReady ${timeout}ms timeout exceeded`,
) {
	if (delay > timeout) {
		console.error(errorMessage);
		return;
	}

	if (!(await handleReady())) {
		setTimeout(
			async () =>
				await handleWhenReady(handler, handleReady, timeout, delay * 2),
			delay,
		);
		return;
	}

	await handler();
}

/**
 * Fetch an async registry the first time a function needs it.
 * If the fetch fails it is attempted again the next time the registry is needed.
 * @param {'labelRegistry' | 'entityRegistry' | 'repairsIssues'} registry The registry to fetch
 */
export async function initRegistry(
	registry: 'labelRegistry' | 'entityRegistry' | 'repairsIssues',
) {
	const config = window.haNunjucks[registry];
	if (config.initialized) {
		return;
	}

	config.initialized = true;
	try {
		await config.fetchRegistry(window.haNunjucks.hass);
		dispatchRegistryUpdatedEvent();
	} catch {
		config.initialized = false;
	}
}

/**
 * Check if an object has no keys
 * @param {object} [obj] The object to check
 */
export function isEmpty(obj?: object) {
	return !obj || !Object.keys(obj).length;
}

export const REGISTRY_UPDATED = 'ha-nunjucks-registry-updated' as const;

export function dispatchRegistryUpdatedEvent() {
	window.dispatchEvent(new window.Event(REGISTRY_UPDATED));
}
