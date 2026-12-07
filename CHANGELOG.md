## [1.3.7](https://github.com/Popwers/tanstack-template/compare/v1.3.6...v1.3.7) (2026-12-07)


### Bug Fixes

* **backup:** replace aws-cli with pinned static rclone and retry R2 calls ([dd169c9](https://github.com/Popwers/tanstack-template/commit/dd169c9535aa07b2821e91c2af91eaf13cf695a3))

## [1.3.6](https://github.com/Popwers/tanstack-template/compare/v1.3.5...v1.3.6) (2026-11-30)


### Bug Fixes

* **e2e:** kill the servers before removing the database on teardown ([#15](https://github.com/Popwers/tanstack-template/issues/15)) ([cb20797](https://github.com/Popwers/tanstack-template/commit/cb20797f9be3c4c43974487f3281696bc1f9dd51))

## [1.3.5](https://github.com/Popwers/tanstack-template/compare/v1.3.4...v1.3.5) (2026-11-27)


### Bug Fixes

* recover a stale entry script and close the deploy-safety gaps ([#14](https://github.com/Popwers/tanstack-template/issues/14)) ([529829e](https://github.com/Popwers/tanstack-template/commit/529829e1ab8fc64b604a2d26b019375082c6c242))

## [1.3.4](https://github.com/Popwers/tanstack-template/compare/v1.3.3...v1.3.4) (2026-11-27)


### Bug Fixes

* keep the site working across a deployment ([#13](https://github.com/Popwers/tanstack-template/issues/13)) ([5bbec98](https://github.com/Popwers/tanstack-template/commit/5bbec980cfd914d8f5aacd797e107c5ef9c5089f)), closes [Popwers/tete-anler#98](https://github.com/Popwers/tete-anler/issues/98)

## [1.3.3](https://github.com/Popwers/tanstack-template/compare/v1.3.2...v1.3.3) (2026-11-26)


### Bug Fixes

* comments, modern web, security and performance pass ([#12](https://github.com/Popwers/tanstack-template/issues/12)) ([7181597](https://github.com/Popwers/tanstack-template/commit/71815979a0157ae5855516ebd7be628a18168bb2))

## [1.3.2](https://github.com/Popwers/tanstack-template/compare/v1.3.1...v1.3.2) (2026-10-30)


### Bug Fixes

* **errors:** French error screen with retry and Sentry report instead of TanStack's default ([#3](https://github.com/Popwers/tanstack-template/issues/3)) ([2b21344](https://github.com/Popwers/tanstack-template/commit/2b21344dc4a2f7ca4e3cd3f0ab678da86df9c812))

## [1.3.1](https://github.com/Popwers/tanstack-template/compare/v1.3.0...v1.3.1) (2026-10-29)


### Bug Fixes

* **backup:** alert a failed backup by email, drop the Sentry cron monitor ([#2](https://github.com/Popwers/tanstack-template/issues/2)) ([3c8c4ca](https://github.com/Popwers/tanstack-template/commit/3c8c4caebd0ec14c36471432b4c73d0cea785bf3))

# [1.3.0](https://github.com/Popwers/tanstack-template/compare/v1.2.0...v1.3.0) (2026-10-29)


### Features

* bring the template up to the 29/10 project standard ([#1](https://github.com/Popwers/tanstack-template/issues/1)) ([268554d](https://github.com/Popwers/tanstack-template/commit/268554d597cb577bc2e7a5b2006702a11fa42f15))

# [1.2.0](https://github.com/Popwers/tanstack-template/compare/v1.1.0...v1.2.0) (2026-10-28)


### Bug Fixes

* **auth:** Turnstile widget fails closed with a visible message ([aee52e1](https://github.com/Popwers/tanstack-template/commit/aee52e105a686f77a63459a0ba23f93cff0d29ec))


### Features

* **security:** nonce-based Content-Security-Policy on every response ([bfb5726](https://github.com/Popwers/tanstack-template/commit/bfb5726b5099163aac87157fbf7660e3d0877af6))

# [1.1.0](https://github.com/Popwers/tanstack-template/compare/v1.0.1...v1.1.0) (2026-10-27)


### Features

* sitemap, sharing tags, edge cache headers and purge on deploy ([8b9274c](https://github.com/Popwers/tanstack-template/commit/8b9274c2e163040c4581ebfa96993dedb815aa9f))

## [1.0.1](https://github.com/Popwers/tanstack-template/compare/v1.0.0...v1.0.1) (2026-10-26)


### Bug Fixes

* **conformity:** accept the host's legal name inline in the legal notice ([b149475](https://github.com/Popwers/tanstack-template/commit/b149475c750b32dbb1cfdd37acbba900904b4673))

# 1.0.0 (2026-10-26)


### Features

* TanStack Start template with Postgres, Better Auth, R2, Sentry, OpenPanel, Docker, backup, e2e and conformity check ([ffde237](https://github.com/Popwers/tanstack-template/commit/ffde2374e71f85eb795b6b26ba7ac8aa66c6eb03))
