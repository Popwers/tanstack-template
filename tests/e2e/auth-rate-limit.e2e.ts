import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

import { E2E_BASE_URL } from './isolation';

/** A Cloudflare edge address (`CLOUDFLARE_RANGES` in `client-ip.ts`): the app then keys on `cf-connecting-ip`. */
const CLOUDFLARE_EDGE = '173.245.48.1';

test('the verification e-mail can be resent 5 times per hour per IP', async () => {
	// A visitor address of its own, as behind Cloudflare: the counter is not shared with another test or run.
	const visitor = `100.64.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 254) + 1}`;
	const resend = () =>
		fetch(`${E2E_BASE_URL}/api/auth/send-verification-email`, {
			method: 'POST',
			headers: {
				'content-type': 'application/json',
				origin: E2E_BASE_URL,
				'x-forwarded-for': CLOUDFLARE_EDGE,
				'cf-connecting-ip': visitor,
			},
			body: JSON.stringify({ email: 'nobody@example.test' }),
		});
	for (let attempt = 1; attempt <= 5; attempt += 1) {
		expect((await resend()).status).not.toBe(429);
	}
	const blocked = await resend();
	expect(blocked.status).toBe(429);
	expect(Number(blocked.headers.get('x-retry-after'))).toBeGreaterThan(3500);
});
