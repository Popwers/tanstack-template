import { test as base } from '@e2e-dev/web';

/** Address of the script that loads the Turnstile widget (the app always loads it from Cloudflare). */
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js*';

/** Token Cloudflare's own test keys hand out; the siteverify stand-in (`siteverify.ts`) accepts any token. */
const TURNSTILE_TEST_TOKEN = 'XXXX.DUMMY.TOKEN.XXXX';

/**
 * Stand-in for Cloudflare's widget script: every widget solves itself at once, so no page waits on, or
 * depends on, a request to Cloudflare. It calls the `onload` hook the page named in the script address.
 */
const TURNSTILE_STUB = `(() => {
	const widgets = new Map();
	let next = 0;
	const solve = (id) => widgets.get(id)?.callback?.(${JSON.stringify(TURNSTILE_TEST_TOKEN)});
	window.turnstile = {
		render(_container, options) {
			const id = 'e2e-widget-' + next++;
			widgets.set(id, options);
			queueMicrotask(() => solve(id));
			return id;
		},
		reset(id) {
			queueMicrotask(() => solve(id));
		},
		remove(id) {
			widgets.delete(id);
		},
		execute() {},
		getResponse: () => ${JSON.stringify(TURNSTILE_TEST_TOKEN)},
		isExpired: () => false,
	};
	const hook = new URL(document.currentScript.src).searchParams.get('onload');
	if (hook) window[hook]?.();
})();`;

/**
 * `test` whose browser never reaches Cloudflare: the Turnstile widget script is served locally (see
 * `TURNSTILE_STUB`). Browser specs import `test` from here, not from `@e2e-dev/web`.
 */
export const test = base.extend({
	browser: async ({ browser }, use) => {
		await browser.route(TURNSTILE_SCRIPT, (route) =>
			route.fulfill({ contentType: 'text/javascript', body: TURNSTILE_STUB }),
		);
		await use(browser);
	},
	// Pull `browser` in for tests that destructure `{ app, screen }` without `{ browser }`.
	app: async ({ app, browser: _browser }, use) => {
		await use(app);
	},
});
