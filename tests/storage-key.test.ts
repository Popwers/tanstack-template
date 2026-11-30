import { describe, expect, it } from 'vite-plus/test';

import { assertSafeKey } from '#/lib/server/storage';

/**
 * Failure mode covered: a storage key that escapes STORAGE_DIR (traversal, absolute, empty segment)
 * reaches the disk.
 */

describe('assertSafeKey', () => {
	it.each(['avatars/user-1.png', 'exports/2026/report_1.pdf', 'file'])('accepts %s', (key) => {
		expect(assertSafeKey(key)).toBe(key);
	});

	it.each(['../etc/passwd', '/abs/path', 'a//b', 'a/./b', 'a/../b', '', 'a/b.tar.gz', 'a\\b'])(
		'refuses %s',
		(key) => {
			expect(() => assertSafeKey(key)).toThrow('INVALID_STORAGE_PATH');
		},
	);
});
