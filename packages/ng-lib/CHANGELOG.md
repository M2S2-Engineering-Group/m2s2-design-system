# @m2s2/ng-lib Changelog

All notable changes to the Angular component library are documented here.

Breaking changes are marked with ⚠️. Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## @m2s2/ng-lib [3.0.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@3.0.1...@m2s2/ng-lib@3.0.2) (2026-12-28)


### Bug Fixes

* **deps:** bump chart.js from 4.6.3 to 4.6.4 ([#261](https://github.com/M2S2-Engineering-Group/m2s2-design-system/issues/261)) ([1d57cf2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/1d57cf26004e60f2514805676afe061dfe2a6e19))


### Dependencies

* **@m2s2/utils:** upgraded to 1.2.5

## @m2s2/ng-lib [3.0.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@3.0.0...@m2s2/ng-lib@3.0.1) (2026-12-21)


### Dependencies

* **@m2s2/utils:** upgraded to 1.2.4

# @m2s2/ng-lib [3.0.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.14.0...@m2s2/ng-lib@3.0.0) (2026-12-10)


* feat(ng-lib)!: upgrade to angular 22 ([e849834](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/e84983478ab26dd49626b53cc2c2e7f843cd3e75))


### BREAKING CHANGES

* @m2s2/ng-lib now requires Angular ^22.0.0 (peer dependencies
@angular/{animations,cdk,common,core,forms,material,router} raised from ^21 to
^22). Consumers must upgrade to Angular 22 before taking this release.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KPAnqrWhsZ4zpiXbnnRVAX

# @m2s2/ng-lib [2.14.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.13.0...@m2s2/ng-lib@2.14.0) (2026-08-24)


### Features

* de-duplicate component scss across ng-lib/react-lib/vue-lib ([#60](https://github.com/M2S2-Engineering-Group/m2s2-design-system/issues/60)) ([b302151](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/b302151f2a412767eb2b776a2db6aa7d269acc61))


### Dependencies

* **@m2s2/tokens:** upgraded to 2.5.0

# @m2s2/ng-lib [2.13.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.12.4...@m2s2/ng-lib@2.13.0) (2026-08-16)


### Features

* addition of status row for connectors ([005d642](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/005d6426174fbade82a1e7b921ebc845b5a4052b))


### Dependencies

* **@m2s2/models:** upgraded to 2.7.0
* **@m2s2/tokens:** upgraded to 2.4.0
* **@m2s2/utils:** upgraded to 1.2.3

## @m2s2/ng-lib [2.12.4](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.12.3...@m2s2/ng-lib@2.12.4) (2026-08-14)


### Bug Fixes

* **deps:** bump js-yaml and undici to resolve cves ([4f8046e](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/4f8046ebb0aafe6623369b15faeeb5828530a047))

## @m2s2/ng-lib [2.12.3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.12.2...@m2s2/ng-lib@2.12.3) (2026-07-31)


### Dependencies

* **@m2s2/models:** upgraded to 2.6.1
* **@m2s2/utils:** upgraded to 1.2.2

## @m2s2/ng-lib [2.12.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.12.1...@m2s2/ng-lib@2.12.2) (2026-07-21)


### Bug Fixes

* storybook angular deploy failure ([8e439b8](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/8e439b8a9742379fa8801677ca6c19effc7447b2))

## @m2s2/ng-lib [2.12.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.12.0...@m2s2/ng-lib@2.12.1) (2026-07-20)


### Dependencies

* **@m2s2/utils:** upgraded to 1.2.1

# @m2s2/ng-lib [2.12.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.11.3...@m2s2/ng-lib@2.12.0) (2026-07-19)


### Features

* add blog editor to react and prettier fixes ([341de4e](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/341de4e2f0d1f6c2526e900fc42406ca78e2e7cf))


### Dependencies

* **@m2s2/models:** upgraded to 2.6.0
* **@m2s2/tokens:** upgraded to 2.3.0
* **@m2s2/utils:** upgraded to 1.2.0

## @m2s2/ng-lib [2.11.3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.11.2...@m2s2/ng-lib@2.11.3) (2026-07-18)


### Bug Fixes

* added the ability to infer series total if not provided ([86300dc](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/86300dc62c36a1b09f85ba2dd3b566e58cfd3976))


### Dependencies

* **@m2s2/models:** upgraded to 2.5.1
* **@m2s2/utils:** upgraded to 1.1.1

## @m2s2/ng-lib [2.11.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.11.1...@m2s2/ng-lib@2.11.2) (2026-07-13)


### Bug Fixes

* update axe setup for separate libs ([c6844de](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c6844de8b05ca40b64147c329872f9cbb5118ce4))

## @m2s2/ng-lib [2.11.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.11.0...@m2s2/ng-lib@2.11.1) (2026-07-10)


### Bug Fixes

* show tab functionality on sb ([3b2b2ff](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/3b2b2ff7adf096f130d50e5cefbf86405d044e28))
* show tab functionality on sb ([c80ec1e](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c80ec1ea3dc51923e3596f07f3d4202bc3f9faa8))

# @m2s2/ng-lib [2.11.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.10.1...@m2s2/ng-lib@2.11.0) (2026-07-10)


### Features

* add definable header to chat widget ([dd8ab36](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/dd8ab36a0d21ed128a15ad4a59b2335e92ae8d58))

## @m2s2/ng-lib [2.10.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.10.0...@m2s2/ng-lib@2.10.1) (2026-07-08)


### Bug Fixes

* **ng-lib:** update the flex characteristics of the subscriber form ([57611f3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/57611f3019254f5ba60acdc422ec83931f2238c7))

# @m2s2/ng-lib [2.10.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.9.3...@m2s2/ng-lib@2.10.0) (2026-07-05)


### Features

* adding charting features ([66f93df](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/66f93df8c9b83a4db60f448a56b30abb0f37d56d))


### Dependencies

* **@m2s2/models:** upgraded to 2.5.0
* **@m2s2/utils:** upgraded to 1.1.0

## @m2s2/ng-lib [2.9.3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.9.2...@m2s2/ng-lib@2.9.3) (2026-07-03)


### Bug Fixes

* css styling change for footer app version ([d47e4c8](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/d47e4c8dede9aef0ff3d8e965151598bbcf2445e))

## @m2s2/ng-lib [2.9.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.9.1...@m2s2/ng-lib@2.9.2) (2026-07-03)


### Bug Fixes

* add version test and storybook examples ([9f2143c](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/9f2143c7eb1313842f52604bceb279471e6d34be))

## @m2s2/ng-lib [2.9.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.9.0...@m2s2/ng-lib@2.9.1) (2026-07-03)


### Bug Fixes

* update blog editor and blog cards to format tags ([528d399](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/528d3990873cab928b6447767ef3afbbaeb2a896))


### Dependencies

* **@m2s2/utils:** upgraded to 1.0.1

# @m2s2/ng-lib [2.9.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.8.0...@m2s2/ng-lib@2.9.0) (2026-06-21)


### Features

* adding accessibility across the board ([89b839d](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/89b839dafc1e4a328a22ce826e69636b69ae69f6))

# @m2s2/ng-lib [2.8.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.5...@m2s2/ng-lib@2.8.0) (2026-06-20)


### Features

* add ability to select or create series in blog editor ([896fde3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/896fde300135a1df63e1b794a0028172237d5459))

## @m2s2/ng-lib [2.7.5](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.4...@m2s2/ng-lib@2.7.5) (2026-06-19)


### Bug Fixes

* **ng-lib:** introduce component awarness to chat component ([298ae94](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/298ae9486c5ada657665ce4e76939abb7f8938e9))

## @m2s2/ng-lib [2.7.4](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.3...@m2s2/ng-lib@2.7.4) (2026-06-19)


### Bug Fixes

* react and vue importing css ([bd47c84](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/bd47c84aa72d8f615412ee2bff27e7e29e722b83))

## @m2s2/ng-lib [2.7.3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.2...@m2s2/ng-lib@2.7.3) (2026-06-18)


### Bug Fixes

* make tokens, models and utils first class citizens ([f536960](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/f53696069c9442d6dc83a081251556376438a60d))

## @m2s2/ng-lib [2.7.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.1...@m2s2/ng-lib@2.7.2) (2026-06-17)


### Dependencies

* **@m2s2/models:** upgraded to 2.4.1
* **@m2s2/tokens:** upgraded to 2.2.2
* **@m2s2/utils:** upgraded to 1.0.0

# @m2s2/ng-lib Changelog

All notable changes to the component library are documented here.

Breaking changes are marked with ⚠️. Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## @m2s2/ng-lib [2.7.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.7.0...@m2s2/ng-lib@2.7.1) (2026-06-17)


### Bug Fixes

* added eslint and fixed linting issues, added precommit hooks ([0b4877c](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/0b4877c5e26d3081c9488eae0b90b114bc13d2ae))
* create common utils and add testing across the board ([595c658](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/595c658672f9b37427fa5a9aeafaf8366bd78446))


### Dependencies

* **@m2s2/models:** upgraded to 2.4.1
* **@m2s2/tokens:** upgraded to 2.2.2
* **@m2s2/utils:** upgraded to 1.0.0

# @m2s2/ng-lib [2.7.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.6.1...@m2s2/ng-lib@2.7.0) (2026-06-15)


### Features

* add series handling to blog editor and tests ([905916f](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/905916f903242e746e7b8fdbe4d56894b0f5e96a))


### Dependencies

* **@m2s2/models:** upgraded to 2.4.0

## @m2s2/ng-lib [2.6.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.6.0...@m2s2/ng-lib@2.6.1) (2026-06-12)


### Bug Fixes

* loading button fixes ([e1b19f9](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/e1b19f9e035d4c130223d4255442ef51e3eaf965))

# @m2s2/ng-lib [2.6.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.5.0...@m2s2/ng-lib@2.6.0) (2026-06-10)


### Features

* **ng-lib:** added export functionality ([96d71a1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/96d71a1d4afadafa92982c7e0cb30c8e3cff54a6))

# @m2s2/ng-lib [2.5.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.4.2...@m2s2/ng-lib@2.5.0) (2026-06-10)


### Features

* adding additional functionality to lib offerings ([169411b](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/169411beed6a239f3e78109f5082b227377c2445))

## @m2s2/ng-lib [2.4.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.4.1...@m2s2/ng-lib@2.4.2) (2026-06-08)


### Dependencies

* **@m2s2/tokens:** upgraded to 2.2.1

## @m2s2/ng-lib [2.4.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.4.0...@m2s2/ng-lib@2.4.1) (2026-06-08)


### Bug Fixes

* **ng-lib:** add spacing to blog card text ([bc04509](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/bc04509ce2cf7ff94099af336042126c518652e4))

# @m2s2/ng-lib [2.4.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.3.1...@m2s2/ng-lib@2.4.0) (2026-06-07)


### Features

* add spinner to buttons for actions that take time ([3b007c4](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/3b007c4f403808086acc3ad806e4746454ed0c17))


### Dependencies

* **@m2s2/tokens:** upgraded to 2.2.0

## @m2s2/ng-lib [2.3.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.3.0...@m2s2/ng-lib@2.3.1) (2026-06-06)


### Bug Fixes

* **ng-lib:** mobile friendly blog editor ([29d9c02](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/29d9c027e55fb7cf0de8e17088a1016b49acc1fc))

# @m2s2/ng-lib [2.3.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.2.1...@m2s2/ng-lib@2.3.0) (2026-06-05)


### Features

* adding blog editor ([fa7c69c](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/fa7c69caf3d5fecd1226d8c982709bdfb9852a1c))


### Dependencies

* **@m2s2/models:** upgraded to 2.3.0

## @m2s2/ng-lib [2.2.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.2.0...@m2s2/ng-lib@2.2.1) (2026-06-04)


### Bug Fixes

* **ng-lib:** navbar fix for scrolling behavior ([dec51af](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/dec51af696317b481bbe06607b3961b608fc92c4))

# @m2s2/ng-lib [2.2.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.1.1...@m2s2/ng-lib@2.2.0) (2026-06-03)


### Features

* adding chat component for all libs and update font families ([cf61b05](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/cf61b0560280fd07e27b5de66db9472f5281a3c2))


### Dependencies

* **@m2s2/models:** upgraded to 2.2.0
* **@m2s2/tokens:** upgraded to 2.1.0

## @m2s2/ng-lib [2.1.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.1.0...@m2s2/ng-lib@2.1.1) (2026-05-29)


### Bug Fixes

* **ng-lib:** footer version reposition ([0082ad1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/0082ad1026f8a04285ace14b8596d78f30506c39))

# @m2s2/ng-lib [2.1.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/@m2s2/ng-lib@2.0.0...@m2s2/ng-lib@2.1.0) (2026-05-29)


### Features

* adding options to the footer ([a9c1bda](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/a9c1bdaac4b6da1da912d48ec5c88ff2e851df4c))

# [2.0.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.3.1...ng-lib-v2.0.0) (2026-05-22)


### Features

* **ng-lib:** replace authservice with m2s2provider interface ([3339d09](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/3339d09e0b3dc6c14b250e691806dc11e64cd98c))
* **ng-lib:** trigger major release for auth provider refactor ([8871ab8](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/8871ab897ca2959cc5016b682c64bb7d3e331323))


### BREAKING CHANGES

* **ng-lib:** AuthService has been removed. Consumers must implement
M2S2AuthProvider and provide it via the M2S2_AUTH_PROVIDER injection
token.
* **ng-lib:** AuthService has been removed. Consumers must implement
  M2S2AuthProvider and provide it via the M2S2_AUTH_PROVIDER injection token.

## [1.3.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.3.0...ng-lib-v1.3.1) (2026-05-20)


### Bug Fixes

* add readmes to each offering ([b1a147a](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/b1a147a16743d43194d1ce4ef6055f81ae7dab4b))

# [1.3.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.2.2...ng-lib-v1.3.0) (2026-05-19)


### Bug Fixes

* vue tests and config updates ([2452694](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/2452694caa69dcdb23989499aaf331a7147cea19))


### Features

* release of models package with component libs ([b3be85a](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/b3be85a3d68f46969f6fa24cdfffffa6d2ff5877))
* vue-lib addition ([5ab9751](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/5ab975144b92c7b80b938ef3ec61f0129860c32a))

## [1.2.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.2.1...ng-lib-v1.2.2) (2026-05-18)


### Bug Fixes

* update tokens peer dep ([aafb83a](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/aafb83a002b8fa853e2ad23f9eb4ca8176a75cf5))

## [1.2.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.2.0...ng-lib-v1.2.1) (2026-05-18)


### Bug Fixes

* add correct peerdeps to design system ([4023d1b](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/4023d1bac6ce9fe6c159a87c79cc897b2d52c740))
* update blog card and more testing ([eea2bf0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/eea2bf01a722a48d1dbe36a70c46e69a8e6c8c3e))

# [1.2.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.1.1...ng-lib-v1.2.0) (2026-05-14)


### Features

* **react-lib:** initial release of react lib ([fa112d3](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/fa112d355fab9277cb7396a3f87ac1af85d3139f))

## [1.1.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.1.0...ng-lib-v1.1.1) (2026-05-12)


### Bug Fixes

* angular chunk fix ([3e3d05f](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/3e3d05f64bb7c0a3c9f2df52f04e627cd72c4166))

# [1.1.0](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.0.2...ng-lib-v1.1.0) (2026-05-11)


### Features

* model package, react lib and angular refactor ([1bc5523](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/1bc5523a70e444c5dd134c2fba325279bb295233))

## [1.0.2](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.0.1...ng-lib-v1.0.2) (2026-05-09)


### Bug Fixes

* fix component examples ([eacf575](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/eacf5751d63377a5ec670002479ca8b21dff590a))

## [1.0.1](https://github.com/M2S2-Engineering-Group/m2s2-design-system/compare/ng-lib-v1.0.0...ng-lib-v1.0.1) (2026-05-08)


### Bug Fixes

* trigger ng-lib release ([12cd9f9](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/12cd9f9921c58b721c2e1358cb3b651054725a60))

# 1.0.0 (2026-05-08)


### Features

* initial commit for lib ([efd950b](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/efd950bb4823f9631d947111b24e3b22bb82f960))
* initial deployment infra ([c1de188](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c1de18819dccab9f27e252065f39393c9ed1b1df))

# 1.0.0 (2026-05-08)


### Features

* initial commit for lib ([efd950b](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/efd950bb4823f9631d947111b24e3b22bb82f960))
* initial deployment infra ([c1de188](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c1de18819dccab9f27e252065f39393c9ed1b1df))

# 1.0.0 (2026-05-08)


### Features

* initial deployment infra ([c1de188](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c1de18819dccab9f27e252065f39393c9ed1b1df))

# 1.0.0 (2026-05-08)


### Features

* initial deployment infra ([c1de188](https://github.com/M2S2-Engineering-Group/m2s2-design-system/commit/c1de18819dccab9f27e252065f39393c9ed1b1df))

# [1.1.0](https://github.com/M2S2-Engineering-Group/m2s2-platform/compare/ng-lib-v1.0.0...ng-lib-v1.1.0) (2026-05-07)


### Features

* **api:** booking email on in_conversation, confirmation email with signup cta ([033d6ab](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/033d6ab3bfc4a9d4253ab419432f2374e66d8db6))
* fix token release ordering and add full ci automation paths ([71c2969](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/71c29695f3d92c7fe7d1b3f7ae7789ac2b413653))


### Bug Fixes

* add dispatch capability to release jobs ([31c6ed7](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/31c6ed7172d5fe69bcf17559517b16fe7201e1d3))

# 1.0.0 (2026-05-06)


### Features

* add deployment for infra, storybook, update readmes and package config ([9c6b4a9](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/9c6b4a98236aac58f87f2a0def2d75e8a4be84be))
* rename package to @m2s2/ng-lib, add tokens publishing and org scope ([ac38abc](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/ac38abc881df5bd1ff0bff678d97108b12e8fff6))
* ui library with storybook, dialog/panel components, and storybook cdk infra ([5490e33](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/5490e33d14baa616691ba037ed002c6a90fa177f))


### Bug Fixes

* correct angular compilation mode ([eaa6f82](https://github.com/M2S2-Engineering-Group/m2s2-platform/commit/eaa6f82e1703b000581a3fc44f43ddb9ce239e87))
