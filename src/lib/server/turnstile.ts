import { env, isPrerendering, isProduction } from '#/lib/server/env';

/** The Turnstile widget the auth forms render and the server verifies tokens against. */
export interface TurnstileKeys {
	siteKey: string;
	secretKey: string;
}

/** Cloudflare's published always-pass test pair, used outside production only. */
export const TURNSTILE_TEST_KEYS: TurnstileKeys = {
	siteKey: '1x00000000000000000000AA',
	secretKey: '1x0000000000000000000000000000000AA',
};

/**
 * Resolve the Turnstile keys. Production needs both (the auth forms would stand unprotected otherwise);
 * elsewhere an absent pair falls back on the test keys. Half a pair is always a misconfiguration.
 * @returns The configured keys, or the test pair outside production.
 * @throws Error when only one key is set, or when production lacks them.
 */
export function turnstileKeys(): TurnstileKeys {
	const { TURNSTILE_SITE_KEY: siteKey, TURNSTILE_SECRET_KEY: secretKey } = env();
	if (siteKey !== undefined && secretKey !== undefined) return { siteKey, secretKey };
	if (siteKey === undefined && secretKey === undefined && (!isProduction() || isPrerendering())) {
		return TURNSTILE_TEST_KEYS;
	}
	throw new Error('TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY must both be set (required in production).');
}

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost']);

/**
 * Siteverify endpoint the captcha plugin calls: Cloudflare's own, unless the e2e suite points it at its
 * local stand-in, so no test calls Cloudflare.
 * @returns The override URL, or `undefined` for Cloudflare's endpoint.
 * @throws Error when `TURNSTILE_SITEVERIFY_URL` is set outside `NODE_ENV=test` or targets a non-loopback HTTP host.
 */
export function turnstileSiteVerifyUrl(): string | undefined {
	const { NODE_ENV, TURNSTILE_SITEVERIFY_URL: url } = env();
	if (url === undefined) return undefined;
	if (NODE_ENV !== 'test') {
		throw new Error('TURNSTILE_SITEVERIFY_URL is a test-only seam: allowed only when NODE_ENV=test.');
	}
	if (!URL.canParse(url)) {
		throw new Error('TURNSTILE_SITEVERIFY_URL must be a valid loopback http:// URL.');
	}
	const parsed = new URL(url);
	if (parsed.protocol !== 'http:' || !LOOPBACK_HOSTS.has(parsed.hostname)) {
		throw new Error('TURNSTILE_SITEVERIFY_URL must target http://127.0.0.1 or http://localhost.');
	}
	return url;
}
