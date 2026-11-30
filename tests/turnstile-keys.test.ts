import { afterEach, describe, expect, it, vi } from 'vite-plus/test';

import { resetEnvCache } from '#/lib/server/env';
import { TURNSTILE_TEST_KEYS, turnstileKeys, turnstileSiteVerifyUrl } from '#/lib/server/turnstile';

/**
 * Failure modes covered:
 * - production boots with no Turnstile keys, or with half a pair, leaving auth forms unprotected;
 * - dev falls over without Turnstile keys instead of using Cloudflare's test pair;
 * - `TURNSTILE_SITEVERIFY_URL` redirects captcha verification outside `NODE_ENV=test` or off loopback HTTP.
 */

afterEach(() => {
	vi.unstubAllEnvs();
	resetEnvCache();
});

/** Stub the env and drop the memoised copy. */
function stubEnv(values: Record<string, string>): void {
	vi.stubEnv('DATABASE_URL', 'postgres://test@localhost/test');
	for (const [name, value] of Object.entries(values)) vi.stubEnv(name, value);
	resetEnvCache();
}

describe('turnstileKeys', () => {
	it('falls back on the test pair outside production', () => {
		stubEnv({ NODE_ENV: 'development', TURNSTILE_SITE_KEY: '', TURNSTILE_SECRET_KEY: '' });
		expect(turnstileKeys()).toEqual(TURNSTILE_TEST_KEYS);
	});

	it('refuses to run production without keys', () => {
		stubEnv({ NODE_ENV: 'production', TURNSTILE_SITE_KEY: '', TURNSTILE_SECRET_KEY: '' });
		expect(() => turnstileKeys()).toThrow(/must both be set/);
	});

	it('refuses half a pair in any environment', () => {
		stubEnv({ NODE_ENV: 'development', TURNSTILE_SITE_KEY: 'site', TURNSTILE_SECRET_KEY: '' });
		expect(() => turnstileKeys()).toThrow(/must both be set/);
	});

	it('returns the configured pair', () => {
		stubEnv({ NODE_ENV: 'production', TURNSTILE_SITE_KEY: 'site', TURNSTILE_SECRET_KEY: 'secret' });
		expect(turnstileKeys()).toEqual({ siteKey: 'site', secretKey: 'secret' });
	});
});

describe('turnstileSiteVerifyUrl', () => {
	it('returns undefined when unset in any environment', () => {
		stubEnv({ NODE_ENV: 'production', TURNSTILE_SITEVERIFY_URL: '' });
		expect(turnstileSiteVerifyUrl()).toBeUndefined();
	});

	it.each(['http://127.0.0.1:4101/siteverify', 'http://localhost:4101/siteverify'])(
		'accepts %s when NODE_ENV=test',
		(url) => {
			stubEnv({ NODE_ENV: 'test', TURNSTILE_SITEVERIFY_URL: url });
			expect(turnstileSiteVerifyUrl()).toBe(url);
		},
	);

	it.each(['production', 'staging', 'development'])('refuses an override when NODE_ENV=%s', (nodeEnv) => {
		stubEnv({ NODE_ENV: nodeEnv, TURNSTILE_SITEVERIFY_URL: 'http://127.0.0.1:4101/siteverify' });
		expect(() => turnstileSiteVerifyUrl()).toThrow(/NODE_ENV=test/);
	});

	it.each([
		'not-a-url',
		'https://127.0.0.1:4101/siteverify',
		'https://localhost:4101/siteverify',
		'file:///etc/passwd',
		'http://evil.example/siteverify',
		'http://127.0.0.1.evil.example/siteverify',
		'http://localhost.evil.example/siteverify',
		'http://127.0.0.1@evil.example/siteverify',
	])('refuses %s even when NODE_ENV=test', (url) => {
		stubEnv({ NODE_ENV: 'test', TURNSTILE_SITEVERIFY_URL: url });
		expect(() => turnstileSiteVerifyUrl()).toThrow(/loopback|127\.0\.0\.1/);
	});
});
