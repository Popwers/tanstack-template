import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

import { E2E_BASE_URL } from './isolation';

test('the verification e-mail can be resent 5 times per hour per IP', async () => {
	const resend = () =>
		fetch(`${E2E_BASE_URL}/api/auth/send-verification-email`, {
			method: 'POST',
			headers: { 'content-type': 'application/json', origin: E2E_BASE_URL },
			body: JSON.stringify({ email: 'nobody@example.test' }),
		});
	for (let attempt = 1; attempt <= 5; attempt += 1) {
		expect((await resend()).status).not.toBe(429);
	}
	const blocked = await resend();
	expect(blocked.status).toBe(429);
	expect(Number(blocked.headers.get('x-retry-after'))).toBeGreaterThan(3500);
});
