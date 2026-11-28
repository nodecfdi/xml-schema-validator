# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v3.0.0](https://github.com/nodecfdi/xml-schema-validator/compare/v2.0.1...v3.0.0)

### Commits

- refactor: :recycle: update dependencies and tooling configurations [`f55f589`](https://github.com/nodecfdi/xml-schema-validator/commit/f55f58915f25760b6897e252d10dd90a1c4e0c04)
- chore: :wastebasket: remove generated documentation files [`ce97c08`](https://github.com/nodecfdi/xml-schema-validator/commit/ce97c0830a0b4b3a0195da4e37074f0c8f05c908)
- docs: :memo: add comprehensive documentation and quick start guide for xml-schema-validator [`c9d3ab6`](https://github.com/nodecfdi/xml-schema-validator/commit/c9d3ab60fb87fe332f6849e380b9bad968530496)
- refactor: :recycle: migrate from libxmljs2 to libxml2-wasm for xml validation [`75058a3`](https://github.com/nodecfdi/xml-schema-validator/commit/75058a39bd29c2c23486e4f87511dd64c3e91872)
- test: :recycle: rename test files to *.test.ts, relocate test helpers and remove jest-xml [`2c9bd56`](https://github.com/nodecfdi/xml-schema-validator/commit/2c9bd56d04db6881f295e06eb640f81377eff0d9)
- refactor: :recycle: improve code style and formatting across codebase [`f856b6f`](https://github.com/nodecfdi/xml-schema-validator/commit/f856b6f95e13bac6a19e55f977d6ca7fd0fbd299)
- chore: :construction: remove old config files for tool code [`c638f3b`](https://github.com/nodecfdi/xml-schema-validator/commit/c638f3bc3ba9b52c9b3611f11f4ceac576a4f05a)
- ci: :green_heart: add GitHub Actions workflows for CI, docs notification, and SonarCloud analysis [`2f822a6`](https://github.com/nodecfdi/xml-schema-validator/commit/2f822a6270734ba791b2eb0fa2e221331ab85e89)
- refactor: :recycle: replace default exports with named exports across classes and tests [`254c673`](https://github.com/nodecfdi/xml-schema-validator/commit/254c673fcb8ac9360f2f5240cd6f887b4bfb7ad5)
- chore: :construction: remove github workflows and update husky commit-msg command [`8e3d329`](https://github.com/nodecfdi/xml-schema-validator/commit/8e3d329b53323fb37da83cec59c18b54d44b67f8)
- refactor: :recycle: replace subpath imports with relative paths [`94df27c`](https://github.com/nodecfdi/xml-schema-validator/commit/94df27c2a2266c61953f6a81b76a1ba5e51bc60f)
- refactor: :recycle: replace xpath dependency with native DOM methods for schema location extraction [`74b2c86`](https://github.com/nodecfdi/xml-schema-validator/commit/74b2c864f7ccb2fe7e1d7c6597d3130336edde9d)
- chore: :arrow_up: migrate to pnpm 12, update node engines, and add pnpm-workspace config [`449c26b`](https://github.com/nodecfdi/xml-schema-validator/commit/449c26b2be400622ae3c9e1e4a8051dfb6b147ee)
- docs: :memo: update README with detailed explanation and code example for handling remote schemas [`a1a132d`](https://github.com/nodecfdi/xml-schema-validator/commit/a1a132d479b2eb263fb9894a0ee2ab8e5db646f8)
- test: :test_tube: add test for building schemas without definition and whitespace in schema location [`74da71a`](https://github.com/nodecfdi/xml-schema-validator/commit/74da71a6a94417e3790f8a78d82231e24ab36895)
- test: :test_tube: add unit test for unexpected errors in schema validation [`9aec94b`](https://github.com/nodecfdi/xml-schema-validator/commit/9aec94b8210ff8dc6272b33bc8d0ad2eadcd46bd)
- fix: :bug: release WASM memory correctly on XML parsing failure and update SonarQube config [`1541a21`](https://github.com/nodecfdi/xml-schema-validator/commit/1541a2163183afc095eb63ee96bd8da0623c9927)
- docs: :memo: update documentation links and copyright information in README [`ae55994`](https://github.com/nodecfdi/xml-schema-validator/commit/ae559945b3b4b00b7e74f0b5ff9c17ee1533f171)
- chore: :construction_worker: update SonarQube configuration with sources and tests paths [`f7af37d`](https://github.com/nodecfdi/xml-schema-validator/commit/f7af37db345782b5160d670269854e6e05156c0e)

## [v2.0.1](https://github.com/nodecfdi/xml-schema-validator/compare/v2.0.0...v2.0.1) - 2024-10-05

### Commits

- chore(release): :tada: 2.0.1 [`65b9c6b`](https://github.com/nodecfdi/xml-schema-validator/commit/65b9c6b4066d75ad6a125e10b8ec6021454e054d)
- chore: :arrow_up: update dependencies [`f419ce6`](https://github.com/nodecfdi/xml-schema-validator/commit/f419ce67e14f4377b4e9ff570a909fd07860d640)
- style: :rotating_light: resolve all issues reported by eslint [`018fa8d`](https://github.com/nodecfdi/xml-schema-validator/commit/018fa8d82cceee09c60b71eef8da344119e51e73)
- build: :construction: remove not necessary export of package.json file [`44c3905`](https://github.com/nodecfdi/xml-schema-validator/commit/44c39059a902c6f0a5796477045426973fbd0015)

## [v2.0.0](https://github.com/nodecfdi/xml-schema-validator/compare/v1.1.1...v2.0.0) - 2024-09-13

### Commits

- refactor: :wastebasket: remove all old config files, dirs and docs [`b228378`](https://github.com/nodecfdi/xml-schema-validator/commit/b2283784cd89fdc7098d3862a7f9a2c3bcad7c58)
- docs: generate docs [`b6d8f1b`](https://github.com/nodecfdi/xml-schema-validator/commit/b6d8f1b0540e8ece5a87584d229c2f1eda12845f)
- build: :construction: prebuild for generate docs and exports [`f088533`](https://github.com/nodecfdi/xml-schema-validator/commit/f08853368917f6ccc1edf5b6ed0cee3b7030cb68)
- chore(deps): update dependency typedoc to ^0.24.0 [`cd75b32`](https://github.com/nodecfdi/xml-schema-validator/commit/cd75b327beeb87ea58a373b0872a11ece6f12e73)
- refactor: :recycle: update code for latest organization standards and small optimizations [`ce86b39`](https://github.com/nodecfdi/xml-schema-validator/commit/ce86b39652123e9a3a5efddcc5a753339ece88d0)
- chore: :construction: work in a refactor and optimization bunch of code block [`9468032`](https://github.com/nodecfdi/xml-schema-validator/commit/9468032b90bbc5a0c1c85633dc1fb51e6e7b1284)
- refactor: :construction: update configs, development tools and latest changes in org [`9d5b7dd`](https://github.com/nodecfdi/xml-schema-validator/commit/9d5b7ddc7120e680b794a7cc6bfc82e24ed8e253)
- chore(release): :tada: 2.0.0 [`cf1ac4d`](https://github.com/nodecfdi/xml-schema-validator/commit/cf1ac4d8abe973565a8f2f1222122cf0b7fbf8b6)
- chore(deps): update vitest monorepo to ^0.31.0 [`4a65011`](https://github.com/nodecfdi/xml-schema-validator/commit/4a65011b04900b886f33c583f39181c36b23ea69)
- chore(deps): update vitest monorepo to ^0.33.0 [`19b1e08`](https://github.com/nodecfdi/xml-schema-validator/commit/19b1e08a0b9139448227aff4805952382d313ae4)
- chore(deps): update vitest monorepo to ^0.34.0 [`d023f1a`](https://github.com/nodecfdi/xml-schema-validator/commit/d023f1af9fefaf6ab53d42db19f3a803835f5923)
- docs: :memo: update readme with document website link [`e982d4a`](https://github.com/nodecfdi/xml-schema-validator/commit/e982d4a5e32df97520329a60e0b1adca7f0af01f)
- chore(deps): update vitest monorepo to ^0.32.0 [`1afe3ca`](https://github.com/nodecfdi/xml-schema-validator/commit/1afe3caadad0a32fec18dc2ae6602bf258d77b84)
- chore(deps): update vitest monorepo to ^0.29.0 [`2800057`](https://github.com/nodecfdi/xml-schema-validator/commit/2800057de36b8c2fc93d67a871c8f85b65a0948c)
- ci: :green_heart: add workflows and husky commitmsg hook [`0076ae5`](https://github.com/nodecfdi/xml-schema-validator/commit/0076ae58b31af1b5ed20fdbbf27f5c751644a68b)
- refactor: :construction: remove unused files and add missing validation [`bb8f53d`](https://github.com/nodecfdi/xml-schema-validator/commit/bb8f53dec9b26988be320da7c16a0ac15582d8bb)
- chore: :construction: intent validation remote [`12e3991`](https://github.com/nodecfdi/xml-schema-validator/commit/12e3991e98cbf9bbcd64ebff3a82c515ea2ac934)
- chore(deps): update dependency typedoc to ^0.25.0 [`a757f67`](https://github.com/nodecfdi/xml-schema-validator/commit/a757f676e2b19d281514fdc896a93c2ba10e423a)
- fix(deps): update dependency libxmljs2 to ^0.33.0 [`97b76af`](https://github.com/nodecfdi/xml-schema-validator/commit/97b76af65daf53b1ac1cc29d153028059f86a999)
- fix(deps): update dependency libxmljs2 to ^0.32.0 [`9ce78b9`](https://github.com/nodecfdi/xml-schema-validator/commit/9ce78b9cc13bfc4071d8fe1bf9bd5aea693f5fe0)
- chore(deps): update dependency xpath to ^0.0.33 [`92db8b6`](https://github.com/nodecfdi/xml-schema-validator/commit/92db8b661cc4d5ee3db96da7caf68508e5b35b2f)
- chore(deps): update dependency eslint-config-xo-typescript to ^0.56.0 [`5e3871b`](https://github.com/nodecfdi/xml-schema-validator/commit/5e3871bb909b70650f6ec5daf40ecb3fe509b0a4)
- chore(deps): update dependency @rollup/plugin-terser to ^0.4.0 [`fc08efe`](https://github.com/nodecfdi/xml-schema-validator/commit/fc08efe883b2215ef95c17f1622d0a9792b9b73b)
- chore: :arrow_up: update dependencies and devDependencies [`aee30cc`](https://github.com/nodecfdi/xml-schema-validator/commit/aee30cc006ccbbcb0626039d58077257bef70020)
- docs: :tada: update license to 2024 happy new year! [`9104c5f`](https://github.com/nodecfdi/xml-schema-validator/commit/9104c5f95f4f758b1102bac9c7623acc5e47aca2)

## [v1.1.1](https://github.com/nodecfdi/xml-schema-validator/compare/v1.1.0...v1.1.1) - 2023-01-23

### Merged

- chore: version bump 1.1.1 [`#6`](https://github.com/nodecfdi/xml-schema-validator/pull/6)

### Commits

- chore: update deps, update build tool from microbundle to rollup and add api-extractor [`a97c1be`](https://github.com/nodecfdi/xml-schema-validator/commit/a97c1be8206bae5e66eb02aeadf81a301e695b92)
- chore: apply lint fixes and increment code coverage [`b97a696`](https://github.com/nodecfdi/xml-schema-validator/commit/b97a696297d837aabf0ad4aa23ed266f51508df5)
- ci: update workflows with new scripts and github updates [`6f9477e`](https://github.com/nodecfdi/xml-schema-validator/commit/6f9477eb3efdd1a1aba0633085db2ac2dc8af44b)
- refactor: remove old config files [`f2ffd90`](https://github.com/nodecfdi/xml-schema-validator/commit/f2ffd90a0baa5c3f7e5537f353a95e7f9f7c81ff)
- docs: generate docs [`8917372`](https://github.com/nodecfdi/xml-schema-validator/commit/89173721673340ec4bc7e55b20a458905cae7560)
- docs: update readme with fixed badge-build and installation alternatives [`7fa236c`](https://github.com/nodecfdi/xml-schema-validator/commit/7fa236c4d7672fd3a1db3a5e904224e4b29ef656)
- docs: update license year 2023, happy new year! [`6b08773`](https://github.com/nodecfdi/xml-schema-validator/commit/6b08773d87774c985452c81065d49855439c4341)

## [v1.1.0](https://github.com/nodecfdi/xml-schema-validator/compare/v1.0.1...v1.1.0) - 2022-07-27

### Merged

- version bump 1.1.0 [`#2`](https://github.com/nodecfdi/xml-schema-validator/pull/2)

### Commits

- chore: migrate from rollup to microbundle configs and better quality tools [`88d3d97`](https://github.com/nodecfdi/xml-schema-validator/commit/88d3d973d44571c631162f89bc24a3e1923d57cb)
- docs: generate docs for release version 1.1.0 [`41f0479`](https://github.com/nodecfdi/xml-schema-validator/commit/41f0479c1937f91e9da376ba5fc057c09605e917)
- refactor: remove old config files [`caf7f73`](https://github.com/nodecfdi/xml-schema-validator/commit/caf7f73786cac63ba91cd8b012806fb3a68804b3)
- ci: remove old ci workflow and added sonarcloud [`73f1f35`](https://github.com/nodecfdi/xml-schema-validator/commit/73f1f35a23f707585ebb315dcef9a05d573d20a2)
- test: increment code coverage and small refactoring [`9fe0916`](https://github.com/nodecfdi/xml-schema-validator/commit/9fe0916b4d23fdb89b3704a76ec7a0cc3595eb23)
- docs: added code of conduct, contributing and fixed markdownlint problems [`b197444`](https://github.com/nodecfdi/xml-schema-validator/commit/b19744417c2372849efbbafdcd134b632b5c1d41)
- chore: apply fixes for linter rules and fixes for coberture coverage [`894af04`](https://github.com/nodecfdi/xml-schema-validator/commit/894af04ea1551db06fdba099f39507c1038f6bf9)
- docs: readme update with new badges [`1d218ed`](https://github.com/nodecfdi/xml-schema-validator/commit/1d218ed9f9279e8996f966bc08608d74eb7e01e6)
- chore: added commitlint, changeset and VSCODE DEBUG [`4973905`](https://github.com/nodecfdi/xml-schema-validator/commit/497390512c1469d8f8a95f9ef904618057559d3f)
- chore: version bump 1.1.0 [`e134421`](https://github.com/nodecfdi/xml-schema-validator/commit/e1344215f211ba856535fd7251b5e44a55e4e8f3)
- refactor: standarice use of _files test [`1c7c3e9`](https://github.com/nodecfdi/xml-schema-validator/commit/1c7c3e9e99d3140b94ccfce3fdf1f739d929f94c)
- fix: sonar exclusion [`03bd336`](https://github.com/nodecfdi/xml-schema-validator/commit/03bd336c80e0c21b693d2bba5eca864dfb4266eb)

## v1.0.1 - 2022-03-04

### Commits

- docs: include current docs for first release [`35027d1`](https://github.com/nodecfdi/xml-schema-validator/commit/35027d164518c70a3ce79c75346a82012b2192d3)
- chore: initial commit [`968e1ca`](https://github.com/nodecfdi/xml-schema-validator/commit/968e1ca9f4cf75a85dec8d6794686b00e4637197)
- docs: update docs for release v.1.0.0 [`2d21cb5`](https://github.com/nodecfdi/xml-schema-validator/commit/2d21cb5b8294c57f5f4f1f4076c6c347e584764c)
- docs: prepare docs for release version 1.0.1 [`73c341e`](https://github.com/nodecfdi/xml-schema-validator/commit/73c341ebde65bef2280391a7c9a0d7e31ed9c735)
- fix: important fix on lib for validation xsd, big memory leak, resolved with change to another lib update [`e04b4d7`](https://github.com/nodecfdi/xml-schema-validator/commit/e04b4d72fcc5c7da188aa3d110f3ffeeb4bf1851)
- fix: expected throws on validateWithSchemas and refactor tests [`f962c58`](https://github.com/nodecfdi/xml-schema-validator/commit/f962c587ad7d3e272d4b1361d3b3a3c49bb011c1)
- chore: added GitHub Actions workflow [`4c47d16`](https://github.com/nodecfdi/xml-schema-validator/commit/4c47d16e9f5c27cd5ade0bad87e4c54c66f940f2)
- chore: delete browser config [`239ee1d`](https://github.com/nodecfdi/xml-schema-validator/commit/239ee1da0955e52f4b3fc2e0db31d8ddc77787ae)
- chore: added GitHub Actions workflow fixed compilation v2 [`719b579`](https://github.com/nodecfdi/xml-schema-validator/commit/719b5792db07d9dc5af8b1b34f132e0ce976bc07)
- chore: fixed gh for windows node gyp [`df1550d`](https://github.com/nodecfdi/xml-schema-validator/commit/df1550dcbabc0c8fa615525c1bf9bc96fbfb5c70)
- chore: added GitHub Actions workflow fixed compilation [`2492798`](https://github.com/nodecfdi/xml-schema-validator/commit/2492798b2488cb203c12cf542dddadd555fef372)
- docs: update bad installation command on readme [`f7c8238`](https://github.com/nodecfdi/xml-schema-validator/commit/f7c8238b58eba8dfb899b0f9575487f445a55482)
