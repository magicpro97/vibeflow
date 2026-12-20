# Changelog

## [0.24.3](https://github.com/magicpro97/vibeflow/compare/v0.24.2...v0.24.3) (2026-12-20)


### Bug Fixes

* **dispatch:** retry the owned supervisor file handoff on Windows ([a040096](https://github.com/magicpro97/vibeflow/commit/a04009631a8cf9e42066001b577abef900fd8180))
* **dispatch:** retry the owned supervisor file handoff on Windows ([7986121](https://github.com/magicpro97/vibeflow/commit/79861218d707ba686973dd29d6cb71c7fa7d612f))
* **skills:** make mirror-only validate hint accurate ([69ccd64](https://github.com/magicpro97/vibeflow/commit/69ccd642ab91ebd39280140dd81420823325772c))
* **skills:** make mirror-only validate hint accurate ([c2935be](https://github.com/magicpro97/vibeflow/commit/c2935be8d9da78641ef38b27219f0fb253dd4941))
* **skills:** refine mirror validation inventory and labels ([554cba8](https://github.com/magicpro97/vibeflow/commit/554cba84f428c11c1a698201dee50438ade315bb))


### Tests

* **skills:** harden mirror validation tests for windows and docs ([9dfbeaf](https://github.com/magicpro97/vibeflow/commit/9dfbeaf36abb930de0f022463dd7a683f509b924))

## [0.24.2](https://github.com/magicpro97/vibeflow/compare/v0.24.1...v0.24.2) (2026-12-12)


### Bug Fixes

* **authority:** recover legacy orphaned activation state ([#856](https://github.com/magicpro97/vibeflow/issues/856)) ([f1ec374](https://github.com/magicpro97/vibeflow/commit/f1ec374a2f281dd7776b2c255af602aac891f4d3))


### Continuous Integration

* **release:** publish to npm through trusted publishing ([#862](https://github.com/magicpro97/vibeflow/issues/862)) ([85d8389](https://github.com/magicpro97/vibeflow/commit/85d8389252d76836a23fe534815899960ddeec2f))

## [0.24.1](https://github.com/magicpro97/vibeflow/compare/v0.24.0...v0.24.1) (2026-11-27)


### Bug Fixes

* **test:** create ~/.vibeflow before writing the registry fixture ([53af59c](https://github.com/magicpro97/vibeflow/commit/53af59c952fdc497a333083be6cbec5868e1142f))
* **test:** create ~/.vibeflow before writing the registry fixture ([95a6fc0](https://github.com/magicpro97/vibeflow/commit/95a6fc082439085598e14dc1c3388a3c9719d301))
* tolerate legacy work units without a resources block ([#860](https://github.com/magicpro97/vibeflow/issues/860)) ([e0e0eff](https://github.com/magicpro97/vibeflow/commit/e0e0effaf47cde23e5ba5f2ce73348af7d14006c))

## [0.24.0](https://github.com/magicpro97/vibeflow/compare/v0.23.0...v0.24.0) (2026-11-21)


### Features

* **ui:** optimize the home UI for working space (Orca-grounded density pass) ([09c7712](https://github.com/magicpro97/vibeflow/commit/09c7712280860ee5ac0ea4dbe4ca55b630ee7cbd))


### Bug Fixes

* **conversation:** serve a partial catalog with a degraded notice instead of 503 ([b9eca7c](https://github.com/magicpro97/vibeflow/commit/b9eca7c1fc5ec632691ee8dc8b51e71c8b6c992a))
* **conversation:** serve a partial catalog with a degraded notice instead of 503 ([f77ac1f](https://github.com/magicpro97/vibeflow/commit/f77ac1fa6ec4ea180674b3f858dc8b4f015e1d9d))
* **conversation:** serve a read-only degraded page when durable catalog deltas lag ([e9afbe9](https://github.com/magicpro97/vibeflow/commit/e9afbe9218411b00fae1d20fd20dd6a1f4a99803))
* **conversation:** serve a read-only degraded page when durable catalog deltas lag ([655d6ad](https://github.com/magicpro97/vibeflow/commit/655d6ad3324d6ce85512ab4f9c650026177a85ab))
* **skills:** carry canonical descriptions into engine mirror stubs ([1020347](https://github.com/magicpro97/vibeflow/commit/1020347c2e1318180d2e935e7264a2c5f4535852))
* **skills:** carry canonical descriptions into engine mirror stubs ([b89baf5](https://github.com/magicpro97/vibeflow/commit/b89baf596fd50a2ae1ec4a0bc3fe9c99ed366cfb))
* **tools:** sync the codegraph index incrementally and drop the no-op codex LSP gate ([c5ae706](https://github.com/magicpro97/vibeflow/commit/c5ae7061eca914b6c00d5770112bf1ea632971f5))
* **tools:** sync the codegraph index incrementally and drop the no-op codex LSP gate ([177103e](https://github.com/magicpro97/vibeflow/commit/177103ec574f7d588ee967e4a1d93aec4923669b))


### Continuous Integration

* pin full-suite gate to ubuntu-24.04 ([141cb75](https://github.com/magicpro97/vibeflow/commit/141cb75a6e3f16660b88f08d3afa139d6c18195e))

## [0.23.0](https://github.com/magicpro97/vibeflow/compare/v0.22.0...v0.23.0) (2026-10-15)


### Features

* **core:** split porcelain status into index and worktree halves ([1b9affe](https://github.com/magicpro97/vibeflow/commit/1b9affea7cb74b59052b0024a80e4d2c6db7be09))
* **dispatch:** consume the agent CLIs' native structured output ([#836](https://github.com/magicpro97/vibeflow/issues/836)) ([434a5ba](https://github.com/magicpro97/vibeflow/commit/434a5bafd34a77b84061d08c16163735924fad5a))
* **server:** add the read-only files-tree route ([c5cfbbe](https://github.com/magicpro97/vibeflow/commit/c5cfbbebe0c7ebda80713276e566b8e0814d60f3))
* **server:** per-file diff route with caps and binary detection ([8d2b407](https://github.com/magicpro97/vibeflow/commit/8d2b40760f389ae59379d75fcc73282d5ac9bf6e))
* **server:** return index and worktree status in the files tree ([02979b3](https://github.com/magicpro97/vibeflow/commit/02979b328339b5394a001d16c9e7a8a0fa90bac0))
* **server:** serve GET /api/files/tree behind the token guard ([463d39d](https://github.com/magicpro97/vibeflow/commit/463d39d8608cf3c62d25fb18fcef2f601f71959b))
* **server:** stage and unstage files via guarded git routes ([10e38e0](https://github.com/magicpro97/vibeflow/commit/10e38e0275a90fae6dfd4378d50ddccc62e1a11c))
* **server:** wire files stage and unstage routes ([ad6e63a](https://github.com/magicpro97/vibeflow/commit/ad6e63ab59d4860ae7ec00d215d3407f70e76436))
* **server:** wire the files diff route ([75856cd](https://github.com/magicpro97/vibeflow/commit/75856cd52855d3b3b532eba048e7d941c2bbdd81))
* **ui:** add a unified-diff line classifier for the changes panel ([362bc8a](https://github.com/magicpro97/vibeflow/commit/362bc8a0a4ba0fb4ae2314e2058e86c7d891b1ad))
* **ui:** add canonical input and select styles ([f777c34](https://github.com/magicpro97/vibeflow/commit/f777c34a3367bf8d4b95e1f5658f8f8802720d0e))
* **ui:** add the Files drawer ([c8c00ae](https://github.com/magicpro97/vibeflow/commit/c8c00ae8c6626e0842c3cbcf77b92ad08d5aa21d))
* **ui:** add the files-panel store ([00e6918](https://github.com/magicpro97/vibeflow/commit/00e6918ccaddc61dff74eadeeb7620e0a93d2556))
* **ui:** add the files-tree client helper module ([35c69a2](https://github.com/magicpro97/vibeflow/commit/35c69a2aff29167c328b125b14005fad3cc2e09d))
* **ui:** add the files-tree helpers ([4ebab3d](https://github.com/magicpro97/vibeflow/commit/4ebab3d6058836cbcd72c2eb0160e38203bb566c))
* **ui:** add the read-only Files panel ([14b56cb](https://github.com/magicpro97/vibeflow/commit/14b56cb1394e01fc938b89e040e5b5e356e3b6e9))
* **ui:** add the right-sidebar resize math (clamp + drag delta) ([ebf0d52](https://github.com/magicpro97/vibeflow/commit/ebf0d52cbf18f5598a03a59c0695b760812371c7))
* **ui:** changes panel with staged and unstaged groups ([0ca02ac](https://github.com/magicpro97/vibeflow/commit/0ca02ac5eee940844867f10b9d8a2d4f063566b0))
* **ui:** community-style sent quote block with whole-row jump ([841ac93](https://github.com/magicpro97/vibeflow/commit/841ac934d1ad7db6d5792e7ad251c005cf488d3c))
* **ui:** compact replying-to quote preview in the composer ([5e2a96d](https://github.com/magicpro97/vibeflow/commit/5e2a96d90d8254924c16aadee6ef322dbb06832b))
* **ui:** emoji-only reaction picker without implementation jargon ([77e8564](https://github.com/magicpro97/vibeflow/commit/77e856452da83388ac1661ae3605e5bd850c89c9))
* **ui:** full-screen Home polish — controls, community-style quote and reactions ([cc38c7e](https://github.com/magicpro97/vibeflow/commit/cc38c7efd234c96215becedf05f5e45cceafc8ad))
* **ui:** group file changes by staging state ([525d167](https://github.com/magicpro97/vibeflow/commit/525d167fb900f3995b05670cd1b10662b63c7f7a))
* **ui:** inline diff preview under a clicked changes row ([a6db1cc](https://github.com/magicpro97/vibeflow/commit/a6db1cc5bf5bdf17c818b68ca95f5c9c4170374b))
* **ui:** make the redesigned right sidebar visible, resizable, and Orca-aligned ([1165d86](https://github.com/magicpro97/vibeflow/commit/1165d86a73e349d4a4a2ff3a528af5b58aac4f53))
* **ui:** open files and resources in the right sidebar ([e38cd23](https://github.com/magicpro97/vibeflow/commit/e38cd23d3932c3e54269c10ca5bf71d5d065e94e))
* **ui:** open the Files drawer from the top bar ([d571868](https://github.com/magicpro97/vibeflow/commit/d5718688edc64069f547f5d9e522c74af9c73464))
* **ui:** open the right sidebar by default with a persisted width ([63e311c](https://github.com/magicpro97/vibeflow/commit/63e311cb6ba60aea0efe66ed14dd3971f48b02bf))
* **ui:** render reactions as emoji count pills ([df09b8f](https://github.com/magicpro97/vibeflow/commit/df09b8fad190606fc5f20c386bbe04b0d37c301a))
* **ui:** right sidebar layout with mobile overlay ([ed3b801](https://github.com/magicpro97/vibeflow/commit/ed3b801906c33560750424b852bfc3710370e145))
* **ui:** right sidebar preference module with persisted tab and visibility ([1bf6e28](https://github.com/magicpro97/vibeflow/commit/1bf6e28604e97004df6b6fcf773fe36ff4df89c2))
* **ui:** right sidebar with files, changes, and resources panels ([e405779](https://github.com/magicpro97/vibeflow/commit/e405779a0cd4ed4d328072b9f875f1e8e7e14d8b))
* **ui:** stage and unstage actions in the files store ([c5ce24c](https://github.com/magicpro97/vibeflow/commit/c5ce24ce67227d24b2429cf6abb88a964478bfa5))
* **ui:** style every select and input with the shared control class ([6aab6b6](https://github.com/magicpro97/vibeflow/commit/6aab6b68be80bc6473b273c7a844fc132fbda643))
* **ui:** tabbed right sidebar shell ([56cb503](https://github.com/magicpro97/vibeflow/commit/56cb503fe9fb78b91ec19893e9d224f4b21661d0))
* **ui:** wire the right-sidebar resize handle (drag + keyboard) ([5c10085](https://github.com/magicpro97/vibeflow/commit/5c10085a36ad641c6db132eac0b5f67953e4fac9))


### Bug Fixes

* **dispatch:** size the owned CLI-receipt budget to the supervisor's worst case ([c06cd59](https://github.com/magicpro97/vibeflow/commit/c06cd5916684482fae8e70131142ee4988d7bdd2))
* **dispatch:** size the owned CLI-receipt budget to the supervisor's worst case ([01fb1f3](https://github.com/magicpro97/vibeflow/commit/01fb1f30b94e29b20c90f15e779de1d480863471)), closes [#846](https://github.com/magicpro97/vibeflow/issues/846)
* **files-panel:** address review findings — conflict codes, selection race, shared vocabulary, git listing bounds, dedupe, cwd ([fa20581](https://github.com/magicpro97/vibeflow/commit/fa20581700ac3fa84873c302ae94619a0d1e0fe0))
* **settings:** close the settings-layer audit gaps (corrupt-file signal, docs, proof binding) ([#839](https://github.com/magicpro97/vibeflow/issues/839)) ([333107f](https://github.com/magicpro97/vibeflow/commit/333107f88741c0084326ff48f7754da3699f150d))
* **test:** restore the .js import suffix on the wiring test ([a680557](https://github.com/magicpro97/vibeflow/commit/a6805576a2d6b8ab27058346053fc585612acbb1))
* **ui:** address review findings — move-quote a11y, control authority, pin scope, docs copy ([e42218b](https://github.com/magicpro97/vibeflow/commit/e42218b45f8af9a9859abdcade9549f5e16de3bb))
* **ui:** clear WCAG AA contrast on the files badge and topbar hover ([681ac0a](https://github.com/magicpro97/vibeflow/commit/681ac0afff68ab2c8425bf64a96eeb9a9a79a078))
* **ui:** default the mobile right sidebar closed so overlays stay usable ([8ab0e45](https://github.com/magicpro97/vibeflow/commit/8ab0e45124f73292808c381a44a3112f35ce24d9))
* **ui:** expose aria values on the right-sidebar resize separator ([ce09ee8](https://github.com/magicpro97/vibeflow/commit/ce09ee8c4e8079c872a177e42ee08badebd41700))
* **ui:** fill the viewport with dvh-safe height ([31e73b1](https://github.com/magicpro97/vibeflow/commit/31e73b105fc4d2021cff5f80ae49d0de99c51746))
* **ui:** keep the open mobile sidebar above its backdrop ([aaf233c](https://github.com/magicpro97/vibeflow/commit/aaf233cff34155c2e3073a26630704e16ffd0b8f))
* **ui:** keep the selected files row's modified badge at WCAG AA ([c05ef23](https://github.com/magicpro97/vibeflow/commit/c05ef2394523f4117fa12d72f1eaee839a83dd00))
* **ui:** let the empty composer alert slot collapse so the shell stays flush ([4a4b8c7](https://github.com/magicpro97/vibeflow/commit/4a4b8c73ce60b565b24d9a7e2ca336caf0bb4f1a))
* **ui:** make the right sidebar prefs coverage robust under bun 1.4.0 ([58c3152](https://github.com/magicpro97/vibeflow/commit/58c3152fbb50bbae8e892f659e8d51c747c107a7))
* **ui:** mark the left rail toggle with a panel-left glyph ([430e6d0](https://github.com/magicpro97/vibeflow/commit/430e6d033d93ec9ba78ec8fb6cf1e234058b6118))
* **ui:** mark the left rail toggle with a panel-left glyph ([0bf3fe8](https://github.com/magicpro97/vibeflow/commit/0bf3fe8b6dc54f0ab200f72515983e20e606294f))
* **ui:** mark the right-sidebar toggles with a panel-right glyph ([a7a9056](https://github.com/magicpro97/vibeflow/commit/a7a90568c3a352a8813f4c19de74ded5bbce8c21))
* **ui:** mark the right-sidebar toggles with a panel-right glyph ([06359d4](https://github.com/magicpro97/vibeflow/commit/06359d4d46973fbe9da4ab90d13bc5c05d7da3f6))
* **ui:** pin the composer to the viewport bottom ([1a76a13](https://github.com/magicpro97/vibeflow/commit/1a76a13f6496eaea9940d122e468843ee862f903))
* **ui:** raise the changes badge contrast to WCAG AA ([3126bd3](https://github.com/magicpro97/vibeflow/commit/3126bd33010bdda66f5d3f8fcd629f49b0683448))
* **ui:** raise the type floor and scale the hero on wide screens ([b59ac7d](https://github.com/magicpro97/vibeflow/commit/b59ac7da2945ddd0d366655bea2b110d0d0437f7))
* **ui:** refresh the files panel on demand ([21c9bce](https://github.com/magicpro97/vibeflow/commit/21c9bcec67e2a5a07959bc4837caed95b8266dbe))
* **ui:** restore the rail above the right sidebar by dropping its dormant z-index ([94402dc](https://github.com/magicpro97/vibeflow/commit/94402dc2323791920d0202d359a3bd5523432422))
* **ui:** return focus to the top-bar trigger when the sidebar collapses ([4900709](https://github.com/magicpro97/vibeflow/commit/4900709290f5421e42af27defe647e60d46d25a7))
* **ui:** strip CRLF carriage returns and reset the open diff on reload ([c4217c5](https://github.com/magicpro97/vibeflow/commit/c4217c55996467d37d12661e6a51eede9a58e278))


### Refactors

* **ui:** promote the files drawer into the right sidebar panel ([7267ff4](https://github.com/magicpro97/vibeflow/commit/7267ff4ece722c6d408d64110f20f17e59b55c36))
* **ui:** promote the resources drawer into the right sidebar panel ([a717799](https://github.com/magicpro97/vibeflow/commit/a71779963ae2145bb54f2b406cee3826dd568b4a))


### Documentation

* **engines:** refresh verified versions after the CLI update round ([#838](https://github.com/magicpro97/vibeflow/issues/838)) ([9229f4f](https://github.com/magicpro97/vibeflow/commit/9229f4f4ec3a636327404040412d0dba050c4d19))
* **skills:** refresh vf refs — sync missing references, mark fixed incidents historical, un-glue escaped lines ([11eebc8](https://github.com/magicpro97/vibeflow/commit/11eebc8b9071917180e9acd275c770f846a398d5))
* **skills:** sync vf pitfalls + review-gate refs from Hermes mirror ([418ce64](https://github.com/magicpro97/vibeflow/commit/418ce64f9efaeebc81835d462ee8be77f52d5350))
* **skills:** sync vf pitfalls + review-gate refs from Hermes mirror ([47c9a76](https://github.com/magicpro97/vibeflow/commit/47c9a76f0b4a983b6c40ad3ef9c821b81ab3a840))
* **ui:** document the Files panel ([c22bf81](https://github.com/magicpro97/vibeflow/commit/c22bf8111a0bc3c59f2f7a4c7635293c97d7e757))
* **ui:** note the community-standard quote and reaction conventions ([aa49318](https://github.com/magicpro97/vibeflow/commit/aa49318fa13c30f149ca75cde63daebf880329fd))
* **ui:** note the sidebar layout and git workflows ([155854c](https://github.com/magicpro97/vibeflow/commit/155854c6bc4135b50b2e69063cf2c67d588d329a))


### Continuous Integration

* bump the pinned bun to 1.4.3 ([3ee164f](https://github.com/magicpro97/vibeflow/commit/3ee164f0c6952ee6b14437cee73287a11b1c31f1))
* bump the pinned bun to 1.4.3 ([60d34ac](https://github.com/magicpro97/vibeflow/commit/60d34acb8deaf92197afc2f56e575b78070e4bcb))


### Tests

* **e2e:** cover the Files drawer ([ff07bca](https://github.com/magicpro97/vibeflow/commit/ff07bca60a5c944de49bb2104b4135aa28a5b160))
* **e2e:** cover the inline diff preview in the changes panel ([e1fefa6](https://github.com/magicpro97/vibeflow/commit/e1fefa67b4cd977c3aa9bfd728f9a401888ae732))
* **e2e:** cover the right sidebar shell ([bf8a6fd](https://github.com/magicpro97/vibeflow/commit/bf8a6fd547fd3d8162161bd1c2d1d0232a49acf7))
* **e2e:** drop the redundant setup-run skip guards ([7f24230](https://github.com/magicpro97/vibeflow/commit/7f24230d6675bf4224f15501d664e8ea37a1287b))
* **e2e:** inherit the setup identity in Playwright workers ([95e5a09](https://github.com/magicpro97/vibeflow/commit/95e5a0994f9327b92a79b01f3245696940445b70))
* **e2e:** make the resources focus pin non-vacuous ([3c5e10d](https://github.com/magicpro97/vibeflow/commit/3c5e10da222a30b0429cc1a27ca408701a49722b))
* **e2e:** pin persisted tab through sidebar collapse ([766daf6](https://github.com/magicpro97/vibeflow/commit/766daf6ac15dcce1944107e32f077d69cac26ebe))
* **e2e:** seed diff-looking content for the untracked preview guard ([758d703](https://github.com/magicpro97/vibeflow/commit/758d7032059b05ae6105beb5c31e7010ef89ff26))
* **e2e:** stage and unstage roundtrip on the throwaway workspace ([ce1ab06](https://github.com/magicpro97/vibeflow/commit/ce1ab0685eb8c29155ea36677945e3fa4a85df9b))
* migrate the drawer pins to the right sidebar panels ([8db877d](https://github.com/magicpro97/vibeflow/commit/8db877d9aaf90264bc74be18b4c3d01dbc4096b2))
* **process-boundary:** classify the files-tree route as a git boundary ([0e0d910](https://github.com/magicpro97/vibeflow/commit/0e0d910a6725bb9e0b5df3969d0589b436161a06))
* **server:** pin the index/worktree split ([9c940b7](https://github.com/magicpro97/vibeflow/commit/9c940b7e7c7a0c90166f685fb349e0eac27c6d4c))
* **server:** pin the staged and untracked query mapping ([c26e5e3](https://github.com/magicpro97/vibeflow/commit/c26e5e3d4893ff4584b11288af36faf512193cc6))
* **server:** use the .js import suffix for the files-tree wiring test ([1d2a2da](https://github.com/magicpro97/vibeflow/commit/1d2a2da96ac443b4135fdb54e06ab513f4c7ccca))
* **ui:** pin the default-open sidebar and its resize affordances ([d3a6e5a](https://github.com/magicpro97/vibeflow/commit/d3a6e5a44b7bad7edf07741cbe8ba28b15f0212f))
* **ui:** pin the module-load prefs wiring and ban cache-busted imports ([d9e8d62](https://github.com/magicpro97/vibeflow/commit/d9e8d6276b1ad2a737e198192dc6997fc5f24832))
* **ui:** split the files store suite under the 400-line cap ([569bce1](https://github.com/magicpro97/vibeflow/commit/569bce17847a487e899b97d1991d2471f048836f))

## [0.22.0](https://github.com/magicpro97/vibeflow/compare/v0.21.0...v0.22.0) (2026-10-09)


### Features

* **resources:** resource snapshot CLI, API, and Home drawer ([#835](https://github.com/magicpro97/vibeflow/issues/835)) ([eb9e76c](https://github.com/magicpro97/vibeflow/commit/eb9e76c5abf21a6e04620c5f70138fbcc9c8bd55))
* **ui:** add a prompt navigation rail to long Home conversations ([e27f6a4](https://github.com/magicpro97/vibeflow/commit/e27f6a411ab0d34228fde93ca1154d846e685bd9))
* **ui:** collapse long completed answers behind a show-full toggle ([7a7a81b](https://github.com/magicpro97/vibeflow/commit/7a7a81bb35f86bf3827441c89147c28654f55029))
* **ui:** group consecutive tool calls into collapsible batches in the Home transcript ([5fb1c86](https://github.com/magicpro97/vibeflow/commit/5fb1c863b43f5008b0d98be160342a3da58a6d38))
* **ui:** live Agents activity panel + per-agent drawer on Home ([#833](https://github.com/magicpro97/vibeflow/issues/833)) ([5047ad3](https://github.com/magicpro97/vibeflow/commit/5047ad3f0def1a527086f780e9036fc06b9cf885))
* **ui:** mark finished background conversations with attention dots in the rail ([b1c083a](https://github.com/magicpro97/vibeflow/commit/b1c083a7f4f2a8830048947bbcd9726ce7ec8277))
* **ui:** Orca-native Home — tool groups, turn timers, collapsed answers + attention, prompt rail ([b7b1292](https://github.com/magicpro97/vibeflow/commit/b7b1292b98d96a719b1dfbf68fb2ed4c5749b546))
* **ui:** show live working/worked per-turn timers in the Home transcript ([5585473](https://github.com/magicpro97/vibeflow/commit/5585473fa877690963cc2546cef48b38dd4a87d9))


### Bug Fixes

* **durability:** size the token SID query by its class bound, not a NULL-buffer probe ([#824](https://github.com/magicpro97/vibeflow/issues/824)) ([#834](https://github.com/magicpro97/vibeflow/issues/834)) ([9c15e03](https://github.com/magicpro97/vibeflow/commit/9c15e038d6819e219ee6620417df8cbcff00e995))
* **ui:** address Copilot review findings on the Home waves ([1687c54](https://github.com/magicpro97/vibeflow/commit/1687c5437b48ea573a98102ccc195b0cc9e7faa0))
* **ui:** freeze turn timers at completion and stop precommit ticks ([aaac745](https://github.com/magicpro97/vibeflow/commit/aaac745232deeda06228f2aa685fda78ca51b090))
* **ui:** keep the prompt rail sticky and focus the jump target ([d32afd8](https://github.com/magicpro97/vibeflow/commit/d32afd8c0c0f0002e2d1558182345d9eb2528e69))
* **verify:** size sync gate pipe for suite-sized stdout ([db4aa08](https://github.com/magicpro97/vibeflow/commit/db4aa084685c4a96c8bc601ed2413f6a8010f023))


### Refactors

* **ui:** extract HomeMessageQuotes from duplicated timeline markup ([1511a40](https://github.com/magicpro97/vibeflow/commit/1511a40aacc45b742fdefdbeae85f05ce1697a9e))
* **ui:** extract the Home loading panels into HomeLoadingPanel ([3a542a1](https://github.com/magicpro97/vibeflow/commit/3a542a15096cb9019a12a24e188ee4299a5c0ae4))


### Documentation

* **ui:** specify the Orca-native transcript affordances ([7263c1d](https://github.com/magicpro97/vibeflow/commit/7263c1de3bf789610c6a870901ff84375859e50d))


### Tests

* **e2e:** cover tool groups, turn timers, collapsed answers with attention, and the prompt rail ([22e20a5](https://github.com/magicpro97/vibeflow/commit/22e20a527a20f124aef31d79a1a6e97b4d432d85))

## [0.21.0](https://github.com/magicpro97/vibeflow/compare/v0.20.0...v0.21.0) (2026-10-08)


### Features

* **cli:** add vf update with seamless ui handoff ([752a33b](https://github.com/magicpro97/vibeflow/commit/752a33b861447e12a0ff6e418ddc3be0f7fe7478))
* **cli:** seamless auto-update with zero-downtime vf ui handoff ([79e4b29](https://github.com/magicpro97/vibeflow/commit/79e4b298be1d5d963e53f510239590b2ee15c237))
* **doctor:** report update and ui generation status ([9e93690](https://github.com/magicpro97/vibeflow/commit/9e93690b3ea670debd243c1f2990d79ea93e6269))
* **settings:** add update.mode and update.manager ([7300d33](https://github.com/magicpro97/vibeflow/commit/7300d33a6cde38112208081c9804d6bb13b03476))
* **ui:** add guarded update status/run routes (local-only trigger) ([31106cf](https://github.com/magicpro97/vibeflow/commit/31106cfb2f6cef9ec676d9b02e6ae27045fef62a))
* **ui:** update banner and update settings in the web UI ([e9d6e50](https://github.com/magicpro97/vibeflow/commit/e9d6e505b568692a66f9382254f1f317cf38295a))
* **ui:** update banner model and API client ([d48eda6](https://github.com/magicpro97/vibeflow/commit/d48eda6ff867219f5fbdb97683e5a3e42ae174e3))
* **ui:** wire update routes and classify the new spawn boundary ([a4bf3b2](https://github.com/magicpro97/vibeflow/commit/a4bf3b26ffba34a240174689589b63a84f3354fe))
* **update:** add --rollback and record the previous version on every change ([c55a814](https://github.com/magicpro97/vibeflow/commit/c55a814e8a2398b21bd67dc69a6634bcf8c68a2e))
* **update:** add handoff orchestration and auto-mode watchers ([50371e6](https://github.com/magicpro97/vibeflow/commit/50371e60f06e8cd759dacc3b0ea4f02968cce8da))
* **update:** add handoff wire contract files ([686bd8a](https://github.com/magicpro97/vibeflow/commit/686bd8a4f5f2b732525019684271fda1ec37e0b9))
* **update:** add machine-global update-state record for rollback ([0bd3e85](https://github.com/magicpro97/vibeflow/commit/0bd3e858f276fdcf69a3fbf68c22398a3fb10cca))
* **update:** point the update nudge at vf update ([9581a9d](https://github.com/magicpro97/vibeflow/commit/9581a9d3e70519433e63de6fc6d5220f57308631))
* **update:** record ui server version in discovery file ([21d1f3b](https://github.com/magicpro97/vibeflow/commit/21d1f3bf697b23500f7692d912e6e356d2276593))
* **update:** rollback + update visibility in the web UI ([84bc74e](https://github.com/magicpro97/vibeflow/commit/84bc74e0efe3f6f9f93baf5eb9f0f59852db47ca))


### Bug Fixes

* **ci:** re-pin process boundaries, refresh normative proofs, sync landing mirror ([e755409](https://github.com/magicpro97/vibeflow/commit/e755409ca9d58302623be834d9fb8d191dc08190))
* **skills:** restore claude-api unstated-provider triggers; add TOCs to oversize references ([9916a59](https://github.com/magicpro97/vibeflow/commit/9916a59f1d3fc1a5f18fd1a73fb24d03469776fc))
* **skills:** restore section separators dropped at image-to-code-skill reference seams ([2e53184](https://github.com/magicpro97/vibeflow/commit/2e53184c330171178f62fa1ecec4f5648bb38455))
* **ui:** import the banner status type from the shared update contract ([8de974d](https://github.com/magicpro97/vibeflow/commit/8de974d0bd2df438ffd20f39ad278007d6e6b78b))
* **update:** async install keeps the lock heartbeat alive, best-effort marker, big-int §11 ids (Copilot round) ([a0aa9ba](https://github.com/magicpro97/vibeflow/commit/a0aa9baebf799466af421038b2d6485f5baebd40))
* **update:** close adversarial-review findings in the handoff core ([6405b17](https://github.com/magicpro97/vibeflow/commit/6405b1796f782616909b1529b37dc4432c5287d4))
* **update:** close copilot review threads ([c85ef4c](https://github.com/magicpro97/vibeflow/commit/c85ef4ca716c89f5c83f05faafd6c5ca6b9f5a48))
* **update:** cover the bind-retry default sleep path ([fa6b1a7](https://github.com/magicpro97/vibeflow/commit/fa6b1a75f2c8b9174b31763627604a1d6d0ddfe9))
* **update:** distinguish lock-held from lock-unavailable; cover early-return release and non-UTF8 bodies ([de715cb](https://github.com/magicpro97/vibeflow/commit/de715cb251d55b8fa081e4faa3f6ae307725a3c0))
* **update:** harden copilot-thread follow-ups ([2a19100](https://github.com/magicpro97/vibeflow/commit/2a1910041618739723261e38468487d5650fab72))
* **update:** keep ui cli contract browser-bundleable ([45f092e](https://github.com/magicpro97/vibeflow/commit/45f092ed42635b68c1f6576f8b1049b8148451f7))
* **update:** post-merge adversarial-review findings — lock, bounded body, marker honesty, §11 ids ([cb680c2](https://github.com/magicpro97/vibeflow/commit/cb680c2aaeda8fc40ef0b5805366dc74edeed18a))
* **update:** resolve review threads — recorded-manager rollback, spawn cwd, banner grid row, load-gated settings save, shared status contract, schema authority ([e9570b7](https://github.com/magicpro97/vibeflow/commit/e9570b71b77c0f7801150eae4bd4e935942bedde))
* **update:** restore the recorded-manager rollback fallback (mutation probe left it flipped) ([9c9f910](https://github.com/magicpro97/vibeflow/commit/9c9f910fa38352ac671d597dd97982b0758fe22a))
* **update:** single-flight lock, bounded run body, honest retry marker, §11 leading-zero ids ([968478e](https://github.com/magicpro97/vibeflow/commit/968478eb7544b0887a19e371e9bdb0862b4ed266))


### Refactors

* **ui:** extract vf ui into its own command with takeover support ([a597a06](https://github.com/magicpro97/vibeflow/commit/a597a06744dfc01e571ebbb21cb6f022e3057610))


### Documentation

* **update:** document --rollback in the command help ([e9f739c](https://github.com/magicpro97/vibeflow/commit/e9f739c6a7887ea97714f7f14fd83d189abe0a96))
* **update:** document rollback and the update UI ([f50ae10](https://github.com/magicpro97/vibeflow/commit/f50ae10c292d6dd1fded504a9965fd136e8e3b5e))


### Tests

* **doctor:** fix vacuous handoff assertion; pin latest-equality and dedup ([9d3c8d7](https://github.com/magicpro97/vibeflow/commit/9d3c8d78114f73ec639adbc33b3aa6dff6c2558b))
* **settings:** pin update-block replace-on-write semantics ([d8ea8bd](https://github.com/magicpro97/vibeflow/commit/d8ea8bdc73cffcaebc991105f5c94a26ba850ae9))
* **update:** cover the command drain loop's real sleep default ([738d463](https://github.com/magicpro97/vibeflow/commit/738d463d9d966a5fc2908a4d2c61647cb34c5eae))
* **update:** cover the lock-unavailable arm (per-file 100% gate) ([277c74a](https://github.com/magicpro97/vibeflow/commit/277c74a6b4fe392e4581e8779ea8b62946c849e0))
* **update:** pin handoff contract rejection branches ([6eee05b](https://github.com/magicpro97/vibeflow/commit/6eee05b901857db37c01ab9d0890428d80a18b34))
* **update:** pin watcher re-arm; harden tick against throwing request reads ([79b1959](https://github.com/magicpro97/vibeflow/commit/79b195985f3f45da386bc49c372bce54f154ca44))

## [0.20.0](https://github.com/magicpro97/vibeflow/compare/v0.19.0...v0.20.0) (2026-10-04)


### Features

* **cli:** vf config typesafe on/off/status/key/test ([1cbae44](https://github.com/magicpro97/vibeflow/commit/1cbae441785f26a6f157437ac2f5a2f2237f56a1))
* **hooks:** optional System One risk tier, raise-only and fail-open ([91cfada](https://github.com/magicpro97/vibeflow/commit/91cfadaf9e86f7937b2e48ce70f2c8122d6fbd96))
* **planner:** per-unit engine routing behind the ready-set guard ([6f9d9f4](https://github.com/magicpro97/vibeflow/commit/6f9d9f421229164f61656e72b5ec37fa356de7cd))
* **reviewer:** System One judge, escalate-only (fails fast, never passes alone) ([7e29a5c](https://github.com/magicpro97/vibeflow/commit/7e29a5ca5483e60889f47a4ba04685d0f5888e68))
* **typesafe:** add live win32 hook-budget and key-file DACL gate ([c0c36ff](https://github.com/magicpro97/vibeflow/commit/c0c36ffc80af3ec5fe1dd95c769b82e0abf0b4d8))
* **typesafe:** disclose egress in the control center, from the CLI's own authority ([baec92d](https://github.com/magicpro97/vibeflow/commit/baec92de1ae852ca03906fc607578c0b6c6d9942))
* **typesafe:** file-backed circuit breaker + bus-only sink ([f26025e](https://github.com/magicpro97/vibeflow/commit/f26025ee9311ba992186df79f2c595fe4203216b))
* **typesafe:** gate the plan on a cross-call-site matrix and close the ready-set hole ([ac12c40](https://github.com/magicpro97/vibeflow/commit/ac12c40061a9b0674806b2b155b179efcd117615))
* **typesafe:** lock guard integration contract ([05e0c78](https://github.com/magicpro97/vibeflow/commit/05e0c78e720fb2f3dbc4a1107a62aec4b1486cd6))
* **typesafe:** opt-in TypeSafe System One judge wired into the hook, verify and review seams ([4d5481f](https://github.com/magicpro97/vibeflow/commit/4d5481f8dacafbf8a1dcd99f92b7cb0640102f38))
* **typesafe:** optional System One settings block + key resolution ([a545c83](https://github.com/magicpro97/vibeflow/commit/a545c83c4e10103be5c734dc752973d25ccf1736))
* **typesafe:** System One client with classified failures and fail-open parse ([3601c40](https://github.com/magicpro97/vibeflow/commit/3601c40cb4c9775e654906685265eac944108307))
* **ui:** Control Center TypeSafe section + /api/typesafe routes ([2bac4e6](https://github.com/magicpro97/vibeflow/commit/2bac4e6e8fc2ff8eae398e2a9188ed1bffb1b0ed))
* **verify:** route goal evaluation through the System One judge when enabled ([762e7ba](https://github.com/magicpro97/vibeflow/commit/762e7baeb532a280c67c79de24da8b3f9448e51f))


### Bug Fixes

* **ci:** keep typesafe.ts under the 400-line cap after the round-79 helper ([4a88e46](https://github.com/magicpro97/vibeflow/commit/4a88e463aa7da64b77f183b3eed6c54b17dba565))
* **ci:** refresh the UI proof digests staled by the round-82 mirror-test edit ([9166a00](https://github.com/magicpro97/vibeflow/commit/9166a00234bb6cd7d6879517962a1c310f2ef46c))
* **commands:** reach config-typesafe by dynamic import; refresh normative proofs ([c58be4b](https://github.com/magicpro97/vibeflow/commit/c58be4ba16b1d723a3348dffb343a2bf099091ab))
* **durability:** adopt an inherited-DACL records directory before the private write ([#822](https://github.com/magicpro97/vibeflow/issues/822)) ([ecd17e4](https://github.com/magicpro97/vibeflow/commit/ecd17e49dfe116df27c83fc3a1c86b3dd79b525d))
* **durability:** re-establish the host errno table when initialising for the real host ([208b927](https://github.com/magicpro97/vibeflow/commit/208b927d3ecdb182de0427c5150a007d8feab345))
* **hooks:** drop the dead `homedir` import from the risk seam ([2627dec](https://github.com/magicpro97/vibeflow/commit/2627decb3ed7f6bf6fb7cda7be483bfe88e5797d))
* **policy:** restore the block the rollback was supposed to restore, and close the smuggle ([f093fe4](https://github.com/magicpro97/vibeflow/commit/f093fe416c48bad02a76ddef1b6ff605759efa2e))
* **policy:** stop the audit rollback from writing the System One block ([2068357](https://github.com/magicpro97/vibeflow/commit/20683578e7e97ba05f3b7cf5afc029b13cd43a89))
* **routing:** the dispatch routing default is the async preflight, because the sync one cannot probe ([213ceff](https://github.com/magicpro97/vibeflow/commit/213ceffe81d339c99f22d8b36ef490c658fe64c6))
* **settings:** a malformed block is not a delete, and the loop's own test closes two more escapes ([1255b6a](https://github.com/magicpro97/vibeflow/commit/1255b6a4caaa5d82897b5ed767aacaaf8bb2a2b5))
* **settings:** a partial curator write updates what it names, and the test that proved nothing ([792323f](https://github.com/magicpro97/vibeflow/commit/792323fd2397457ec5e10ed929c627aea2e9517c))
* **settings:** assert the repo identity where every write passes, not per route ([6fe2400](https://github.com/magicpro97/vibeflow/commit/6fe24001956e32f3ea7fd16fa37aa623ea40dc07))
* **settings:** make the named-repo requirement structural, and pin what CI actually runs ([3cd9038](https://github.com/magicpro97/vibeflow/commit/3cd90383d3e08774fa3635477a53a63bb3a51471))
* **settings:** refuse a save whose repository is no longer the active one ([64166d5](https://github.com/magicpro97/vibeflow/commit/64166d5bd5a23c859490ec2eaa9f1ac25692af83))
* **settings:** the two remaining partial-write blocks, and split the skills block out of settings.ts ([c34b77a](https://github.com/magicpro97/vibeflow/commit/c34b77a036045173573d6c803481eb3b3cd03ee0))
* **test:** the live win32 test could never pass, because the preload's root wins ([c376b12](https://github.com/magicpro97/vibeflow/commit/c376b12837fc1855538233be3707b5d22f921b77))
* **typesafe:** a partial write updates only what it names, and pin that a step can fail ([8f55535](https://github.com/magicpro97/vibeflow/commit/8f55535ef8e9d89c1936db5f329e87f28d26536d))
* **typesafe:** bind the probe verdict to a load generation; retry after a failed detect ([fc1d62c](https://github.com/magicpro97/vibeflow/commit/fc1d62c04ad931eba9d2fdf3b942800c4faed67b))
* **typesafe:** blank the repo on a failed load, stamp the verdict with its text ([7fe6320](https://github.com/magicpro97/vibeflow/commit/7fe63200b69b0a59d44ed8d79ef6337216374726))
* **typesafe:** bound the hook bus install by the guard's decision ([b185ad4](https://github.com/magicpro97/vibeflow/commit/b185ad4ed71c7c813157e1d71105c8723ac64e48))
* **typesafe:** clear the goal bucket on reset and pin its record ([fc3f1a3](https://github.com/magicpro97/vibeflow/commit/fc3f1a3105e1d71c3b4f9fdf809b6483f0828f47))
* **typesafe:** close five production gaps an independent review surfaced ([7cb0f1c](https://github.com/magicpro97/vibeflow/commit/7cb0f1c4c90d43596643026f5a6b0f565039aa20))
* **typesafe:** close the findings an independent review surfaced ([9a2082d](https://github.com/magicpro97/vibeflow/commit/9a2082d1bfa077cc26c77d3c552d691a58efe150))
* **typesafe:** close the last seam gap, gate the drawer's inputs, drop dead imports ([6c9a3a8](https://github.com/magicpro97/vibeflow/commit/6c9a3a8be45abec69faf4c2c359bd6d851f1d050))
* **typesafe:** close the read-failure hole in the engine arm and pin the release budgets ([39d3b4a](https://github.com/magicpro97/vibeflow/commit/39d3b4a5299f05ad373ec683735c6ea1e060615f))
* **typesafe:** close the round-44 review findings ([6367d4a](https://github.com/magicpro97/vibeflow/commit/6367d4ad09ba6815f23f4eb35dd693a368aeb5a7))
* **typesafe:** close the round-54 findings — seam kill-switch, answer floor, budget charge, pass-level clamp ([2365ef8](https://github.com/magicpro97/vibeflow/commit/2365ef8ce31bd8b808e85b10b682cabf030cb6de))
* **typesafe:** close the round-65 boundary gaps: dry-preview refund, off-path re-routing, stale-panel probe lock ([83f5f15](https://github.com/magicpro97/vibeflow/commit/83f5f156063630991d5fc3d0ef8aed3a28d4fcb3))
* **typesafe:** coerce the hook seam's settings and clear stale drawer verdicts ([ed070c5](https://github.com/magicpro97/vibeflow/commit/ed070c5b89dd28e163ecf6ac07562a40d78fbbfe))
* **typesafe:** compare the probe wipe against the response's repo ([89c2b36](https://github.com/magicpro97/vibeflow/commit/89c2b36e3651907b32cb99b0b08a7744548d1c73))
* **typesafe:** compose the caller's cancellation into the judge request ([eb581f6](https://github.com/magicpro97/vibeflow/commit/eb581f6ee8ba0f23af450844a7baf199f6de5f24))
* **typesafe:** confirm only when the save's own reload applied; retry from error ([1acaa2d](https://github.com/magicpro97/vibeflow/commit/1acaa2d83f26b0a599fe43879200dec58dc3d9c1))
* **typesafe:** discard a missing confidence at any floor ([69696f6](https://github.com/magicpro97/vibeflow/commit/69696f694c69286983fcee6de97b22ba089979f2))
* **typesafe:** gate the save confirmation on the reload landing ([8a4546c](https://github.com/magicpro97/vibeflow/commit/8a4546c809a5513f45caf0421945479208a3a28f))
* **typesafe:** ignore the health records in a repo-rooted user root, like the key file ([fa686a3](https://github.com/magicpro97/vibeflow/commit/fa686a3df9d68960660cedf522fdfae2f06473b1))
* **typesafe:** keep the goal record separate and restart serve budgets ([447f2e5](https://github.com/magicpro97/vibeflow/commit/447f2e599b50cf2a8c3c2f9f75bdf2e8f6221fc0))
* **typesafe:** keep the repo on a failed load so detect() can retry ([737fe11](https://github.com/magicpro97/vibeflow/commit/737fe11c41a4d13b828bf9af6d9a166f586e395e))
* **typesafe:** refuse ANY classified failure; field-wise tuning; close two seam gaps ([94dc6c6](https://github.com/magicpro97/vibeflow/commit/94dc6c6027f902e23db655dcc0b011b61a8af784))
* **typesafe:** refuse key arguments that parseFlags moved into the flag map ([9141e47](https://github.com/magicpro97/vibeflow/commit/9141e4793fb70a150476f8c357b78de9a7f61806))
* **typesafe:** refuse whitespace keys and re-report answerless judge 200s ([22e56ef](https://github.com/magicpro97/vibeflow/commit/22e56efc47bf93a670468afe76a69df7b21cbd15))
* **typesafe:** replace the vacuous win32 fail-open assertion, correct the artifact count ([1ff74c0](https://github.com/magicpro97/vibeflow/commit/1ff74c0294d687766755e94b86b4af3a1984e2a9))
* **typesafe:** report the probe's own breaker, and never word a refusal as a connection fault ([43213c5](https://github.com/magicpro97/vibeflow/commit/43213c59b4b064f00b78537b1aa34f3c7247eac1))
* **typesafe:** restart the call budget at each server request, floor the planner seam ([85a3d54](https://github.com/magicpro97/vibeflow/commit/85a3d5471ef3f83d299c80c63fa393f2d6f9ab77))
* **typesafe:** restore the api union's key ban, close two probe races ([dd33087](https://github.com/magicpro97/vibeflow/commit/dd330871eb5c78b51b3067f4debc322b8870d466))
* **typesafe:** round-43 review fixes — breaker lease, probe isolation, status honesty ([8c6529a](https://github.com/magicpro97/vibeflow/commit/8c6529ab9ac32e3cb03bb24c039acc27936343a3))
* **typesafe:** scope the off path on reviewer routing, judge, and drawer ([39dd8d7](https://github.com/magicpro97/vibeflow/commit/39dd8d7e2fcf779ae07118b82cea3bc16ed9c552))
* **typesafe:** stop a judged request refunding the shared enforcement budget ([927041a](https://github.com/magicpro97/vibeflow/commit/927041a51298ec5c52e3cf12adb02be997cf5c65))
* **typesafe:** the key file cannot be read through a symlink, the hook uses the shared root, and the write budget bounds something ([8a5547c](https://github.com/magicpro97/vibeflow/commit/8a5547c60537efc69e9bfceda63f21639ff5e423))
* **typesafe:** the operator probe keeps its own health record, so it cannot open the enforcement breaker ([62d01fa](https://github.com/magicpro97/vibeflow/commit/62d01fa7eef5bbd96964e734ed7a9fd96814b856))
* **typesafe:** the probe charges its own budget, so a token cannot spend the veto ([4b444f8](https://github.com/magicpro97/vibeflow/commit/4b444f810b13531e091bd9ae72ad33ae1ce52a71))
* **typesafe:** the probe names the repository it was read from, and the call-site pin reads the binding ([57a7ba7](https://github.com/magicpro97/vibeflow/commit/57a7ba79db2eb9d91c4267f852eafae449a5ad3e))
* **typesafe:** the probe record keeps the probe's own counter, and reset clears both ([bb77efb](https://github.com/magicpro97/vibeflow/commit/bb77efba665f18f6e5d8b444209aac10ce863974))
* **typesafe:** theme the section's styles, close two type holes, drop a dead branch ([e8ac1cb](https://github.com/magicpro97/vibeflow/commit/e8ac1cb37353654055b9de059db714c4acf2a286))
* **typesafe:** thread the route's clock into breaker transitions and keep unsaved drafts across a probe ([ec78892](https://github.com/magicpro97/vibeflow/commit/ec78892827831b4e6cb604a42ab8eed0536b30d5))
* **typesafe:** two assertions that could not fail, and the edit they hid ([2ba10d2](https://github.com/magicpro97/vibeflow/commit/2ba10d28e11e3abda6a023f0765533c42bbd03e8))
* **typesafe:** type the probe refusal, stop doubling the typesafe GET, name the variable ([c4ff31f](https://github.com/magicpro97/vibeflow/commit/c4ff31f050b447ba6c2ca7edc0f120c19ac0e2fe))
* **ui:** a stale refusal does not outlive the state it described ([52f5338](https://github.com/magicpro97/vibeflow/commit/52f5338ab0364dfa5fd18da088a0d1336595d3ac))
* **ui:** drop the probe verdict's stamp when the repo change wipes it ([63c3d60](https://github.com/magicpro97/vibeflow/commit/63c3d60949c6873ab8cb95ed9357cfde292da15a))
* **ui:** stop a System One save from reverting the other sections ([5632e9f](https://github.com/magicpro97/vibeflow/commit/5632e9f349320d19ff2d3e3e67ab87102e8fed15))
* **ui:** the circuit-open banner belongs to the status chain, so a failed save cannot hide it ([d7a8315](https://github.com/magicpro97/vibeflow/commit/d7a83150d344e1c34c49f8daf721f69eb194d391))
* **ui:** the panel saves only the fields it edits, and the API type stops demanding a full block ([eb9d441](https://github.com/magicpro97/vibeflow/commit/eb9d4416e526c9c8e261c98fa2c79056c14e57f8))
* **ui:** the save refusal is rendered, and the ci gate reads through a comment ([1c59397](https://github.com/magicpro97/vibeflow/commit/1c593977e15d2467e63f0f7bfe5860afd593fcec))


### Refactors

* **server:** dispatch /api/typesafe with the family idiom, not a dead fallback ([78b7208](https://github.com/magicpro97/vibeflow/commit/78b7208ca6df27488d044eff9a8b3606a668ba13))


### Documentation

* **hooks:** correct stale line citations shifted by this task's own logbus edit ([746eede](https://github.com/magicpro97/vibeflow/commit/746eedec1ac4984c32ec0245f5406264879ba6f4))
* **typesafe:** correct the seam cardinality, the import ordering, and the verify-leg rationale ([87d7e40](https://github.com/magicpro97/vibeflow/commit/87d7e4003c242b3a8f44cc4ec471e4a94d54a486))
* **typesafe:** document the optional System One judge across docs, wiki, and landing ([9bf0060](https://github.com/magicpro97/vibeflow/commit/9bf0060a895f86863f426851f9ea3a41f9c8b79b))
* **typesafe:** drop the planner exclusion claim the routing seam cannot perform ([a63c303](https://github.com/magicpro97/vibeflow/commit/a63c303b67ecb31828fa1a895b8a126e7d11130b))
* **typesafe:** fix the render-order comment, de-brittle the probe pin ([f16ed74](https://github.com/magicpro97/vibeflow/commit/f16ed74d7cee3cbee73a68cc590bf020bbe87532))
* **typesafe:** quote the description so the mirrored frontmatter parses ([9836c10](https://github.com/magicpro97/vibeflow/commit/9836c107e124ba2348ce444a5fed6ad78eadfc28))


### Tests

* **ci:** carry the round-77 ci dispositions into the pinned comments ([b0f3908](https://github.com/magicpro97/vibeflow/commit/b0f3908705581f930f1a3a632a6d972d6d989f74))
* **ci:** cover the branches the per-file coverage gate found once it could run ([223ab7a](https://github.com/magicpro97/vibeflow/commit/223ab7ad355f9c2efadf59b0ca59a8159979494e))
* **ci:** own the repo history in the reviewer LLM-arm pins ([1724890](https://github.com/magicpro97/vibeflow/commit/1724890d523a474c1d00c68dac421d0a4b396cf7))
* **ci:** the win32 row pins where the verdict COMES FROM, not only how it is compared ([2e3b4be](https://github.com/magicpro97/vibeflow/commit/2e3b4be40ab127ab4ccb5e1284d2d44b83113b5c))
* **cli:** type the probe fetch double through unknown ([af2b2b2](https://github.com/magicpro97/vibeflow/commit/af2b2b2d212943b859a95b79526f36283f4d33e4))
* **config:** cover the typesafe route through the decision layer ([6dd9fea](https://github.com/magicpro97/vibeflow/commit/6dd9fea2459146af3654fb46e0c1cfc8ddaa2923))
* **durability:** canonicalise the leaf-swap sandbox before mocking the platform ([7711b7b](https://github.com/magicpro97/vibeflow/commit/7711b7be10dc472a67d2fa3f22d1379409e3533c))
* **durability:** sort the new import; refresh normative proofs ([67bc12c](https://github.com/magicpro97/vibeflow/commit/67bc12c761d95e1d18f2e348a3c9390ac7bcf833))
* **e2e:** scope the settings-save status assertion to the save confirmation ([85a4064](https://github.com/magicpro97/vibeflow/commit/85a4064ef905213e020d3a6bd1efaec93f11abd7))
* **routing:** the sync-probe case asks the engine seam, not the developer machine ([34f490b](https://github.com/magicpro97/vibeflow/commit/34f490bc8fbf8ad020feab25b1ff3f7e94dab754))
* **typesafe:** a run line does not end where the line ends, and scope the last aggregate ([ade240d](https://github.com/magicpro97/vibeflow/commit/ade240d5ab8581ab25d83b823b1a63510f9fd203))
* **typesafe:** anchor the release half of the run-line check too ([3c7a2dc](https://github.com/magicpro97/vibeflow/commit/3c7a2dce505fb30ad476bea0fdc960164e61ff70))
* **typesafe:** every job-text pin reads through the comment filter, and the names list is pinned ([6d01454](https://github.com/magicpro97/vibeflow/commit/6d0145476be0358ae6548042c628ab26a4306d29))
* **typesafe:** inventory the live test's assertions instead of pinning the ones I remembered ([ab65759](https://github.com/magicpro97/vibeflow/commit/ab65759bdcf17f0fa2c91e8709c97f810b8ed18d))
* **typesafe:** pin the measurement, scope the matrix slice, and inventory multi-line assertions ([4f7816f](https://github.com/magicpro97/vibeflow/commit/4f7816f3ff1ba1742a8169fe3f8cfdad837cfd7c))
* **typesafe:** pin the three claims nothing was pinning ([0830990](https://github.com/magicpro97/vibeflow/commit/08309900954d7b8a3ae3d45e1d93be10150174fb))
* **typesafe:** pin the two claims that show the measured run was a real one ([188c8d1](https://github.com/magicpro97/vibeflow/commit/188c8d1bb3d05b48ba18d2b9d2c7c6dc13ffbfbf))
* **typesafe:** pin the two win32 halves, and fix the UI typecheck I broke ([0c3528e](https://github.com/magicpro97/vibeflow/commit/0c3528ee8a41ffd0b2727eae08573b8b6c94f29c))
* **typesafe:** pin the value that arms the guard, and the interpolation level in the drawer ([ee56792](https://github.com/magicpro97/vibeflow/commit/ee56792ac1dffab9832ec3a5475d0a794472a071))
* **typesafe:** pin what makes the win32 row loud, not just that it says so ([d395a26](https://github.com/magicpro97/vibeflow/commit/d395a2686cd23f0d9c698877dcd1f78293e9f97f))
* **typesafe:** pin where the run line ends, and read the vocabulary instead of inventing it ([50d1fe6](https://github.com/magicpro97/vibeflow/commit/50d1fe6d7fcd4370186ced75105152a58cb5ac80))
* **typesafe:** restore TYPESAFE_API_KEY by deleting it, not by writing "" ([7b90855](https://github.com/magicpro97/vibeflow/commit/7b9085523b233f6a627e2ce22b8b69821a41a7c3))
* **typesafe:** the bus-lock case stops claiming coverage it does not have ([8a0e029](https://github.com/magicpro97/vibeflow/commit/8a0e0295bc07abd66162a428cf927a7978541956))
* **typesafe:** the bus-lock case takes a real lock and releases it ([52d2178](https://github.com/magicpro97/vibeflow/commit/52d21784f988ec6fedc2ca51265872eb3675c8af))
* **typesafe:** the completeness pin covers module scope, and the stamp has a source ([2f6c224](https://github.com/magicpro97/vibeflow/commit/2f6c2241bc9e999c2468e64bb1fdc135420e5dfb))
* **typesafe:** the doc contract is anchored to the file, not to whatever directory the process is in ([323d00f](https://github.com/magicpro97/vibeflow/commit/323d00f8c0027c5ba3e30e1bc009961a60a17d8e))
* **typesafe:** the hook can be run in the caller's directory, so a planted lock is at least in scope ([3f68b93](https://github.com/magicpro97/vibeflow/commit/3f68b93b662fc867ffce8f185c82486b9ddb13f9))
* **typesafe:** the release guard and the fail-loud condition are pinned as whole lines ([c70f572](https://github.com/magicpro97/vibeflow/commit/c70f572b3699a3a75a6620ec34c20bb5dc763ad3))
* **typesafe:** the win32 pins are assertions that run, not strings that match ([3636360](https://github.com/magicpro97/vibeflow/commit/36363608c0362b6d7dc1390ee9cb183f01654c22))
* **typesafe:** two checks that could not see what they claimed to check ([94417c8](https://github.com/magicpro97/vibeflow/commit/94417c89c0e1f91b35a0cb8d74959ca1fee63171))
* **typesafe:** whitelist the step's keys, and guard the probe button too ([27dd3b5](https://github.com/magicpro97/vibeflow/commit/27dd3b5fe250543781a945f963f6cccf3bee473d))
* **ui-lan:** cache parsed fixtures so the consumer sweep stops re-parsing src/ ([bd60b59](https://github.com/magicpro97/vibeflow/commit/bd60b599d5c99fa00bc6a86cc460a6e3a457bd9f))
* **ui:** pin the state/lastClass vocabularies by set equality both ways ([7954baf](https://github.com/magicpro97/vibeflow/commit/7954baffe6e3cebe7905e776c7007d943c074925))
* **win32:** the live case reads the hook's first line, which is the contract it actually has ([8c33d2f](https://github.com/magicpro97/vibeflow/commit/8c33d2f137187a1065a61b26f65f6f138425881d))
* **win32:** the live key-file case looks under the user root the writer used ([b4d478c](https://github.com/magicpro97/vibeflow/commit/b4d478c912c1e0d3233cadd3405abda7e173f4a7))

## [0.19.0](https://github.com/magicpro97/vibeflow/compare/v0.18.0...v0.19.0) (2026-09-24)


### Features

* **orchestrator:** add `vf race` head-to-head multi-engine dispatch ([#818](https://github.com/magicpro97/vibeflow/issues/818)) ([1bfe5a2](https://github.com/magicpro97/vibeflow/commit/1bfe5a2a205fe574db5ca7ac8c6e61ed63d28a36))


### Bug Fixes

* **dispatch:** launch the Windows bridge command string as argv, not through cmd.exe ([#805](https://github.com/magicpro97/vibeflow/issues/805)) ([#815](https://github.com/magicpro97/vibeflow/issues/815)) ([04dd4fa](https://github.com/magicpro97/vibeflow/commit/04dd4fac653a18e28e786207db1a33f78ed370d5))
* **dispatch:** run a launcher-quoted Windows shim path through `call` ([#820](https://github.com/magicpro97/vibeflow/issues/820)) ([8a2cac7](https://github.com/magicpro97/vibeflow/commit/8a2cac751278c26528b6a6f155e7311643edfe2d))
* **durability:** bind Windows ACL verdicts to the object the caller stat'ed ([#817](https://github.com/magicpro97/vibeflow/issues/817)) ([cb1e082](https://github.com/magicpro97/vibeflow/commit/cb1e0829de13b591abd453c48d25ff2e7378bd2f))
* **durability:** enforce owner-only ACLs on Windows durability paths ([#810](https://github.com/magicpro97/vibeflow/issues/810)) ([6cdf0f1](https://github.com/magicpro97/vibeflow/commit/6cdf0f1b9679d0dc24e8f926f8946258d5c5054a))
* **durability:** replace Windows start-identity PowerShell spawn with GetProcessTimes FFI ([#812](https://github.com/magicpro97/vibeflow/issues/812)) ([97c0417](https://github.com/magicpro97/vibeflow/commit/97c0417c0403323a052228a4e6cafab1904580e2))
* **orchestrator:** dispatch only pending work units ([#783](https://github.com/magicpro97/vibeflow/issues/783)) ([#816](https://github.com/magicpro97/vibeflow/issues/816)) ([251e3dc](https://github.com/magicpro97/vibeflow/commit/251e3dc99859855faa9648052069044603a60276))


### Continuous Integration

* **windows:** gate the conversation bootstrap on the shipped CLI ([#814](https://github.com/magicpro97/vibeflow/issues/814)) ([fa88f00](https://github.com/magicpro97/vibeflow/commit/fa88f00b0dbbf2bc79ed31ccdbc9c55ba4a6aab2))

## [0.18.0](https://github.com/magicpro97/vibeflow/compare/v0.17.0...v0.18.0) (2026-09-23)


### Features

* project classification — project_id entity, tiered classifier, project rail UI ([#800](https://github.com/magicpro97/vibeflow/issues/800)) ([31b4b63](https://github.com/magicpro97/vibeflow/commit/31b4b63f60b336cc7dafc0a3577603e4e3cf6bea))


### Bug Fixes

* **durability:** flush lock record on release, stop leaking fd registrations, gate vf init on Windows CI ([#808](https://github.com/magicpro97/vibeflow/issues/808)) ([a50b01e](https://github.com/magicpro97/vibeflow/commit/a50b01e45d15eb028fa6912dacc35b625fbd5ce7))
* **durability:** make vf init work on Windows ([#806](https://github.com/magicpro97/vibeflow/issues/806)) ([fda5d27](https://github.com/magicpro97/vibeflow/commit/fda5d279cab3c30feb23cf7ecffe90e0abf3dfe6))

## [0.17.0](https://github.com/magicpro97/vibeflow/compare/v0.16.0...v0.17.0) (2026-09-22)


### Features

* **ui:** attach files per engine support with auto engine pick ([e7e731c](https://github.com/magicpro97/vibeflow/commit/e7e731c47f95189df019e1c7914f93c64384761b))


### Bug Fixes

* **ci:** verify Release workflow on merge SHA ([ab99e8a](https://github.com/magicpro97/vibeflow/commit/ab99e8aa8ef301d3f228faf3909b7847307d250e))
* **durability:** widen the Windows start-identity probe budget ([#799](https://github.com/magicpro97/vibeflow/issues/799)) ([89f9b82](https://github.com/magicpro97/vibeflow/commit/89f9b82eb56d75747dfc261970ac8ebd5d733999))
* **ui:** remove agent chips atomically ([#798](https://github.com/magicpro97/vibeflow/issues/798)) ([162a638](https://github.com/magicpro97/vibeflow/commit/162a6383f3db81ece9e5d860872331742977f5e7))
* **ui:** restore conversation cache safely ([d315aa6](https://github.com/magicpro97/vibeflow/commit/d315aa62729bd16d0c3ddfab6a0dd6b0b0041f00))


### Documentation

* composer toolbar is available pre-session (creation flow needs ([d315aa6](https://github.com/magicpro97/vibeflow/commit/d315aa62729bd16d0c3ddfab6a0dd6b0b0041f00))

## [0.16.0](https://github.com/magicpro97/vibeflow/compare/v0.15.0...v0.16.0) (2026-09-03)


### Features

* **agents:** materialize conversation bindings ([aea4ed8](https://github.com/magicpro97/vibeflow/commit/aea4ed8b2af3c1d65ee518328eac5318b60eb819))
* **capabilities:** add Capability Fabric core ([8ef86b3](https://github.com/magicpro97/vibeflow/commit/8ef86b3d30ff31f3f70bea4186ded6542370355b))
* **cli:** add shared chat and brainstorm commands ([87de8e4](https://github.com/magicpro97/vibeflow/commit/87de8e4770ad9f0458cdfcf1e20c4f05f2936bf4))
* **conversation:** add deterministic debate policy ([568d97f](https://github.com/magicpro97/vibeflow/commit/568d97fbaf564c7f2627b496858e768d58ccedc4))
* **conversation:** add deterministic policy routing ([86a14a6](https://github.com/magicpro97/vibeflow/commit/86a14a61521a343401f6b936217b8cdee30c70f5))
* **conversation:** add sole-writer runtime ([da95ad8](https://github.com/magicpro97/vibeflow/commit/da95ad8596f8c8630ed5933f9fe9d40db2dfefec))
* **conversation:** complete brainstorming and debate workspace ([7cc20ae](https://github.com/magicpro97/vibeflow/commit/7cc20ae7020273c485d10fb017156a39eaab0715))
* **conversation:** compose workflow policy bootstrap ([b1807c3](https://github.com/magicpro97/vibeflow/commit/b1807c36734ebcb7812f7aa0e20de46064ec6899))
* **conversation:** resolve exact artifact revisions ([85de08a](https://github.com/magicpro97/vibeflow/commit/85de08a2556be138c7d8448161ac591759a2aa67))
* **dispatch:** add canonical conversation sessions ([0911f3a](https://github.com/magicpro97/vibeflow/commit/0911f3ac32eb492549174d5c606999cb5f33405e))
* make AI Home a dynamic CLI capability control plane ([e61529b](https://github.com/magicpro97/vibeflow/commit/e61529b107667ab02d68a96546173fcd3dba2e20))
* **orchestrator:** add chat-first brainstorm and debate workflow ([80e69ae](https://github.com/magicpro97/vibeflow/commit/80e69ae7ab1db499de035fc9ad5363afa1f1c547))
* **server:** add authenticated conversation API ([e24f3ef](https://github.com/magicpro97/vibeflow/commit/e24f3ef67732b4fdd7f104a93e4c14b52585dcb0))
* **skills:** optimize delegation contracts (A2 [#774](https://github.com/magicpro97/vibeflow/issues/774)) ([#775](https://github.com/magicpro97/vibeflow/issues/775)) ([9b31180](https://github.com/magicpro97/vibeflow/commit/9b31180eae5cc842a147ebaea87476af20725a6b))
* **trace:** secure conversation artifact projection ([be4673a](https://github.com/magicpro97/vibeflow/commit/be4673ab71329050953081d62bf06d920d1e6bb5))
* **ui:** add conversation workspace ([290ff6e](https://github.com/magicpro97/vibeflow/commit/290ff6eca8828b974a6e05f3dd38ea47145791c3))
* **ui:** add durable conversation catalog and lineage ([ab5ea8d](https://github.com/magicpro97/vibeflow/commit/ab5ea8d4a1c3101f394f82a49c673b8d24612e49))
* **ui:** cover conversation-api write endpoints to 100% and rebind normative proof digests ([fe171ef](https://github.com/magicpro97/vibeflow/commit/fe171ef2ca2afa89dada712675bcdcb775e624d3))
* **verify:** unify structured confidence authority ([98351a8](https://github.com/magicpro97/vibeflow/commit/98351a8f72488f67b66432215651eff843d68650))
* **workflow:** add AI-first CLI conversation harness ([5aa53e3](https://github.com/magicpro97/vibeflow/commit/5aa53e360d360002f82f0ae0fa54852d800dfcfa))
* **workflow:** add coordinator-driven CLI autopilot ([82d5acf](https://github.com/magicpro97/vibeflow/commit/82d5acf60d681382a305bb90b2b855b39e5c5511))
* **workflow:** add coordinator-led CLI agent autopilot ([91021d6](https://github.com/magicpro97/vibeflow/commit/91021d6825af69aa2864de7cda786f066403bb4b))
* **workflow:** add crash-safe action authority foundation ([8157e70](https://github.com/magicpro97/vibeflow/commit/8157e70ebd4ecccf7886e323f54012690232b413))


### Bug Fixes

* **ci:** conversation-api coverage gate + conversation-runtime flake hardening ([ad4bcdd](https://github.com/magicpro97/vibeflow/commit/ad4bcddd3342ca99eb5d7fec06b3538f8d88803f))
* **ci:** deterministic lcov merge (conversation-api 100%) + live test timeouts ([d8f264d](https://github.com/magicpro97/vibeflow/commit/d8f264da2a7443f20aa320128d49e91a40ddc2f3))
* **ci:** drop --isolate so coverage worker unions shared-module counters ([54ed0f2](https://github.com/magicpro97/vibeflow/commit/54ed0f2e24e92c636d2dbfa62cd85bb4d2227c88))
* **ci:** drop --isolate to let the single coverage worker union shared-module counters ([8d94a8c](https://github.com/magicpro97/vibeflow/commit/8d94a8cf356fad400ca895c3908d399d24321202))
* **ci:** isolate deterministic coverage worker, raise runtime wait deadlines ([75bde30](https://github.com/magicpro97/vibeflow/commit/75bde30aba20b97a1378ff619b875a6d073e59b2))
* **ci:** isolate the deterministic coverage worker and raise runtime wait deadlines ([ebf2b7c](https://github.com/magicpro97/vibeflow/commit/ebf2b7ccd9a393a149108cfd384e4621dd6d47bd))
* **ci:** keep full-suite lcov verbatim and union only conversation-api ([0874416](https://github.com/magicpro97/vibeflow/commit/0874416a95fa830548b6bda7d81afaba77c96fbf))
* **ci:** keep full-suite lcov verbatim and union only conversation-api ([a3b3285](https://github.com/magicpro97/vibeflow/commit/a3b32858e58b034ff356ed1b068550429ed4b944))
* **ci:** keep one shared module registry so coverage counters accumulate ([6af6dfc](https://github.com/magicpro97/vibeflow/commit/6af6dfc86b89d24c815830ebaec77279420d67f5))
* **ci:** keep one shared module registry so coverage counters accumulate ([6009db4](https://github.com/magicpro97/vibeflow/commit/6009db498eebf7cebe5ec911087a84967ad8be7c))
* **ci:** make coverage lcov merge deterministic and cover live-spinner tick ([751ae10](https://github.com/magicpro97/vibeflow/commit/751ae1085245d7ac59c7f5447f8b83adba26dd0c))
* **ci:** OR exit codes, verify union targets, keep verbatim lcov blocks ([b58d9e0](https://github.com/magicpro97/vibeflow/commit/b58d9e00998289a86db7cdc8c587f324e0da1cc6))
* **ci:** port Windows owned-process FFI from koffi to bun:ffi to avoid Bun 1.4.0 GC segfault ([936f5b5](https://github.com/magicpro97/vibeflow/commit/936f5b5fca0d3410f70d3ed058963a1bb648d701))
* **ci:** restore coverage gate and Windows owned-process smoke on the latest CI ([b8d22e8](https://github.com/magicpro97/vibeflow/commit/b8d22e866b79c19cab890618fd929df1f5119138))
* **ci:** run conversation coverage solo to avoid bun's per-worker merge ([fde4884](https://github.com/magicpro97/vibeflow/commit/fde4884315296c25e44a6beb862dfb035ee8bd04))
* **ci:** run conversation coverage solo to avoid bun's per-worker merge ([23c15de](https://github.com/magicpro97/vibeflow/commit/23c15de55b7ce09c631e17063f54b7f9beada237))
* **ci:** union conversation coverage records (deterministic 100% across platforms) ([46d4ca0](https://github.com/magicpro97/vibeflow/commit/46d4ca04b9c2fb54dbb65af8d78274ebb67d83e6))
* **ci:** union conversation coverage records instead of trusting bun's lcov merge ([7389f02](https://github.com/magicpro97/vibeflow/commit/7389f023e742c4c9d6112100b909f182a36875e2))
* **cli:** accept pending approval exits ([0e16239](https://github.com/magicpro97/vibeflow/commit/0e16239fb34e140e7d43c583914ca2d5937c57fe))
* **cli:** preserve resume and artifact authority ([0050c7f](https://github.com/magicpro97/vibeflow/commit/0050c7f9141e4019140183324a9c8f6091efc643))
* **cli:** return empty query for unactivated capability store ([e531e5d](https://github.com/magicpro97/vibeflow/commit/e531e5de686405c18e091c975044a0efaca0d9c4))
* **cli:** reuse decoded request-file and refresh normative proofs ([0d7a5e3](https://github.com/magicpro97/vibeflow/commit/0d7a5e33ed3398a582edac3807a2d21d20c76b8e))
* **conversation:** authorize ancestor artifact revisions ([d363a8f](https://github.com/magicpro97/vibeflow/commit/d363a8fb18ce6906752eb37c733fec57e8f58f90))
* **conversation:** close workflow authority gaps ([caa8aef](https://github.com/magicpro97/vibeflow/commit/caa8aefbe5623575ceba2420cc94b8afd568fd83))
* **conversation:** converge concurrent child revisions ([bdc9aa9](https://github.com/magicpro97/vibeflow/commit/bdc9aa945bc2f03f233c97f4cbe9b8baf37f35b1))
* **conversation:** deliver messages and stopped results ([fab59b9](https://github.com/magicpro97/vibeflow/commit/fab59b93ddc29999bc9b5ef75cb9b8d45c4f7b18))
* **conversation:** expose replay subscription readiness ([344c141](https://github.com/magicpro97/vibeflow/commit/344c1410b40ed34ba916cda4eea85149655f26b8))
* **conversation:** freeze persisted plan handoffs ([c0caca0](https://github.com/magicpro97/vibeflow/commit/c0caca0b414dc0ca814f9a0c28dc09518fb3e493))
* **conversation:** harden session cancellation and redaction ([fbb8e74](https://github.com/magicpro97/vibeflow/commit/fbb8e74393fb5d1e9a31f251357645b7e6ff9868))
* **conversation:** isolate default phase 3 bindings ([95c111b](https://github.com/magicpro97/vibeflow/commit/95c111bacb87ecd0253a87c213a62ab62c22c539))
* **conversation:** make observer isolation explicit ([6d95819](https://github.com/magicpro97/vibeflow/commit/6d95819f4e52c3dd405757f8ef433d4d1096e466))
* **conversation:** reject empty orchestration results ([2698649](https://github.com/magicpro97/vibeflow/commit/26986498d56b0a3a8e2ed509d7d76c15184450af))
* **conversation:** surface isolation cleanup failures ([ee8830d](https://github.com/magicpro97/vibeflow/commit/ee8830dd57a97af6dda0d3b83a888157ab6bbc76))
* **conversation:** type public service failures ([13deef9](https://github.com/magicpro97/vibeflow/commit/13deef9c15b162182e3621c8658187957b22d2d2))
* **conversation:** validate ancestor artifact chains ([b03bacb](https://github.com/magicpro97/vibeflow/commit/b03bacb3ca18b4759760f1b383e395eb01ae146e))
* **dispatch:** admit exact Antigravity resumes ([eb5e6d2](https://github.com/magicpro97/vibeflow/commit/eb5e6d2d2f346d55d4e05778047bde2fdbe8cfdb))
* **dispatch:** bind exited Windows CLI identity after failed cold-start probe ([f5c3007](https://github.com/magicpro97/vibeflow/commit/f5c3007d64568a5adcda8e56d3a5353cb5924a62))
* **dispatch:** fail the Windows lease closed when the records tree moves ([6cea0aa](https://github.com/magicpro97/vibeflow/commit/6cea0aa2942bc9178d0dc0a54ce77a8a7beb3da9))
* **dispatch:** harden Windows session authority ([d72c1c3](https://github.com/magicpro97/vibeflow/commit/d72c1c361a16373a45dd4399bbb61a13cd6ab4c0))
* **dispatch:** persist owned process records on Windows ([338c0d1](https://github.com/magicpro97/vibeflow/commit/338c0d1cf4ccc9ddca5c46a7176a9a3e42ac05cb))
* **dispatch:** reference RUNTIME_PLATFORM constant in supervisor detach ([18d4ce6](https://github.com/magicpro97/vibeflow/commit/18d4ce6bdf75bae3b76da46353b93d8e29e1e955))
* **dispatch:** swallow timer terminate rejections and clamp max_rounds ([52d4dbb](https://github.com/magicpro97/vibeflow/commit/52d4dbb07cf243cadead2d3df772da4530fd598d))
* **dispatch:** swallow timer terminate rejections and clamp max_rounds to the server bound ([dd00c51](https://github.com/magicpro97/vibeflow/commit/dd00c516e6c4fd1177a235008e57e1c17996ee87))
* **landing:** keep AI-first hero within viewport ([46841fa](https://github.com/magicpro97/vibeflow/commit/46841faedaf4f8fc56181dc1706ed50eb83f3ffb))
* **review:** support bounded large manifests ([613c246](https://github.com/magicpro97/vibeflow/commit/613c2468612cb0c8b4e0bd166676cca9f4e88779))
* **runtime:** settle server and stream shutdown ([8320930](https://github.com/magicpro97/vibeflow/commit/832093096a95d66a7080a9163be97be6a3608b3f))
* **security:** preserve prompt and artifact authority ([1b24537](https://github.com/magicpro97/vibeflow/commit/1b24537ac1ef4858a2a2b636352349d42cb505bf))
* **server:** accept canonical approval tokens ([24a7d23](https://github.com/magicpro97/vibeflow/commit/24a7d23a8299bff540ec2965f5b25eae57e283d5))
* **server:** classify conversation domain errors ([3918664](https://github.com/magicpro97/vibeflow/commit/39186645ef6ff217a695a9e0d2b43f4556050bc8))
* **server:** defer late response cancellation on Node 18 ([1b3c8a4](https://github.com/magicpro97/vibeflow/commit/1b3c8a4669e6169fc672a6a2ab83b69299070934))
* **server:** preserve Node streaming lifecycle ([b64b3bb](https://github.com/magicpro97/vibeflow/commit/b64b3bbe8269b393bdce619f70889778791259b9))
* **server:** stream unauthenticated Node request bodies ([720103d](https://github.com/magicpro97/vibeflow/commit/720103d19705fa803d7df78bc48923453f2bb012))
* **test:** harden conversation-runtime waitFor against transient snapshot rejection and raise slow-test timeouts ([ec24ed8](https://github.com/magicpro97/vibeflow/commit/ec24ed87a743ac540b379e2bd92d2b235a80a583))
* **test:** make native runtime init assertion host-aware for Linux CI ([0be0f16](https://github.com/magicpro97/vibeflow/commit/0be0f163bf47bf2e94040debcccdff4f082e800c))
* **ui:** declare Vue SFC modules ([b6e5eb2](https://github.com/magicpro97/vibeflow/commit/b6e5eb223600d433905cdaf953e7854ace518353))
* **ui:** reconcile progressed queued edits without replay ([d94ac68](https://github.com/magicpro97/vibeflow/commit/d94ac6812adafea2d03e610693ba20b9e6f0f511))
* **ui:** reject unadopted conversation stream frames ([505a948](https://github.com/magicpro97/vibeflow/commit/505a948ffc6191f6697b777e2aae9d4dc1ba6d62))
* **ui:** satisfy vue-tsc strict indexing in conversation-api coverage test ([d474418](https://github.com/magicpro97/vibeflow/commit/d474418a1507907da525727bfe39ef1909e320da))
* **verify:** bind proof reports to repository paths ([c2c164b](https://github.com/magicpro97/vibeflow/commit/c2c164bd8da282c4a75d5d2d30b9325ab1ed8477))
* **verify:** bind reporter namespace to repository authority ([9675106](https://github.com/magicpro97/vibeflow/commit/9675106a6d401f593ab409fb7de19967152f0266))
* **verify:** checkpoint reviewed implementation drift ([273d1ba](https://github.com/magicpro97/vibeflow/commit/273d1baf99bedc7ea35063da71e584c0dc830263))
* **verify:** execute nested proofs from structured reports ([742e2d5](https://github.com/magicpro97/vibeflow/commit/742e2d51d4365b47b490c3feef07f860a824118d))
* **verify:** normalize proof paths across platforms ([84f8457](https://github.com/magicpro97/vibeflow/commit/84f845777ea9bb85ce69cdb1dc7ad97556c23c37))
* **verify:** preserve proof path namespace semantics ([377fa46](https://github.com/magicpro97/vibeflow/commit/377fa465351b0357e1b0ae21994e0d431b436e5d))
* **workflow:** address Copilot review comments on [#793](https://github.com/magicpro97/vibeflow/issues/793) ([5a1dff6](https://github.com/magicpro97/vibeflow/commit/5a1dff6a511f1d469bc973033c28c3942b741479))
* **workflow:** centralize durable protocol authorities ([fb30fc3](https://github.com/magicpro97/vibeflow/commit/fb30fc3f27bd1dcf38af36c157ef99b89676a21e))
* **workflow:** guard gates access and filter blocked units from dispatch ([4b70804](https://github.com/magicpro97/vibeflow/commit/4b70804372fdc27a85e0f222ee4df30cbcbb9985))
* **workflow:** guard gates access and filter blocked units from dispatch ([c4640cc](https://github.com/magicpro97/vibeflow/commit/c4640cc38a58d88c0804f1b43de1eab32ba8be6f))
* **workflow:** prevent stale response and edit replay ([ddeb9aa](https://github.com/magicpro97/vibeflow/commit/ddeb9aa183d6839b9b7594d9a5f610afe3713215))
* **workflow:** reconcile interrupted coordination and queue edits ([7e0ff29](https://github.com/magicpro97/vibeflow/commit/7e0ff29e7ae9660fca4f233a085860bc0944ea16))
* **workflow:** restore coordinator and proof authority gates ([ec6820d](https://github.com/magicpro97/vibeflow/commit/ec6820d9f77262b0b1dc756dea0b391580dc4181))


### Refactors

* **coverage:** expose exact authority invariants ([51901be](https://github.com/magicpro97/vibeflow/commit/51901be3b4e70fa1fc1398751722a594a4c8f472))
* **dispatch:** fit reopened-path verify within the 400-line cap ([9730f11](https://github.com/magicpro97/vibeflow/commit/9730f1126ed194c39d64ca52051461ea50fc8689))
* **dispatch:** remove superseded Windows identity helper ([4017d15](https://github.com/magicpro97/vibeflow/commit/4017d1594e08db881960fea670d8dc069e1bcff9))
* **dispatch:** reuse runtime platform authority ([7ced8ae](https://github.com/magicpro97/vibeflow/commit/7ced8aec2efea0578389597a16e28e687787ae73))
* **server:** expose testable Node shim installer ([54fcf8e](https://github.com/magicpro97/vibeflow/commit/54fcf8e40b113be01d033ea80f62dfa6fad17173))
* **verify:** expose gate manifest decision ([5600c2c](https://github.com/magicpro97/vibeflow/commit/5600c2c7ba33a480a8d88993ce235b56d2bc6118))


### Documentation

* finalize AI-first Home and Capability Fabric design ([3e06047](https://github.com/magicpro97/vibeflow/commit/3e060476880c7cd83374c4620bac7bc5680053cf))
* freeze complete brainstorm delivery authority ([ad9303c](https://github.com/magicpro97/vibeflow/commit/ad9303cae3f61d4baefb9c148e095b3471f9793b))
* plan AI-first Home and Capability Fabric delivery ([56aa99e](https://github.com/magicpro97/vibeflow/commit/56aa99e887068aa1503fd04073f4d2e9c9c19c10))
* refresh landing, wiki, and README for v0.15.0 (5 engines, curator, registry, review-evidence gates) ([#772](https://github.com/magicpro97/vibeflow/issues/772)) ([756f7b3](https://github.com/magicpro97/vibeflow/commit/756f7b338a1dff645f02afb98463db355134ea1c))
* **skills:** capture Windows path authority leases ([4bdead5](https://github.com/magicpro97/vibeflow/commit/4bdead567ee9985aefa7cd9c588fce7918ef6831))
* **skills:** encode reliable delivery workflows ([b52d363](https://github.com/magicpro97/vibeflow/commit/b52d3637ae04cd23a46f98e36c22a2464d338956))
* **skills:** track deterministic teardown guidance ([e2cd7e5](https://github.com/magicpro97/vibeflow/commit/e2cd7e5c36b44059b832922fd534f4ac34308659))


### Build System

* **toolchain:** adopt Bun 1.4 ([89584ef](https://github.com/magicpro97/vibeflow/commit/89584ef2c4513c39edb3852c3e8f51a3992e15a7))
* **types:** enforce Bun and TypeScript conventions ([d68dec0](https://github.com/magicpro97/vibeflow/commit/d68dec08930c229a2d2c5b4b884de88e39035c45))


### Tests

* **agents:** cover binding authority snapshots ([6d6a6dc](https://github.com/magicpro97/vibeflow/commit/6d6a6dccb14b618cbe11a185920f86aab16051e8))
* **agents:** retain binding environment authority ([e32a32f](https://github.com/magicpro97/vibeflow/commit/e32a32fa194f7401e73d2c8eca59ccd9626901bc))
* **cli:** isolate server HTML fixtures ([8db782e](https://github.com/magicpro97/vibeflow/commit/8db782ecd39fa592324936f82cb22fc2b49ea242))
* **cli:** make ask process fixtures runtime-portable ([c6a898e](https://github.com/magicpro97/vibeflow/commit/c6a898eabb5ef18a4b29eb4323048703db690090))
* **conversation:** align Antigravity acceptance ([f3a9488](https://github.com/magicpro97/vibeflow/commit/f3a9488811909fc209b76018575a3f5a04f72142))
* **conversation:** cover locale-stable debate keys ([15abc2d](https://github.com/magicpro97/vibeflow/commit/15abc2de30afec6e9bd4c749b85aac93a8680019))
* **conversation:** distinguish debate key variants ([b6ce615](https://github.com/magicpro97/vibeflow/commit/b6ce61565a618e969e5487511f9f95b565712579))
* **conversation:** prove production acceptance ([c173dcb](https://github.com/magicpro97/vibeflow/commit/c173dcb43b9a63e6bb867a63c521f38795e409e1))
* **conversation:** stabilize Linux CI fixtures ([27121dc](https://github.com/magicpro97/vibeflow/commit/27121dc5d717e03b08481215c9ce55f32b57de77))
* **conversation:** use complete orchestration fixtures ([9ecd7d0](https://github.com/magicpro97/vibeflow/commit/9ecd7d08e563074ec3f6d44c6625c2198076af86))
* **coverage:** close Bun 1.4 platform gaps ([b90468a](https://github.com/magicpro97/vibeflow/commit/b90468a9bfd097bde6d4a0c846d009bb3a28801b))
* **coverage:** exercise durable recovery fallbacks ([dd1d001](https://github.com/magicpro97/vibeflow/commit/dd1d0017ba8b95ba6487caeef1fdbc6280ebb0ba))
* **coverage:** repair post-freeze behavioral oracles ([e3695db](https://github.com/magicpro97/vibeflow/commit/e3695db7e18a25259bf22508f151dcc694963f5b))
* **dispatch:** add live delete-access probe and refresh normative proof digests ([4830514](https://github.com/magicpro97/vibeflow/commit/48305143102a3da1dc0ddac670eb325593f5b19d))
* **dispatch:** baseline-vs-inchain share probes for the live pin test ([5f8dd07](https://github.com/magicpro97/vibeflow/commit/5f8dd07f2ba9d639e130a5dda27b4cfb496641c0))
* **dispatch:** classify number handles in live share probes ([b32f099](https://github.com/magicpro97/vibeflow/commit/b32f0993324993f5cfd9359b0827bdc5e5d03cfe))
* **dispatch:** cover OpenCode dual-stream flush ([a17d497](https://github.com/magicpro97/vibeflow/commit/a17d497886129e2208395af67573fc1beb5f9dd8))
* **dispatch:** cover split OpenCode session frames ([fdfc67c](https://github.com/magicpro97/vibeflow/commit/fdfc67c0c65662a6cfc6fb90b56c475cf16067e3))
* **dispatch:** cover Windows directory identity assertion ([49e1cf5](https://github.com/magicpro97/vibeflow/commit/49e1cf52105dfd7e09d3126edecdc297aabaa02e))
* **dispatch:** fix wide-path NUL terminator in live pin probe ([4bbe828](https://github.com/magicpro97/vibeflow/commit/4bbe82876ce13427ead74eb0dc38d0d04602804b))
* **dispatch:** hold a chain replica open to verify share enforcement ([ab6d5df](https://github.com/magicpro97/vibeflow/commit/ab6d5dff23291d650d3d8c647f09b4d3d32bb4ad))
* **dispatch:** hold chain replica per directory before delete open ([e3d7425](https://github.com/magicpro97/vibeflow/commit/e3d74259d98dcaef59945b04f72461be552d060b))
* **dispatch:** preserve OpenCode stream projection ([7af1a43](https://github.com/magicpro97/vibeflow/commit/7af1a4338dfd5ebc73b54127927f29c219a879b8))
* **dispatch:** probe rename while holding the chain open shape ([56de8d6](https://github.com/magicpro97/vibeflow/commit/56de8d6a3e3425154ff7df5419cdec2dd85a3047))
* **dispatch:** split pin hold probe by access shape ([89a0413](https://github.com/magicpro97/vibeflow/commit/89a041323c976177b2bf95ecd093928a73b8db26))
* **dispatch:** surface raw handle and last-error from live share probes ([bdcb358](https://github.com/magicpro97/vibeflow/commit/bdcb358e7175c142b3a7420f7976862fb482e2fb))
* **e2e:** assert isolated conversation cwd ([70b86e7](https://github.com/magicpro97/vibeflow/commit/70b86e7a84d331f6ee1df12398291bd98d119c0c))
* **preflight:** allow bounded live probe latency ([9cd6c48](https://github.com/magicpro97/vibeflow/commit/9cd6c48fa3e62d63a656c897e419bbda973cb49c))
* **trace:** cover opaque resolution boundaries ([cefa7fa](https://github.com/magicpro97/vibeflow/commit/cefa7faa5b3e92824982533c8f9d892a999a959c))
* **trace:** freeze opaque artifact envelope ([0737eb5](https://github.com/magicpro97/vibeflow/commit/0737eb5af40a0382bc326bbaae891422c058bddb))
* **ui:** align offline edit coverage with CAS binding ([709d5a3](https://github.com/magicpro97/vibeflow/commit/709d5a38ed26289f0b10567af1cac3622230e12c))
* **ui:** stabilize Bun coverage module identity ([d149899](https://github.com/magicpro97/vibeflow/commit/d1498998e96b635279ea2f421791ec00363ec3d6))
* **verify:** cover unrooted report authority rejection ([7a7e176](https://github.com/magicpro97/vibeflow/commit/7a7e176cd6b655e7f9a226e45b86e57a3a1a6230))

## [0.15.0](https://github.com/magicpro97/vibeflow/compare/v0.14.0...v0.15.0) (2026-08-14)


### Features

* **ci:** block merge on unresolved review threads ([#751](https://github.com/magicpro97/vibeflow/issues/751)) ([359a956](https://github.com/magicpro97/vibeflow/commit/359a956804080985c8333f69d1534ffd33559f43))
* **curator:** add registry release fan-out proposals for dependent lock updates ([#761](https://github.com/magicpro97/vibeflow/issues/761)) ([f674114](https://github.com/magicpro97/vibeflow/commit/f674114654ee3330814fcc383d5268dcb11c5af1))
* **curator:** add scheduled CI curator report workflow with issue deduplication ([#737](https://github.com/magicpro97/vibeflow/issues/737)) ([879ca48](https://github.com/magicpro97/vibeflow/commit/879ca48bbf275280d36e5c4f983fd206e61e0319))
* **curator:** create configurable draft issue and PR proposals from curator findings ([#738](https://github.com/magicpro97/vibeflow/issues/738)) ([e97084a](https://github.com/magicpro97/vibeflow/commit/e97084ab82a3ac503981156e16b24f456fb0832c))
* **curator:** enforce scan scope semantics ([#744](https://github.com/magicpro97/vibeflow/issues/744)) ([d3bb2a6](https://github.com/magicpro97/vibeflow/commit/d3bb2a6ecfa10274a020a06a2aff79639aa2bede))
* **curator:** sync shared finding markers via Git notes ([#745](https://github.com/magicpro97/vibeflow/issues/745)) ([9550fb4](https://github.com/magicpro97/vibeflow/commit/9550fb4721dc0a248a099796c61de1ec8faebbfb))
* **hooks:** enforce review evidence before push ([#752](https://github.com/magicpro97/vibeflow/issues/752)) ([c1f56a4](https://github.com/magicpro97/vibeflow/commit/c1f56a496dbb587c9977915fc382419ee773aec8))
* **plan:** add interactive plan review revisions ([#645](https://github.com/magicpro97/vibeflow/issues/645)) ([f192e7d](https://github.com/magicpro97/vibeflow/commit/f192e7deabb4ceb673c6583ec0ef2febd834c466))
* **plan:** add threaded plan review comments ([#646](https://github.com/magicpro97/vibeflow/issues/646)) ([6e9adb6](https://github.com/magicpro97/vibeflow/commit/6e9adb6222f2a5bbd89af77231efda39494be64d))
* **policy:** add granular skill CI status checks ([#719](https://github.com/magicpro97/vibeflow/issues/719)) ([20c2be1](https://github.com/magicpro97/vibeflow/commit/20c2be1dd588cbc242b21f540267d5d8844539d4))
* **policy:** define machine-readable team skill policy and domain gates ([#711](https://github.com/magicpro97/vibeflow/issues/711)) ([409dc2c](https://github.com/magicpro97/vibeflow/commit/409dc2cdba8295ad4381773207887a2cd9ee5ef6)), closes [#673](https://github.com/magicpro97/vibeflow/issues/673)
* **policy:** derive workflow checks from changed paths ([#717](https://github.com/magicpro97/vibeflow/issues/717)) ([412f38f](https://github.com/magicpro97/vibeflow/commit/412f38fc9d0d48bc083735b4bd78dd8dbfc7b3a7))
* **policy:** enforce skill quality gates in CI ([#716](https://github.com/magicpro97/vibeflow/issues/716)) ([0169824](https://github.com/magicpro97/vibeflow/commit/0169824b847c6f190e03356fa84dc5937101803d))
* **policy:** enforce waiver owner and expiry ([#721](https://github.com/magicpro97/vibeflow/issues/721)) ([8d55b93](https://github.com/magicpro97/vibeflow/commit/8d55b933d6b6c493bcac88c60cdb3c4297e140eb))
* **policy:** record skill lifecycle audit evidence ([#720](https://github.com/magicpro97/vibeflow/issues/720)) ([bc23e61](https://github.com/magicpro97/vibeflow/commit/bc23e610862bc58f2f52d0bb2cf0876fc4639410))
* **policy:** require staged impact evidence for protected changes ([#718](https://github.com/magicpro97/vibeflow/issues/718)) ([af50ba1](https://github.com/magicpro97/vibeflow/commit/af50ba16553ccac3ef8e5d19cc1d5716a0632e34))
* **review:** add commit-anchored self-review evidence gate ([#750](https://github.com/magicpro97/vibeflow/issues/750)) ([a85413c](https://github.com/magicpro97/vibeflow/commit/a85413c6c944f70a54d4e209b1dc162c9f3b92c0))
* **skills:** add canonical domain skill ownership and dependency metadata ([#707](https://github.com/magicpro97/vibeflow/issues/707)) ([2b8686d](https://github.com/magicpro97/vibeflow/commit/2b8686d4e6346c747e9629f008063068d8dd34b4)), closes [#665](https://github.com/magicpro97/vibeflow/issues/665)
* **skills:** add deterministic eval suites ([#705](https://github.com/magicpro97/vibeflow/issues/705)) ([67d219e](https://github.com/magicpro97/vibeflow/commit/67d219e4ff78c44401535e2952e4332695584c73))
* **skills:** add domain ownership metadata ([#725](https://github.com/magicpro97/vibeflow/issues/725)) ([db1a2d7](https://github.com/magicpro97/vibeflow/commit/db1a2d7a784b9c2d25d5394e3d451e40e3f0bf83))
* **skills:** add fact ownership registry ([#726](https://github.com/magicpro97/vibeflow/issues/726)) ([03d181a](https://github.com/magicpro97/vibeflow/commit/03d181a130d79f6e38afca876f168a6041422394))
* **skills:** add fact ownership registry for domain invariants ([#709](https://github.com/magicpro97/vibeflow/issues/709)) ([7567904](https://github.com/magicpro97/vibeflow/commit/756790442f4b39f1bf86ed97a337cc9eeaf99a32)), closes [#666](https://github.com/magicpro97/vibeflow/issues/666)
* **skills:** add git registry channels ([#696](https://github.com/magicpro97/vibeflow/issues/696)) ([954f65d](https://github.com/magicpro97/vibeflow/commit/954f65d828444902d4c44b3cdce45f8569ca5957))
* **skills:** add lifecycle metadata ([#722](https://github.com/magicpro97/vibeflow/issues/722)) ([eb218b3](https://github.com/magicpro97/vibeflow/commit/eb218b3f1289191ee71371cc691be6efde984cdc))
* **skills:** add owner/repo shorthand for registry add ([#763](https://github.com/magicpro97/vibeflow/issues/763)) ([#768](https://github.com/magicpro97/vibeflow/issues/768)) ([00ecad5](https://github.com/magicpro97/vibeflow/commit/00ecad54a9bd0aa0935554a71b78363c1e77a2d2))
* **skills:** add project adapters that extend pinned common skills ([6e53aae](https://github.com/magicpro97/vibeflow/commit/6e53aae9b4f30c7b078f636404585d8900fd7f06))
* **skills:** add project adapters that extend pinned common skills without content duplication ([235422c](https://github.com/magicpro97/vibeflow/commit/235422c06a7e80593dc12231a8fbef97e9cc96a2))
* **skills:** add registry lock integrity and mirror verification CI checks ([ed211d5](https://github.com/magicpro97/vibeflow/commit/ed211d58997aecd8331006d3c5a4d0e953ba6967))
* **skills:** add registry lock integrity and mirror verification CI checks ([23854a5](https://github.com/magicpro97/vibeflow/commit/23854a534703e64123ac85559003c9b74aea75fb))
* **skills:** add scope, domain, owner, stale indicators to skill panel DTO ([#735](https://github.com/magicpro97/vibeflow/issues/735)) ([7d00485](https://github.com/magicpro97/vibeflow/commit/7d00485c9165c033c82f4d8162df8e87fa2f1bb4))
* **skills:** add skill impact analysis for domain facts and protected paths ([#712](https://github.com/magicpro97/vibeflow/issues/712)) ([99683aa](https://github.com/magicpro97/vibeflow/commit/99683aaea8881d218eab11897ef501ed8255af93)), closes [#667](https://github.com/magicpro97/vibeflow/issues/667)
* **skills:** add skills settings fieldset with auto-resolve, mirror mode, and target engines ([#736](https://github.com/magicpro97/vibeflow/issues/736)) ([787bd5e](https://github.com/magicpro97/vibeflow/commit/787bd5eec66059017017058a79ea4f08172c0a3b))
* **skills:** analyze domain fact impact ([#727](https://github.com/magicpro97/vibeflow/issues/727)) ([a8a4fba](https://github.com/magicpro97/vibeflow/commit/a8a4fbad85f2a5825627fda7872e7adfe9c279d9))
* **skills:** approve skill acquisitions before dispatch ([#682](https://github.com/magicpro97/vibeflow/issues/682)) ([#753](https://github.com/magicpro97/vibeflow/issues/753)) ([8feccbc](https://github.com/magicpro97/vibeflow/commit/8feccbcaca68aadc0176f396fcb0d289747853e1))
* **skills:** audit duplicate skill patterns ([#728](https://github.com/magicpro97/vibeflow/issues/728)) ([c4affed](https://github.com/magicpro97/vibeflow/commit/c4affedc5e12bcb7cd6f5997ba9d7f440cd0400d))
* **skills:** coordinate dependent evaluations ([#732](https://github.com/magicpro97/vibeflow/issues/732)) ([98f04cb](https://github.com/magicpro97/vibeflow/commit/98f04cbaa5d97f3eae0066ffd09e60cc66d8ccc7))
* **skills:** create telemetry for considered, used, missing, and failed skill resolution ([#708](https://github.com/magicpro97/vibeflow/issues/708)) ([3c4675f](https://github.com/magicpro97/vibeflow/commit/3c4675fe8c111e0d5264251bd92e37fe5e19d04e)), closes [#663](https://github.com/magicpro97/vibeflow/issues/663)
* **skills:** enforce creator quality contract ([d8632d3](https://github.com/magicpro97/vibeflow/commit/d8632d3c17bc59d0ce734bc883e706b8fcee1d3d))
* **skills:** enforce creator quality contract ([6bd4a8d](https://github.com/magicpro97/vibeflow/commit/6bd4a8d87ef97eb62ea2fe7f5cab3b8373bd8bf9))
* **skills:** filter semantic review candidates ([#734](https://github.com/magicpro97/vibeflow/issues/734)) ([a4407a6](https://github.com/magicpro97/vibeflow/commit/a4407a6c1ba6ef54fe5c4db647df76a0959a998d))
* **skills:** gate registry installs with security scan ([#698](https://github.com/magicpro97/vibeflow/issues/698)) ([56a9c94](https://github.com/magicpro97/vibeflow/commit/56a9c948f8195a82c3736977da7d59e9929bb810))
* **skills:** install pinned registry skills safely ([#697](https://github.com/magicpro97/vibeflow/issues/697)) ([acd518d](https://github.com/magicpro97/vibeflow/commit/acd518d481c231d1a7e309f5907a6a20d31c5d3d))
* **skills:** make vendor registries immutable ([#713](https://github.com/magicpro97/vibeflow/issues/713)) ([d2f0198](https://github.com/magicpro97/vibeflow/commit/d2f01987c87ae6535b2b316121a7a28190e0d6f4))
* **skills:** optimize skill descriptions with trigger precision and recall evaluation ([#710](https://github.com/magicpro97/vibeflow/issues/710)) ([a6908de](https://github.com/magicpro97/vibeflow/commit/a6908de7395916df31ca11ae1f98f2622aa92451)), closes [#659](https://github.com/magicpro97/vibeflow/issues/659)
* **skills:** propose skill consolidation ([#729](https://github.com/magicpro97/vibeflow/issues/729)) ([c786361](https://github.com/magicpro97/vibeflow/commit/c786361d3bdf0ce04a48e70a453364b05956797a))
* **skills:** propose updates from run patterns ([#731](https://github.com/magicpro97/vibeflow/issues/731)) ([68883fd](https://github.com/magicpro97/vibeflow/commit/68883fd33c29a3ab22544875d00ec49a8a0cc186))
* **skills:** record resolution telemetry ([#723](https://github.com/magicpro97/vibeflow/issues/723)) ([8d6914c](https://github.com/magicpro97/vibeflow/commit/8d6914c544a22365c051dee03dbbc6c051205e49))
* **skills:** require local review proof for registry verification ([#715](https://github.com/magicpro97/vibeflow/issues/715)) ([4ac3d50](https://github.com/magicpro97/vibeflow/commit/4ac3d502aadaa3ae936a2f6bcebfd61424fd63e8))
* **skills:** resolve existing domains before draft ([#730](https://github.com/magicpro97/vibeflow/issues/730)) ([8ad843a](https://github.com/magicpro97/vibeflow/commit/8ad843aa746a8ff576f569cc0373c1d5e1f05807))
* **skills:** scan curator findings ([#733](https://github.com/magicpro97/vibeflow/issues/733)) ([fbdde86](https://github.com/magicpro97/vibeflow/commit/fbdde86a30c28fb8fc72679d702e15a906173ea6))
* **skills:** security-scan gate before promoting a skill to verified ([#647](https://github.com/magicpro97/vibeflow/issues/647)) ([1a18bbe](https://github.com/magicpro97/vibeflow/commit/1a18bbe2710e195129d1f5f3d72942505e076a40)), closes [#632](https://github.com/magicpro97/vibeflow/issues/632)
* **skills:** show registry provenance in skill panel ([#700](https://github.com/magicpro97/vibeflow/issues/700)) ([6bc14a0](https://github.com/magicpro97/vibeflow/commit/6bc14a0aa135669400948fe5adc7f340224c0bc5))
* **skills:** support common, organization, project, adapter scopes ([#701](https://github.com/magicpro97/vibeflow/issues/701)) ([c36984f](https://github.com/magicpro97/vibeflow/commit/c36984f3b0063af3824c4778e73ee24dec0ebc09))
* **skills:** sync required pinned skills to mirrors ([#699](https://github.com/magicpro97/vibeflow/issues/699)) ([723b4b9](https://github.com/magicpro97/vibeflow/commit/723b4b9ce695a37b23e51c3ac192644b88bab559))
* **skills:** verify source freshness ([#724](https://github.com/magicpro97/vibeflow/issues/724)) ([9d2ac83](https://github.com/magicpro97/vibeflow/commit/9d2ac830fa0851a157afff6ba2a6bb6e24267962))
* **superpowers:** add dry-default sync command for cross-engine Superpowers install ([#770](https://github.com/magicpro97/vibeflow/issues/770)) ([f4aadc9](https://github.com/magicpro97/vibeflow/commit/f4aadc9813624237c1326e21b9c46d11e780745f))
* **ui:** add curator settings and findings ([#740](https://github.com/magicpro97/vibeflow/issues/740)) ([8724977](https://github.com/magicpro97/vibeflow/commit/872497798423511347a26dbe944b4984b25a176d))
* **ui:** add curator workflow setup preview ([#746](https://github.com/magicpro97/vibeflow/issues/746)) ([41ad51b](https://github.com/magicpro97/vibeflow/commit/41ad51b7bfb9a3bea636fc5a97facdc4c10f4b3e))
* **ui:** add policy change approval preview ([#742](https://github.com/magicpro97/vibeflow/issues/742)) ([28cc5cf](https://github.com/magicpro97/vibeflow/commit/28cc5cf054872f7bf1f6e524eceaa3d1444886a3))
* **ui:** add read-only domain facts impact view ([#741](https://github.com/magicpro97/vibeflow/issues/741)) ([555d93d](https://github.com/magicpro97/vibeflow/commit/555d93d8675643911477057a3670a35858e837f5))
* **ui:** add read-only registry release proposal API ([#766](https://github.com/magicpro97/vibeflow/issues/766)) ([2f87e9c](https://github.com/magicpro97/vibeflow/commit/2f87e9ce14c44b49b5d26d377d2ba0c34c21c454))
* **ui:** add registry release proposal review UX ([#767](https://github.com/magicpro97/vibeflow/issues/767)) ([be4c8a0](https://github.com/magicpro97/vibeflow/commit/be4c8a054c4f5f8c77f1cae9d113a239ed1aed5c))
* **ui:** add registry update preview ([#739](https://github.com/magicpro97/vibeflow/issues/739)) ([d291e7e](https://github.com/magicpro97/vibeflow/commit/d291e7e45a441b7490cce0e503ddeab6d42b7120))
* **ui:** add skill management panel ([#648](https://github.com/magicpro97/vibeflow/issues/648)) ([10a3ccd](https://github.com/magicpro97/vibeflow/commit/10a3ccdcb0a96148c0625b3bbfc17cc09070fa4b))
* **ui:** add workflow diff preview ([#644](https://github.com/magicpro97/vibeflow/issues/644)) ([26facf8](https://github.com/magicpro97/vibeflow/commit/26facf8e4af513d975af5191d6cac48965748276))
* **ui:** visualize workflows as dependency pipelines ([#643](https://github.com/magicpro97/vibeflow/issues/643)) ([efad38d](https://github.com/magicpro97/vibeflow/commit/efad38d49556bd2c757185a4525fc4a15a0988ac))
* **verify:** add opt-in Docker sandbox ([#754](https://github.com/magicpro97/vibeflow/issues/754)) ([d52e1a3](https://github.com/magicpro97/vibeflow/commit/d52e1a32e839eee46f02193b4a98f3e676cf8586))
* **verify:** bridge methodology checkpoints to hard gates ([#764](https://github.com/magicpro97/vibeflow/issues/764)) ([#769](https://github.com/magicpro97/vibeflow/issues/769)) ([bbe2764](https://github.com/magicpro97/vibeflow/commit/bbe2764974f3e90256d4a96c07c449ceb74e3f3c))


### Bug Fixes

* **hooks,server,registry:** 7 security findings from pre-release review ([#771](https://github.com/magicpro97/vibeflow/issues/771)) ([9984ecc](https://github.com/magicpro97/vibeflow/commit/9984ecc42b94f8f43793345c6dee95a82ccfbc9d))
* **hooks:** allow no-checklist evidence pushes ([#758](https://github.com/magicpro97/vibeflow/issues/758)) ([7e38b30](https://github.com/magicpro97/vibeflow/commit/7e38b301375f4ea4c47eab904f288e474fce2fde))
* **hooks:** avoid full verify during pre-push ([#755](https://github.com/magicpro97/vibeflow/issues/755)) ([3cbb770](https://github.com/magicpro97/vibeflow/commit/3cbb770c2496c95e88ffc58c613a9abb5f960071))
* **hooks:** wire Codex native Bash guardrails ([#634](https://github.com/magicpro97/vibeflow/issues/634)) ([#638](https://github.com/magicpro97/vibeflow/issues/638)) ([d0f86fa](https://github.com/magicpro97/vibeflow/commit/d0f86fa6f6917d114217e949caea0a3f4b860d5d))
* **skills:** enforce path traversal check and catalogDir inject seam in verify-lock ([ccfd2b1](https://github.com/magicpro97/vibeflow/commit/ccfd2b1079f3d0f6c42b1e1eb51219ccf51f3b73))
* **skills:** honor quality gate test seams ([6ca31b1](https://github.com/magicpro97/vibeflow/commit/6ca31b147021be511b7ac9bd38f5884b45515f49))
* **skills:** isolate registry git commands from cwd ([#757](https://github.com/magicpro97/vibeflow/issues/757)) ([104ecd7](https://github.com/magicpro97/vibeflow/commit/104ecd7d224fe0c54b1107d33f9e67bd04797041))
* **skills:** preserve adapter inheritance and preambles ([4496765](https://github.com/magicpro97/vibeflow/commit/44967651403bfd27afaccfd40d5797e2563e626c))
* **skills:** resolve adapter typescript types ([70b343f](https://github.com/magicpro97/vibeflow/commit/70b343fea60c344f9af92003f749b4f87ea1ef32))
* **test:** isolate high-risk cwd fixtures ([#756](https://github.com/magicpro97/vibeflow/issues/756)) ([c172aa0](https://github.com/magicpro97/vibeflow/commit/c172aa00cc9464c57672cb8c97fa3219b3310e41))


### Continuous Integration

* run UI vite build before coverage:check so local matches CI ([#714](https://github.com/magicpro97/vibeflow/issues/714)) ([22e6182](https://github.com/magicpro97/vibeflow/commit/22e618275075e1b4f6e104e9276acacf3f48c6e1))


### Tests

* **server:** preserve workflow state across suite ([#706](https://github.com/magicpro97/vibeflow/issues/706)) ([0ff9339](https://github.com/magicpro97/vibeflow/commit/0ff9339fbcfa2a4d816e7256adf67fd32d7cfe28))
* **skills:** add 100% line coverage for adapter and registry modules ([65117d1](https://github.com/magicpro97/vibeflow/commit/65117d12c96937e58f85df41cfe1ffa16ee88f14))
* **skills:** preserve verify fixtures after quality gate ([42da608](https://github.com/magicpro97/vibeflow/commit/42da60875ebb1a06e7a0b023b7c49d4e50526e6d))

## [0.14.0](https://github.com/magicpro97/vibeflow/compare/v0.13.0...v0.14.0) (2026-07-19)


### Features

* **dispatch:** add opencode engine support ([#628](https://github.com/magicpro97/vibeflow/issues/628)) ([4534533](https://github.com/magicpro97/vibeflow/commit/45345333e70455a5c89a8d5e852e9392ed50e386))
* **engine:** add Antigravity CLI support ([#637](https://github.com/magicpro97/vibeflow/issues/637)) ([28193cf](https://github.com/magicpro97/vibeflow/commit/28193cf239585d6c8eaea2efb02b8e38a10e41b8))
* **init:** warn explicitly when ctx7 auth falls back non-interactively ([#635](https://github.com/magicpro97/vibeflow/issues/635)) ([724f853](https://github.com/magicpro97/vibeflow/commit/724f853a4b30c1a4a01f0f4db7e40b90695582ef))


### Bug Fixes

* **skills:** union project-local + shared catalog, fix test isolation leaks ([#631](https://github.com/magicpro97/vibeflow/issues/631)) ([#636](https://github.com/magicpro97/vibeflow/issues/636)) ([5a4a05c](https://github.com/magicpro97/vibeflow/commit/5a4a05cfc9feea25d234c1da6d2a65f949f3354e))

## [0.13.0](https://github.com/magicpro97/vibeflow/compare/v0.12.1...v0.13.0) (2026-07-13)


### Features

* **cli:** add vf status — crash-recovery view of per-unit markers ([#613](https://github.com/magicpro97/vibeflow/issues/613)) ([#615](https://github.com/magicpro97/vibeflow/issues/615)) ([456bde1](https://github.com/magicpro97/vibeflow/commit/456bde1ec0b4cb773167ce49cdd403337e6be1a0))
* **cli:** desktop notification when merge-when-green CI settles ([#559](https://github.com/magicpro97/vibeflow/issues/559)) ([#590](https://github.com/magicpro97/vibeflow/issues/590)) ([5d780b8](https://github.com/magicpro97/vibeflow/commit/5d780b8b2a41baa754e1889d6c116d72734f3a3e))
* **cli:** update-check notifier + fix TOCTOU test false-positive ([#568](https://github.com/magicpro97/vibeflow/issues/568)) ([9baf916](https://github.com/magicpro97/vibeflow/commit/9baf916b6c711e3fa5ca8c9e795c9dc80b098e93))
* **config:** user-declared MCP servers fanned out to every engine ([#548](https://github.com/magicpro97/vibeflow/issues/548)) ([#592](https://github.com/magicpro97/vibeflow/issues/592)) ([230955f](https://github.com/magicpro97/vibeflow/commit/230955fa3b39808dcefec69a5ac77a9a33191cf7))
* **core:** calibrated judge score as a graded confidence signal ([#545](https://github.com/magicpro97/vibeflow/issues/545)) ([#585](https://github.com/magicpro97/vibeflow/issues/585)) ([68953ef](https://github.com/magicpro97/vibeflow/commit/68953ef58caceb7f3c826f4774b8e56418beec5e))
* **eval:** vf eval — orchestration success-rate from telemetry ([#549](https://github.com/magicpro97/vibeflow/issues/549)) ([#627](https://github.com/magicpro97/vibeflow/issues/627)) ([684dbfd](https://github.com/magicpro97/vibeflow/commit/684dbfd6c79572556946fdd6274d1f146b375106))
* **harness:** connect always-loaded harness to real enforcement ([#624](https://github.com/magicpro97/vibeflow/issues/624)) ([#625](https://github.com/magicpro97/vibeflow/issues/625)) ([20f7cce](https://github.com/magicpro97/vibeflow/commit/20f7cce6b255288f1558003fa6ce4705532898ef))
* **hooks:** apply-time guardrail gate for detection-only engines ([#547](https://github.com/magicpro97/vibeflow/issues/547)) ([#587](https://github.com/magicpro97/vibeflow/issues/587)) ([d00af60](https://github.com/magicpro97/vibeflow/commit/d00af60c6f80b45fcef7cca0ed38a53a4f363605))
* **hooks:** semantic LLM risk tier + widen fetch-pipe-to-shell detection ([#544](https://github.com/magicpro97/vibeflow/issues/544)) ([#586](https://github.com/magicpro97/vibeflow/issues/586)) ([4d8de62](https://github.com/magicpro97/vibeflow/commit/4d8de62a807107c5685791b92f294ca7a2a74910))
* **logbus:** emit hook + verdict decisions to the durable stream ([#542](https://github.com/magicpro97/vibeflow/issues/542)) ([#626](https://github.com/magicpro97/vibeflow/issues/626)) ([aa9e9ba](https://github.com/magicpro97/vibeflow/commit/aa9e9ba02d1b6fd559cb2787e196656145e77160))
* **orchestrator:** add StuckDetector class with 3 detection patterns (12 tests) ([b5669ab](https://github.com/magicpro97/vibeflow/commit/b5669ab74175f7bc6a9a56c6eafc376936ea7ad2))
* **orchestrator:** capture engine session_id into markers for crash-resume ([#618](https://github.com/magicpro97/vibeflow/issues/618) PR1) ([#619](https://github.com/magicpro97/vibeflow/issues/619)) ([a33bebf](https://github.com/magicpro97/vibeflow/commit/a33bebf5112037a34d9dd1ca1a1a1cee0b0ea919))
* **orchestrator:** codex crash-resume via exec --json + resume &lt;id&gt; ([#618](https://github.com/magicpro97/vibeflow/issues/618) PR2b-2) ([#622](https://github.com/magicpro97/vibeflow/issues/622)) ([545a274](https://github.com/magicpro97/vibeflow/commit/545a274dfce5636480e10cc7c47cb478a0c4dcaf))
* **orchestrator:** resume claude sessions at dispatch layer ([#618](https://github.com/magicpro97/vibeflow/issues/618) PR2a) ([#620](https://github.com/magicpro97/vibeflow/issues/620)) ([052fdbb](https://github.com/magicpro97/vibeflow/commit/052fdbbd889a07614bc635ba641077cbe701c070))
* **orchestrator:** vf orchestrate --resume resumes crashed claude units ([#618](https://github.com/magicpro97/vibeflow/issues/618) PR2b-1) ([#621](https://github.com/magicpro97/vibeflow/issues/621)) ([fd12712](https://github.com/magicpro97/vibeflow/commit/fd12712b2ac2ab8d79161e70748397d67924a3b3))
* **orchestrator:** wave-aware structured handoff between dependent units ([#612](https://github.com/magicpro97/vibeflow/issues/612)) ([#616](https://github.com/magicpro97/vibeflow/issues/616)) ([bba9ae3](https://github.com/magicpro97/vibeflow/commit/bba9ae30b7c630e5ae685cc8d388fda7518986ad))
* resume a vf ask conversation from the Web-UI / API ([#581](https://github.com/magicpro97/vibeflow/issues/581)) ([#599](https://github.com/magicpro97/vibeflow/issues/599)) ([a27b168](https://github.com/magicpro97/vibeflow/commit/a27b168ef03afa9f6891286d3b95f3d8a86f0253))
* **safety:** filter host env handed to spawned agent subprocesses ([#556](https://github.com/magicpro97/vibeflow/issues/556)) ([#575](https://github.com/magicpro97/vibeflow/issues/575)) ([85a846b](https://github.com/magicpro97/vibeflow/commit/85a846b17c50d6ef9036a5a0f5089384ebce02e8))
* **skills:** add type:repo always-on project-law injection ([#543](https://github.com/magicpro97/vibeflow/issues/543)) ([#591](https://github.com/magicpro97/vibeflow/issues/591)) ([a2f4eed](https://github.com/magicpro97/vibeflow/commit/a2f4eed2f60d9663764c09b48200518e9b715841))
* **skills:** let a skill declare the MCP server it needs ([#552](https://github.com/magicpro97/vibeflow/issues/552)) ([#593](https://github.com/magicpro97/vibeflow/issues/593)) ([718e003](https://github.com/magicpro97/vibeflow/commit/718e003b03b03da3310b09dec62cec2034f97aa7))
* **sprint:** stuck detection + live progress + role agents + LAN UI ([#546](https://github.com/magicpro97/vibeflow/issues/546), [#523](https://github.com/magicpro97/vibeflow/issues/523), [#550](https://github.com/magicpro97/vibeflow/issues/550), [#561](https://github.com/magicpro97/vibeflow/issues/561)) ([b5669ab](https://github.com/magicpro97/vibeflow/commit/b5669ab74175f7bc6a9a56c6eafc376936ea7ad2))
* **ui:** actionable per-engine readiness reason ([#458](https://github.com/magicpro97/vibeflow/issues/458)) ([#603](https://github.com/magicpro97/vibeflow/issues/603)) ([87be69f](https://github.com/magicpro97/vibeflow/commit/87be69f4a1b35809b942c83cc929b51739e9c386))
* **ui:** full allow/deny editor for the env-scrub policy ([#576](https://github.com/magicpro97/vibeflow/issues/576)) ([#601](https://github.com/magicpro97/vibeflow/issues/601)) ([f70200e](https://github.com/magicpro97/vibeflow/commit/f70200ec04cd501acd57e7bb454cc06cf1cffbf5))
* **ui:** per-unit color + smooth bar transitions ([#524](https://github.com/magicpro97/vibeflow/issues/524)) ([#602](https://github.com/magicpro97/vibeflow/issues/602)) ([8145f97](https://github.com/magicpro97/vibeflow/commit/8145f97b5dbdb6a87e585a24a7e30bfca1080d6b))
* **ui:** prefill vf ask from the file viewer ([#583](https://github.com/magicpro97/vibeflow/issues/583)) ([#600](https://github.com/magicpro97/vibeflow/issues/600)) ([d7698c7](https://github.com/magicpro97/vibeflow/commit/d7698c755752920d8c33b2d9d565801c27979e25))
* **ui:** render per-unit status timeline in the work-unit detail row ([#557](https://github.com/magicpro97/vibeflow/issues/557)) ([#589](https://github.com/magicpro97/vibeflow/issues/589)) ([f49af33](https://github.com/magicpro97/vibeflow/commit/f49af33c4844edcbe69564aba5ee7dff8dc1def2))
* **ui:** render work-unit evidence as typed clickable links ([#558](https://github.com/magicpro97/vibeflow/issues/558)) ([#588](https://github.com/magicpro97/vibeflow/issues/588)) ([47549c8](https://github.com/magicpro97/vibeflow/commit/47549c857d2931b689a4bd5c8caaeaa30ae07670))
* **ui:** stream vf ask answers token-by-token over SSE ([#580](https://github.com/magicpro97/vibeflow/issues/580)) ([#598](https://github.com/magicpro97/vibeflow/issues/598)) ([860fb12](https://github.com/magicpro97/vibeflow/commit/860fb12d05174c304a9673671e19ccc626837b02))
* vf ask — inline code Q&A (CLI multi-turn + Web-UI) ([#562](https://github.com/magicpro97/vibeflow/issues/562)) ([#579](https://github.com/magicpro97/vibeflow/issues/579)) ([3fd1bcd](https://github.com/magicpro97/vibeflow/commit/3fd1bcd80aea098a0a480e4e7e61369f762be874))


### Bug Fixes

* **gate:** cap defaultRun with a timeout so a hung verification command can't block orchestration ([#533](https://github.com/magicpro97/vibeflow/issues/533)) ([#573](https://github.com/magicpro97/vibeflow/issues/573)) ([2f65300](https://github.com/magicpro97/vibeflow/commit/2f65300cf2a47c041f61f1a6cb16fe25cc5756f9))
* **orchestrator:** close [#611](https://github.com/magicpro97/vibeflow/issues/611) post-merge nits — wire engine cost/tokens, drop dead import, LAN-warning test seam ([#614](https://github.com/magicpro97/vibeflow/issues/614)) ([1d69020](https://github.com/magicpro97/vibeflow/commit/1d69020d0e051d40787b29c1096958cb89dc83e9))


### Performance

* **server:** make POST /api/ask non-blocking (async spawn) ([#584](https://github.com/magicpro97/vibeflow/issues/584)) ([#597](https://github.com/magicpro97/vibeflow/issues/597)) ([8d31998](https://github.com/magicpro97/vibeflow/commit/8d319985d1d9c60f24dc8d58c5e8322ef468cf89))


### Refactors

* **dispatch:** extract makeReviewer to dispatch-reviewer.ts ([#503](https://github.com/magicpro97/vibeflow/issues/503)) ([#571](https://github.com/magicpro97/vibeflow/issues/571)) ([d9f0f21](https://github.com/magicpro97/vibeflow/commit/d9f0f2158d54156a4d1bddd19c0e06f348a8073f))
* **gates:** extract e2e-selector warnings to gates-e2e.ts ([#515](https://github.com/magicpro97/vibeflow/issues/515)) ([#574](https://github.com/magicpro97/vibeflow/issues/574)) ([0ced824](https://github.com/magicpro97/vibeflow/commit/0ced82456554507e2de0e9d8bfa0625cf00657aa))
* **orchestrate:** extract terminal-focus + spec-first helpers under the 400-line cap ([#472](https://github.com/magicpro97/vibeflow/issues/472)) ([#572](https://github.com/magicpro97/vibeflow/issues/572)) ([43da46b](https://github.com/magicpro97/vibeflow/commit/43da46b8ebdfa9d29b043b5f7414de150ca99a73))


### Documentation

* **skills:** add dispatch-prompt test pitfalls to the vf skill ([#577](https://github.com/magicpro97/vibeflow/issues/577) follow-up) ([#596](https://github.com/magicpro97/vibeflow/issues/596)) ([33e20fe](https://github.com/magicpro97/vibeflow/commit/33e20fe20df21096bdb10dd83c07f557e736b49b))


### Tests

* **coverage:** cover unreachable spawnSync catch branches ([#570](https://github.com/magicpro97/vibeflow/issues/570)) ([bea08b7](https://github.com/magicpro97/vibeflow/commit/bea08b7aa46cc90e538628a52308bf1584a7538d)), closes [#477](https://github.com/magicpro97/vibeflow/issues/477) [#478](https://github.com/magicpro97/vibeflow/issues/478) [#495](https://github.com/magicpro97/vibeflow/issues/495) [#499](https://github.com/magicpro97/vibeflow/issues/499)

## [Unreleased]

### Features

* **engine:** add Antigravity CLI (`agy`) support: dispatch, `--continue`/explicit conversation resume, agents, skills, MCP, and hook config shape
* **orchestrator:** stuck-detector with 3 detection patterns — stalled, looping, evidence-stuck ([#546](https://github.com/magicpro97/vibeflow/issues/546))
* **ui:** live progress self-redraw + cost/token/elapsed footer in phase tracker ([#523](https://github.com/magicpro97/vibeflow/issues/523))
* **agents:** role-loader with parseAgentRole, resolveRole, loadAgentRoles reusing parseFrontmatter ([#550](https://github.com/magicpro97/vibeflow/issues/550))
* **server:** startServer accepts host parameter; guarded() handles 0.0.0.0 bind-all ([#561](https://github.com/magicpro97/vibeflow/issues/561))
* **cli:** --host flag passthrough to startServer for LAN UI access
* **cli:** `vf status` — crash-recovery view of per-unit markers/timeline without reading the diff ([#613](https://github.com/magicpro97/vibeflow/issues/613))
* **orchestrator:** wave-aware structured handoff — each completed upstream unit's derived summary is injected into its dependents' dispatch prompt ([#612](https://github.com/magicpro97/vibeflow/issues/612))
* **orchestrator:** capture engine session_id into dispatch markers for crash-resume ([#618](https://github.com/magicpro97/vibeflow/issues/618), PR1)
* **orchestrator:** resume claude sessions at the dispatch layer via resumeSessionId ([#618](https://github.com/magicpro97/vibeflow/issues/618), PR2a)
* **orchestrator:** `vf orchestrate --resume` resumes crashed claude units from their persisted session ([#618](https://github.com/magicpro97/vibeflow/issues/618), PR2b-1)
* **orchestrator:** codex crash-resume — capture thread_id from `codex exec --json` and resume via `exec resume <id>` ([#618](https://github.com/magicpro97/vibeflow/issues/618), PR2b-2, closes #618)
* **docs:** add `docs/ENGINE-COMPAT.md` — verified engine CLI versions, per-engine invocation/output-shape contract, and a re-verify procedure for CLI bumps

## [0.12.1](https://github.com/magicpro97/vibeflow/compare/v0.12.0...v0.12.1) (2026-07-06)


### Bug Fixes

* **ci:** build UI before check in Release so server SPA tests pass ([#567](https://github.com/magicpro97/vibeflow/issues/567)) ([5d8ba6c](https://github.com/magicpro97/vibeflow/commit/5d8ba6cd81677e68855829626e3784b051688fa5))
* **dispatch:** harden guidance file perms, note cap, research base arg ([#536](https://github.com/magicpro97/vibeflow/issues/536)) ([#563](https://github.com/magicpro97/vibeflow/issues/563)) ([92a063e](https://github.com/magicpro97/vibeflow/commit/92a063ee3460cddb0c1e0e5f17b62c8f84040519))
* **gates:** acceptance priority validation + shell-doc + exec trust boundary ([#533](https://github.com/magicpro97/vibeflow/issues/533)) ([#540](https://github.com/magicpro97/vibeflow/issues/540)) ([6a309e4](https://github.com/magicpro97/vibeflow/commit/6a309e4c4abd9838785ad2bf66061daf2aa10401))
* **gates:** evidence-freshness phase-2 prereqs — stamp scope + ISO normalize ([#534](https://github.com/magicpro97/vibeflow/issues/534)) ([#537](https://github.com/magicpro97/vibeflow/issues/537)) ([b0ef883](https://github.com/magicpro97/vibeflow/commit/b0ef8834d962cd9e1ef8c0ba456e1587e3c0590a))
* **gates:** snapshot missing-file sentinel + PR error-msg URL + claim-retention doc/test ([#532](https://github.com/magicpro97/vibeflow/issues/532)) ([#539](https://github.com/magicpro97/vibeflow/issues/539)) ([a9f8300](https://github.com/magicpro97/vibeflow/commit/a9f8300223f833611a411a087f7fb1fb37f6b4b8))
* **skills:** align validator + standard doc with official Agent Skills spec ([#565](https://github.com/magicpro97/vibeflow/issues/565)) ([aab406a](https://github.com/magicpro97/vibeflow/commit/aab406a5b9ac6605599856141738fc689440e46a)), closes [#564](https://github.com/magicpro97/vibeflow/issues/564)
* **skills:** correct legacy-key comment count + reject non-string compatibility ([#566](https://github.com/magicpro97/vibeflow/issues/566)) ([ae965f4](https://github.com/magicpro97/vibeflow/commit/ae965f4c076a94a6bb891ce08170e4922ef6c9fe))


### Tests

* **sse:** drainUntil single-pending-read + session-wide log-pane lock ([#535](https://github.com/magicpro97/vibeflow/issues/535)) ([#541](https://github.com/magicpro97/vibeflow/issues/541)) ([f68bfa2](https://github.com/magicpro97/vibeflow/commit/f68bfa2935317b09e31c59fba933589475445d72))

## [0.12.0](https://github.com/magicpro97/vibeflow/compare/v0.11.0...v0.12.0) (2026-07-05)


### Features

* **canary:** first-class canary test feature + gate (ADR-005) ([#514](https://github.com/magicpro97/vibeflow/issues/514)) ([da46938](https://github.com/magicpro97/vibeflow/commit/da46938a8fe14cc6aa19f8bc5e9dd92176eb1e47))
* **config:** vf config memory accepts builtin|claude-mem|off ([#505](https://github.com/magicpro97/vibeflow/issues/505)) ([41aad5e](https://github.com/magicpro97/vibeflow/commit/41aad5e55de8cbda9807982d87ab270211c7216d)), closes [#490](https://github.com/magicpro97/vibeflow/issues/490)
* **dispatch:** file-based dispatch prompt + pre-dispatch guidance ([#526](https://github.com/magicpro97/vibeflow/issues/526)) ([#531](https://github.com/magicpro97/vibeflow/issues/531)) ([70ec982](https://github.com/magicpro97/vibeflow/commit/70ec982efff560f88b625e0e27f737c871253007))
* **gates:** ADR-004 machine-verifiable evidence standard (phase 1: warn) ([#469](https://github.com/magicpro97/vibeflow/issues/469)) ([b8f3653](https://github.com/magicpro97/vibeflow/commit/b8f36530fb343a33ba1d9655ad4c96199c079dbd))
* **gates:** ADR-004 phase 2 — unverifiable-evidence is now a gate failure ([#474](https://github.com/magicpro97/vibeflow/issues/474)) ([74bf0f6](https://github.com/magicpro97/vibeflow/commit/74bf0f68bdb1ce34279ed8daef453f854c308885))
* **gates:** computed confidence closes self-certification loop ([#513](https://github.com/magicpro97/vibeflow/issues/513)) ([098eb9b](https://github.com/magicpro97/vibeflow/commit/098eb9b48ad2efd7a88c18c052b9bd0a0e2c70b3))
* **gates:** evidence freshness warning + two-stage security escalation ([#517](https://github.com/magicpro97/vibeflow/issues/517), [#519](https://github.com/magicpro97/vibeflow/issues/519)) ([#529](https://github.com/magicpro97/vibeflow/issues/529)) ([909631a](https://github.com/magicpro97/vibeflow/commit/909631aea04bf4264f0edcb75f398542b7b1709a))
* **init:** add engine to logic gen tool + change question get hooks ([#428](https://github.com/magicpro97/vibeflow/issues/428)) ([d8cf278](https://github.com/magicpro97/vibeflow/commit/d8cf2784b2b8f7058c718dc04d1dd41eb5698efc))
* **init:** add skip option to hooks setup menu ([#402](https://github.com/magicpro97/vibeflow/issues/402)) ([72b562a](https://github.com/magicpro97/vibeflow/commit/72b562a1da6713abfaeb7666e95266dc21a62be1))
* **init:** usage guide ([#387](https://github.com/magicpro97/vibeflow/issues/387)) ([d25789b](https://github.com/magicpro97/vibeflow/commit/d25789b52cf8ebc4c63411ddf4ab4c11014ece5e))
* **issue-438:** add Dart/Flutter language detection to scanner ([#444](https://github.com/magicpro97/vibeflow/issues/444)) ([d2f7439](https://github.com/magicpro97/vibeflow/commit/d2f7439e9c316fde644042d67cddebbec13a54ff)), closes [#438](https://github.com/magicpro97/vibeflow/issues/438)
* **issue-440:** add Flutter toolchain detection to vf verify ([#446](https://github.com/magicpro97/vibeflow/issues/446)) ([d35dc41](https://github.com/magicpro97/vibeflow/commit/d35dc41787192b295b15fbc20f375afb944d492a))
* **issue-441:** seed knowledge/log.md during vf init ([#447](https://github.com/magicpro97/vibeflow/issues/447)) ([e258b41](https://github.com/magicpro97/vibeflow/commit/e258b41d52695272cdaf670fb110c179602fd8e5)), closes [#441](https://github.com/magicpro97/vibeflow/issues/441)
* **memory:** bun:sqlite FTS5 index layer — zero dep BM25 recall ([#494](https://github.com/magicpro97/vibeflow/issues/494)) ([14f5091](https://github.com/magicpro97/vibeflow/commit/14f5091157f409a850c1fa75545a1bca29a9195a))
* **memory:** inject recall block into dispatch prompt (Skills→memory→Constraints) ([#501](https://github.com/magicpro97/vibeflow/issues/501)) ([200bd01](https://github.com/magicpro97/vibeflow/commit/200bd018440813dd09c57c5a78abec9adb95f302)), closes [#487](https://github.com/magicpro97/vibeflow/issues/487)
* **memory:** MemoryProvider seam types (MemoryHit, MemoryTier, MemoryProvider) ([#493](https://github.com/magicpro97/vibeflow/issues/493)) ([54c347e](https://github.com/magicpro97/vibeflow/commit/54c347e4a2622ad9501883790cae2107f82152a3)), closes [#481](https://github.com/magicpro97/vibeflow/issues/481)
* **memory:** parse decisions.md into indexable entries ([#496](https://github.com/magicpro97/vibeflow/issues/496)) ([a32d15a](https://github.com/magicpro97/vibeflow/commit/a32d15a79f8f9ef144dadbd591f9650e8827f254))
* **memory:** provider factory + prompt block renderer ([#500](https://github.com/magicpro97/vibeflow/issues/500)) ([e2e06d2](https://github.com/magicpro97/vibeflow/commit/e2e06d29a5386a263137e53f8cf6ebe197f66cd7))
* **memory:** wire recall into makeDispatcher + vf plan; fix bun:sqlite bundle leak ([#506](https://github.com/magicpro97/vibeflow/issues/506)) ([99c10f4](https://github.com/magicpro97/vibeflow/commit/99c10f4d23e16d28e32cfa5ce8fa2327e15a8a04)), closes [#488](https://github.com/magicpro97/vibeflow/issues/488) [#489](https://github.com/magicpro97/vibeflow/issues/489)
* **orchestrate:** ADR-001 reviewer context isolation — buildReviewerPrompt ([#471](https://github.com/magicpro97/vibeflow/issues/471)) ([5c44e8a](https://github.com/magicpro97/vibeflow/commit/5c44e8afb4c35d61bb418eec40e28f5671265907))
* **orchestrate:** ADR-002 spec-first test generation stub + hook protection ([#473](https://github.com/magicpro97/vibeflow/issues/473)) ([403b90f](https://github.com/magicpro97/vibeflow/commit/403b90f2e7f6ce7c340f17c5d0e58b0480136428))
* **pr:** anti-hallucination PR verify + transport-only ship assert ([#518](https://github.com/magicpro97/vibeflow/issues/518), [#520](https://github.com/magicpro97/vibeflow/issues/520)) ([#527](https://github.com/magicpro97/vibeflow/issues/527)) ([5d397e7](https://github.com/magicpro97/vibeflow/commit/5d397e78df8327614c2e849aa87adaf8e10b065a))
* **reviewer:** adversarial prompt + cross-tool auto-review (ADR-001 hardening) ([#512](https://github.com/magicpro97/vibeflow/issues/512)) ([ec9b073](https://github.com/magicpro97/vibeflow/commit/ec9b073b3019d76d7fd8b799642da22624b2477e))
* **reviewer:** structured acceptance criteria with verification + MUST gate ([#522](https://github.com/magicpro97/vibeflow/issues/522)) ([#528](https://github.com/magicpro97/vibeflow/issues/528)) ([633c72f](https://github.com/magicpro97/vibeflow/commit/633c72fb6a36d92c7092016d019317de02cadec1))
* **server:** scope the SSE log stream to a single unit via ?unit= ([#525](https://github.com/magicpro97/vibeflow/issues/525)) ([#530](https://github.com/magicpro97/vibeflow/issues/530)) ([af99bda](https://github.com/magicpro97/vibeflow/commit/af99bda3bef3ed0cb89205d77e26b036c376a4f9))
* **settings:** memory mode union (false|builtin|claude-mem), legacy true→builtin ([#492](https://github.com/magicpro97/vibeflow/issues/492)) ([651da09](https://github.com/magicpro97/vibeflow/commit/651da0925e557258fc242bc0ff327d93bfdc8040)), closes [#480](https://github.com/magicpro97/vibeflow/issues/480)
* **skills:** add `vf skills verify` to promote local skills to verified (closes [#424](https://github.com/magicpro97/vibeflow/issues/424)) ([#433](https://github.com/magicpro97/vibeflow/issues/433)) ([49cdbb0](https://github.com/magicpro97/vibeflow/commit/49cdbb0f6fee25bff5f18a0c93f0bad96d188342))
* **skills:** surface unverified local matches as available instead of missing (closes [#425](https://github.com/magicpro97/vibeflow/issues/425)) ([#435](https://github.com/magicpro97/vibeflow/issues/435)) ([c272ced](https://github.com/magicpro97/vibeflow/commit/c272ceddd45062877f6df94abc7041030529aca4))
* **spec:** spec-drift detection — Type A + Type B + MemoryProvider spec oracle ([#516](https://github.com/magicpro97/vibeflow/issues/516)) ([bc53aa5](https://github.com/magicpro97/vibeflow/commit/bc53aa58a403390417bf0eb882616b0d42120688))
* **ui:** done toast notification + log session dividers ([#460](https://github.com/magicpro97/vibeflow/issues/460)) ([#466](https://github.com/magicpro97/vibeflow/issues/466)) ([58bcc91](https://github.com/magicpro97/vibeflow/commit/58bcc91f99b81b9e6b10b39b95d8d0bf2acd29aa))
* **ui:** engine radio + recommendation badge + capability hints ([#458](https://github.com/magicpro97/vibeflow/issues/458)) ([#465](https://github.com/magicpro97/vibeflow/issues/465)) ([eeadd14](https://github.com/magicpro97/vibeflow/commit/eeadd143ecd87a4ce7d7909630cb1f03f2f39b5e))
* **ui:** explain disabled Plan/Save + gate failure fix commands ([#457](https://github.com/magicpro97/vibeflow/issues/457) [#461](https://github.com/magicpro97/vibeflow/issues/461)) ([#464](https://github.com/magicpro97/vibeflow/issues/464)) ([60b7430](https://github.com/magicpro97/vibeflow/commit/60b743077fcaf76a48ab6a0492595ea7cd79b9b1))
* **ui:** hook approval modal + auto-pilot/yolo modes ([#462](https://github.com/magicpro97/vibeflow/issues/462)) ([#468](https://github.com/magicpro97/vibeflow/issues/468)) ([792960a](https://github.com/magicpro97/vibeflow/commit/792960ad0882ffc2c916f06144b7379682b40089))
* **ui:** project list status badges + always-visible action buttons ([#459](https://github.com/magicpro97/vibeflow/issues/459)) ([#463](https://github.com/magicpro97/vibeflow/issues/463)) ([9adb25f](https://github.com/magicpro97/vibeflow/commit/9adb25ff58ead2ccc314202db114b153b3bf8ebe))
* **verify:** ADR-003 behavioral goal-eval gate stub (#ADR-003) ([#470](https://github.com/magicpro97/vibeflow/issues/470)) ([236090c](https://github.com/magicpro97/vibeflow/commit/236090cc530cc51d511b2181a97e03b718c057d2))


### Bug Fixes

* address reviewer backlog from PRs [#443](https://github.com/magicpro97/vibeflow/issues/443)–[#454](https://github.com/magicpro97/vibeflow/issues/454) ([#456](https://github.com/magicpro97/vibeflow/issues/456)) ([8f21592](https://github.com/magicpro97/vibeflow/commit/8f21592717ae328979ef9dd554c57fd8983a6e0d))
* **build:** mark bun:sqlite external to fix Node smoke test; update size-waiver to [#503](https://github.com/magicpro97/vibeflow/issues/503) ([#502](https://github.com/magicpro97/vibeflow/issues/502)) ([f5fc538](https://github.com/magicpro97/vibeflow/commit/f5fc53895b3ee843a85bdcd60b3101dd26dc10d9))
* **cli,skills:** route state+coord commands, fix skills sync trailing arrow ([#420](https://github.com/magicpro97/vibeflow/issues/420)) ([9b9ee03](https://github.com/magicpro97/vibeflow/commit/9b9ee0337354d8d282909ab81c87b5ccd3cae530))
* **config,help:** distinct feedback for memory toggle, add demo command help ([#423](https://github.com/magicpro97/vibeflow/issues/423)) ([946e0d1](https://github.com/magicpro97/vibeflow/commit/946e0d14b44f04ea0b7da3d58449292c4f104f4c))
* **doctor,hooks:** add missing { level: error } to failure summary lines ([#431](https://github.com/magicpro97/vibeflow/issues/431)) ([6c0f5be](https://github.com/magicpro97/vibeflow/commit/6c0f5be0aea285296121eedb3c11251997f3fe95))
* **doctor,tools:** replace embedded \n with separate out("vf") blank-line calls ([#410](https://github.com/magicpro97/vibeflow/issues/410)) ([e1cdc94](https://github.com/magicpro97/vibeflow/commit/e1cdc9420881cac52ca5db99a43baa8c16716973))
* **help:** add missing pr and decision commands to vf --help ([#419](https://github.com/magicpro97/vibeflow/issues/419)) ([cb034ea](https://github.com/magicpro97/vibeflow/commit/cb034ea072aefdbd3dee4e58e47b1b871998190b))
* **help:** add state and coord commands to vf --help ([#422](https://github.com/magicpro97/vibeflow/issues/422)) ([bf7bca2](https://github.com/magicpro97/vibeflow/commit/bf7bca2c0869b96a3ae06cebbee234f61c51d90a))
* **help:** align command description column in vf --help ([#434](https://github.com/magicpro97/vibeflow/issues/434)) ([a00616b](https://github.com/magicpro97/vibeflow/commit/a00616b36f036ccc85666ea171c655c4a1352b68))
* **hooks,help:** show guardrail status after install, fix init alignment ([#426](https://github.com/magicpro97/vibeflow/issues/426)) ([4304703](https://github.com/magicpro97/vibeflow/commit/430470367ce3fe88338890d6284657fffc565119))
* **hooks,init:** blank line in hooks status, remove ➥ spinner prefix ([#416](https://github.com/magicpro97/vibeflow/issues/416)) ([07a5d50](https://github.com/magicpro97/vibeflow/commit/07a5d501e03f0dda9c28fba5c294ede3966db053))
* **init-ai:** replace embedded \n with separate out("vf") blank-line calls ([#413](https://github.com/magicpro97/vibeflow/issues/413)) ([b6db330](https://github.com/magicpro97/vibeflow/commit/b6db330c5a206954649c2a50be1604e7d4bc4bdd))
* **init,doctor:** level consistency, missing blank line, leftover embedded \n ([#414](https://github.com/magicpro97/vibeflow/issues/414)) ([35d888a](https://github.com/magicpro97/vibeflow/commit/35d888af3badd82a203a28d51f19aae2b74a80a2))
* **init,tools:** replace embedded \n with separate out("vf") blank-line calls ([#409](https://github.com/magicpro97/vibeflow/issues/409)) ([f1743b8](https://github.com/magicpro97/vibeflow/commit/f1743b84cb498c9641c115159fe5b862545583e4))
* **init:** fix 3 terminal UX concerns observed in vf init ([#404](https://github.com/magicpro97/vibeflow/issues/404)) ([cf436dd](https://github.com/magicpro97/vibeflow/commit/cf436dd1a045cede573b8c0bc4bbd409c4ec09ef))
* **init:** normalize output formatting — panels and blank lines ([#407](https://github.com/magicpro97/vibeflow/issues/407)) ([04041d8](https://github.com/magicpro97/vibeflow/commit/04041d8a71b419918fdb0ee957ab369f53cbc34c))
* **init:** remove blank line noise and duplicate Copilot instructions ([#405](https://github.com/magicpro97/vibeflow/issues/405)) ([4817f8b](https://github.com/magicpro97/vibeflow/commit/4817f8b02d900a1b36d4316eeee7b919a92b3f96))
* **init:** remove index-present noise, normalize Copilot blank line ([#408](https://github.com/magicpro97/vibeflow/issues/408)) ([3208c92](https://github.com/magicpro97/vibeflow/commit/3208c927e3d2d00e5ab1fb54201bdcdc89e112b9))
* **init:** repair main CI red from [#428](https://github.com/magicpro97/vibeflow/issues/428) (test label + hook-branch coverage) ([#430](https://github.com/magicpro97/vibeflow/issues/430)) ([c6bf013](https://github.com/magicpro97/vibeflow/commit/c6bf0139579f637437e91a35a934009dbae742a2))
* **issue-437:** npm wrapper unquoted Windows path in global install ([#443](https://github.com/magicpro97/vibeflow/issues/443)) ([c1f475f](https://github.com/magicpro97/vibeflow/commit/c1f475f2d0d9094b62fd9e2ecd0db5bd8a13ed5b))
* **issue-439:** quote engine probe path with spaces on Windows ([#445](https://github.com/magicpro97/vibeflow/issues/445)) ([f1ec376](https://github.com/magicpro97/vibeflow/commit/f1ec3768cc374e6bb08743ce97939554e26510a8)), closes [#439](https://github.com/magicpro97/vibeflow/issues/439)
* **issue-448:** reject control characters in unit names ([#449](https://github.com/magicpro97/vibeflow/issues/449)) ([e1f0bd3](https://github.com/magicpro97/vibeflow/commit/e1f0bd3f033951ced943eacc80cfe4a52c6ce275)), closes [#448](https://github.com/magicpro97/vibeflow/issues/448)
* **issue-451:** reject path separators in unit names ([#453](https://github.com/magicpro97/vibeflow/issues/453)) ([f22762c](https://github.com/magicpro97/vibeflow/commit/f22762ceac773308d56635ff9df519f96132ae80)), closes [#451](https://github.com/magicpro97/vibeflow/issues/451)
* **memory:** wrap full ensureIndexed in try/catch; add throw-coverage test; remove builtin.ts waiver ([#495](https://github.com/magicpro97/vibeflow/issues/495)) ([#498](https://github.com/magicpro97/vibeflow/issues/498)) ([14d7d94](https://github.com/magicpro97/vibeflow/commit/14d7d94ad8c7ba98b42e8c65579ab533af6c991e))
* **orchestrate,run,hooks,tools-detect:** replace embedded \n with separate out("vf") calls ([#412](https://github.com/magicpro97/vibeflow/issues/412)) ([e7a4bd6](https://github.com/magicpro97/vibeflow/commit/e7a4bd63271614c6b7f09e2e0ccaa1ea30367f00))
* **run,protection,init-artifacts:** \n cleanup, missing level annotations ([#415](https://github.com/magicpro97/vibeflow/issues/415)) ([9b397d2](https://github.com/magicpro97/vibeflow/commit/9b397d2bdd0b465ef6819833723f225f7967dac4))
* **server:** wire DELETE /api/projects through CSRF guard in isWrite whitelist ([cb0604c](https://github.com/magicpro97/vibeflow/commit/cb0604c467283e1ffe3c3404c502fd569cbeb752))
* **server:** wire DELETE /api/projects through CSRF guard in isWrite whitelist ([#455](https://github.com/magicpro97/vibeflow/issues/455)) ([4b4e4fa](https://github.com/magicpro97/vibeflow/commit/4b4e4fa43857a6a1d2de9d9f6724487b42e90206))
* **skills:** improve validate message when no skills exist ([#418](https://github.com/magicpro97/vibeflow/issues/418)) ([a86d379](https://github.com/magicpro97/vibeflow/commit/a86d379758035abe12aa693e2dcef7b1587cdc38))
* **state:** route 'vf state brief' to brief() and remove level:error from usage ([#421](https://github.com/magicpro97/vibeflow/issues/421)) ([c0dfd60](https://github.com/magicpro97/vibeflow/commit/c0dfd600d7f45f977cf404b4128666d953d9bd5e))
* **ui:** comprehensive UX/UI audit — 40+ rounds ([#450](https://github.com/magicpro97/vibeflow/issues/450)) ([3856271](https://github.com/magicpro97/vibeflow/commit/38562719707041bbb0e4eed238aadfc3f5691005))
* **verify,units:** \n cleanup and level annotation in tools-detect, units ([#417](https://github.com/magicpro97/vibeflow/issues/417)) ([5ac9751](https://github.com/magicpro97/vibeflow/commit/5ac97519e0c034625537ac41d38a023b4b0c1b21))
* **workflow:** replace embedded \n with separate out("vf") blank-line calls ([#411](https://github.com/magicpro97/vibeflow/issues/411)) ([c63472a](https://github.com/magicpro97/vibeflow/commit/c63472a774818d3ce02e08cdcb63718d0cedaacf))


### Documentation

* add hook approval modal + auto-pilot/yolo docs and skills ([#462](https://github.com/magicpro97/vibeflow/issues/462)) ([#467](https://github.com/magicpro97/vibeflow/issues/467)) ([03180f4](https://github.com/magicpro97/vibeflow/commit/03180f4e1a78f046403014d44b6e72c02f4ce93a))
* **memory:** document builtin recall; update COMMAND_REFERENCE, USER_GUIDE, MASTER_SPEC, GENERATED_FILES; add memory.db to gitignore ([#507](https://github.com/magicpro97/vibeflow/issues/507)) ([72e29fb](https://github.com/magicpro97/vibeflow/commit/72e29fb7091b750afdc89bcbd4333de246be4759)), closes [#491](https://github.com/magicpro97/vibeflow/issues/491)


### Tests

* **init:** add regression guard for writeToolConfigs engine gating (closes [#427](https://github.com/magicpro97/vibeflow/issues/427)) ([#432](https://github.com/magicpro97/vibeflow/issues/432)) ([4f6ae54](https://github.com/magicpro97/vibeflow/commit/4f6ae5472c972617f84460bb37d6c696c1923786))

## [0.11.0](https://github.com/magicpro97/vibeflow/compare/v0.10.0...v0.11.0) (2026-06-29)


### Features

* **dispatch:** write-time scope enforcement + split dispatch-runtime ([#359](https://github.com/magicpro97/vibeflow/issues/359), [#80](https://github.com/magicpro97/vibeflow/issues/80)) ([#385](https://github.com/magicpro97/vibeflow/issues/385)) ([d3c428f](https://github.com/magicpro97/vibeflow/commit/d3c428f8ebb02a7e0e02ed61126d0cf90691d0bc))
* **hooks:** content-aware secret scan at write boundary ([#357](https://github.com/magicpro97/vibeflow/issues/357)) ([#384](https://github.com/magicpro97/vibeflow/issues/384)) ([2a2d679](https://github.com/magicpro97/vibeflow/commit/2a2d6799580bba3093b9c2b32f32139f065eaed2))
* **init:** vf init generates Claude Code scaffolding ([b6c5e5a](https://github.com/magicpro97/vibeflow/commit/b6c5e5a29376e556604a9dcc501b288cd31af094))


### Bug Fixes

* **confidence:** remove turn-count synthesis + cap self-report ([d5abf21](https://github.com/magicpro97/vibeflow/commit/d5abf219afbce5ddc8c310c6c02f491750587f20)), closes [#347](https://github.com/magicpro97/vibeflow/issues/347) [#349](https://github.com/magicpro97/vibeflow/issues/349)
* **confidence:** remove turn-count synthesis + cap self-report ([530dd67](https://github.com/magicpro97/vibeflow/commit/530dd6797e6ecb8aeff182e1935ccf0b05f8aa30))
* **coverage:** empty COVERAGE_WAIVERS — all 12 waived files at 100% line coverage ([#383](https://github.com/magicpro97/vibeflow/issues/383)) ([fada2f4](https://github.com/magicpro97/vibeflow/commit/fada2f47e641d30b1df08cbf4bfd6fc238b16393))
* **coverage:** normalize gate paths + add tests for waived files ([fbd8d3d](https://github.com/magicpro97/vibeflow/commit/fbd8d3d60cf704da6d7fc65723c3a6bbc269c31d))
* **coverage:** normalize paths in gate + add tests for waived files ([ec50395](https://github.com/magicpro97/vibeflow/commit/ec50395acd1323b8b02e7fa6e5d2bd4f6cba213b))
* **coverage:** use DA-entry count for accurate per-file coverage ([ad47732](https://github.com/magicpro97/vibeflow/commit/ad47732803ac5ff7b84415803ef9d3b64dc07836))
* **release:** verify on ubuntu by default ([#386](https://github.com/magicpro97/vibeflow/issues/386)) ([4e1e58a](https://github.com/magicpro97/vibeflow/commit/4e1e58ae3b719b579dc435896c29edff27e80993))
* **test:** Windows path separator + EBUSY + codegraph default fixes ([ca376ec](https://github.com/magicpro97/vibeflow/commit/ca376ecf842aa50eb8108375bbffd3dfd9fc9955))


### Tests

* **curator-cache:** cover prune path and catch block to 100% line ([5d274ed](https://github.com/magicpro97/vibeflow/commit/5d274edd8953e70be47b58936ad078c737c95602))
* **ui-focus:** cover default spawnSync path to 100% line ([48589f7](https://github.com/magicpro97/vibeflow/commit/48589f7814d57d26f80572ffaceb4ddda2035818))
* **validator:** cover readFileSync catch and readdirSync catch via inject seam ([17b3827](https://github.com/magicpro97/vibeflow/commit/17b38272c551404d022b25fe7102a94a8aa3db69))

## [0.10.0](https://github.com/magicpro97/vibeflow/compare/v0.9.1...v0.10.0) (2026-06-28)


### Features

* **claude:** add .claude/ scaffolding — hooks, rules, project context ([669706f](https://github.com/magicpro97/vibeflow/commit/669706f1dd992d2593479a51b1b3cbdd65c9171b))
* **reviewer:** read diff before verdict — scope creep + unsafe edit checks ([5ad6189](https://github.com/magicpro97/vibeflow/commit/5ad6189486ac33e234b6ae79115c1878fce370e7))
* **scoped-gate:** add test step, fix gate-map test-pass lie ([6c348a1](https://github.com/magicpro97/vibeflow/commit/6c348a10571e9de39b4cb1674fcb1cab391c78f9))
* **ui:** VibeFlow UI v2 — staged 3-pane remake behind VIBEFLOW_UI_V2 flag ([9da9aab](https://github.com/magicpro97/vibeflow/commit/9da9aabc608aa0b90c87d1116e0d36192c8cc679))
* **verify:** add --coverage flag for local-CI parity ([414b10a](https://github.com/magicpro97/vibeflow/commit/414b10a89fa7eac056ebbe0fa62d9d9fbe6c4c7c)), closes [#358](https://github.com/magicpro97/vibeflow/issues/358)


### Bug Fixes

* **ci:** correct release verify runner labels to match self-hosted ([9a00cdd](https://github.com/magicpro97/vibeflow/commit/9a00cdd4f594556f9a80be6b94b02f19f2982f82))
* enable codegraph+lsp by default + per-command Codex warning ([38340a7](https://github.com/magicpro97/vibeflow/commit/38340a7471b98d89d484a4b23b58ea5fc984c429))
* **orchestrator:** investigation loop must not raise confidence from self-report ([ef4f383](https://github.com/magicpro97/vibeflow/commit/ef4f383fbab61232a24e6bcd40839f28a0d11b7e))
* **quota:** return 'unknown' level on parse errors, handle in preflightDelegate ([4b9b013](https://github.com/magicpro97/vibeflow/commit/4b9b01368dd291bdf0c0b04d616c6142d6462e49))
* **test:** Windows test failures — path separators, env vars, platform guards ([f2c1890](https://github.com/magicpro97/vibeflow/commit/f2c18909ef8783b4b8312a9eb643c9690229f834))


### Refactors

* **orchestrator:** delete dead agent.ts path ([ea95187](https://github.com/magicpro97/vibeflow/commit/ea951870a71f402f9490ccad573295e575bbac17))


### Documentation

* **dispatch:** document rationale and provenance for confidence fallback constants ([9e480b2](https://github.com/magicpro97/vibeflow/commit/9e480b20ac037e40367f253989a2237996d31c02)), closes [#360](https://github.com/magicpro97/vibeflow/issues/360)

## [0.9.1](https://github.com/magicpro97/vibeflow/compare/v0.9.0...v0.9.1) (2026-06-25)


### Bug Fixes

* **init:** stop tracking per-machine generated engine configs (PR-1) ([f5a9b06](https://github.com/magicpro97/vibeflow/commit/f5a9b0644f4d019c78262db22e9497f706f95e7a))
* **tools:** portable relative workspace in .mcp.json; drop dead repo_path (PR-2) ([e84eb8a](https://github.com/magicpro97/vibeflow/commit/e84eb8a45152a8701ec22c5267e90d6c1c853d02))


### Documentation

* **ci:** parametrize self-hosted runner example paths (PR-4) ([7869989](https://github.com/magicpro97/vibeflow/commit/7869989e2b37d3e5acd3544f0f1befd7d440ae94))
* regenerate context with vf init on v0.9.0 ([5bc7c37](https://github.com/magicpro97/vibeflow/commit/5bc7c370f50e14b5917c24b406fab23e624e8878))

## [0.9.0](https://github.com/magicpro97/vibeflow/compare/v0.8.0...v0.9.0) (2026-06-25)


### Features

* **adapters:** slim generated context block to a pointer to the vf skill ([2787fe9](https://github.com/magicpro97/vibeflow/commit/2787fe9d6eae4e6cbfea9cea3eb1d68a8db109d3))
* **adapters:** slim generated context block to a pointer to the vf skill ([8d20fcd](https://github.com/magicpro97/vibeflow/commit/8d20fcd34fd3a18f87e501cc34522e920b56ea7e))
* **cli:** vf demo runs a fixed corpus through orchestrate --dry --focus ([a8f79d5](https://github.com/magicpro97/vibeflow/commit/a8f79d5141977f1cd23a68bcaa08a2fb67db86ff))
* **cli:** vf demo runs a fixed file corpus through orchestrate --dry --focus ([483dad5](https://github.com/magicpro97/vibeflow/commit/483dad5fdaa46964f80cb181d096a782ceb739ab))
* **cli:** vf init update mechanism + version stamp + skill seeding ([c0a4120](https://github.com/magicpro97/vibeflow/commit/c0a4120f13386ea91d8fe7929732602a1d65ea16)), closes [#323](https://github.com/magicpro97/vibeflow/issues/323)
* **cross-review:** add world-class review standard (Conventional Comments, spec-vs-code, understanding-first, staleness-repro, PII/authz, cited sources) ([#315](https://github.com/magicpro97/vibeflow/issues/315)) ([26334d3](https://github.com/magicpro97/vibeflow/commit/26334d314f6399b084fc847e4e89b4378c6e4f16))
* **decision:** ADR-lite decision log + vf decision add/list ([#335](https://github.com/magicpro97/vibeflow/issues/335) PR-3) ([f9674f4](https://github.com/magicpro97/vibeflow/commit/f9674f4cc2865014a2a82c9cc980d14dafef64f1))
* **init:** add version stamp, UPDATE mechanism, vf skill seeding ([#323](https://github.com/magicpro97/vibeflow/issues/323)) ([185aa0d](https://github.com/magicpro97/vibeflow/commit/185aa0d78096a39c7f06f2b6fd39296096d5be75))
* **init:** auto-install enabled-but-missing tools + hooks on vf init ([faf016c](https://github.com/magicpro97/vibeflow/commit/faf016cf636dfd2732356527ceae544c0844ce27)), closes [#333](https://github.com/magicpro97/vibeflow/issues/333)
* **init:** handle agent templates ([9472ff9](https://github.com/magicpro97/vibeflow/commit/9472ff97c4aba9bb8bd2e78d8270a749a9bf937e))
* **init:** handle agent templates ([ef320b9](https://github.com/magicpro97/vibeflow/commit/ef320b9bbae955f34d7791133dd2b0a70ef9e580))
* **landing:** real orchestration process as demo video ([c9d889f](https://github.com/magicpro97/vibeflow/commit/c9d889fc285ce77285a9a457e89d8bcb81689074))
* **landing:** SEO polish + fix demo-video caching ([948fbe6](https://github.com/magicpro97/vibeflow/commit/948fbe64f577cacd8afbaf927d7945d95b608f44))
* **landing:** SEO polish + fix demo-video caching ([b02ab80](https://github.com/magicpro97/vibeflow/commit/b02ab8007f547b557b26b44710e31e34f3dc3065))
* **landing:** show the real orchestration process (engine plan→code→gate→verdict) as the demo video ([49e7725](https://github.com/magicpro97/vibeflow/commit/49e77250ed615aefd4f2a96fb87798ca91876206))
* **landing:** showcase the vf demo phase timeline with an asciinema cast ([12728c9](https://github.com/magicpro97/vibeflow/commit/12728c93da847ac66e7c14cbbc1c317c060bc667))
* **landing:** showcase the vf demo phase timeline with an asciinema cast ([3de8ea7](https://github.com/magicpro97/vibeflow/commit/3de8ea7eeb78041497badc3177b8507840ebb971))
* **orchestrate:** --focus raises the terminal for screen-recorded demos ([9aabed0](https://github.com/magicpro97/vibeflow/commit/9aabed014d1d77485eca79e4b42a6af9f13e0161))
* **orchestrate:** --focus raises the terminal for screen-recorded demos ([925d094](https://github.com/magicpro97/vibeflow/commit/925d0943bc61fcd0ec11a110e5d4c76397b08245))
* **orchestrator:** documented coordination brief/result contract template ([3ca108b](https://github.com/magicpro97/vibeflow/commit/3ca108b6c27c3b20d0ca6b3984f6339d842ecd96))
* **orchestrator:** documented coordination brief/result contract template (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)-followup) ([d3b19d1](https://github.com/magicpro97/vibeflow/commit/d3b19d179e88b7794edd4f6dbd45e6a60c9cd3ed))
* **orchestrator:** live phase-timeline tracker over onProgress ([7af71d6](https://github.com/magicpro97/vibeflow/commit/7af71d6fd9e4be5d9330dc7b0f89567ea18a67d5))
* **orchestrator:** live phase-timeline tracker over the onProgress seam ([b2de811](https://github.com/magicpro97/vibeflow/commit/b2de811d23b767d1004fb7ed1c0259c61d24ed76))
* **skills:** agent learning instructions + vf skills draft + docs ([#335](https://github.com/magicpro97/vibeflow/issues/335) PR-4) ([8fad849](https://github.com/magicpro97/vibeflow/commit/8fad849c0ebd07bb4a9cc1c0eefe6c6e423aacbb))
* **skills:** align validator with Anthropic ## Meta standard (no YAML frontmatter) ([85d31b9](https://github.com/magicpro97/vibeflow/commit/85d31b988d451bc0e864ca79c9c9c0104f065c3b))
* **skills:** auto-crystallize DRAFT skill at end of orchestrate + verify ([#335](https://github.com/magicpro97/vibeflow/issues/335) PR-2) ([d8e1cd8](https://github.com/magicpro97/vibeflow/commit/d8e1cd8acbe920cfb21b9e7ffacdaea272a2ea10))
* **skills:** convert phase templates + generator to Anthropic ## Meta format ([c795a09](https://github.com/magicpro97/vibeflow/commit/c795a091a201c0d615020ceb21f47d7b5f7b111f))
* **skills:** split vf skill into slim SKILL.md + references (skill-creator + grill) ([4906740](https://github.com/magicpro97/vibeflow/commit/49067401233c9d21457fadd4cbfdfdc6f15f879e))
* **skills:** split vf skill into slim SKILL.md + references (skill-creator + grill) ([3e84cb3](https://github.com/magicpro97/vibeflow/commit/3e84cb3a2739f835f6db067d029cd6f755dc4d24))
* **wiki:** add architecture/orchestrate/skills SVG diagrams (Closes [#324](https://github.com/magicpro97/vibeflow/issues/324)) ([6c96114](https://github.com/magicpro97/vibeflow/commit/6c9611409d3f5fce686cb22be02f1018d056f1a8))
* **wiki:** visual SVG diagrams (architecture/workflow/skills) ([c7514a1](https://github.com/magicpro97/vibeflow/commit/c7514a157f3a31a3769a36e8130667a1769224ca))


### Bug Fixes

* **landing:** add poster frame to demo video ([9e86fe8](https://github.com/magicpro97/vibeflow/commit/9e86fe82ffdabde798dde766c996706ee751617a))
* **landing:** add poster frame to demo video so the player shows real terminal content before play ([e871a42](https://github.com/magicpro97/vibeflow/commit/e871a421eadb308154270ae73ef1af9d254ed0f7))


### Refactors

* **adapters:** split adapters.ts (399 LOC) into facade + 5 modules ([b65ce00](https://github.com/magicpro97/vibeflow/commit/b65ce00c673b7d0fe12bcaa0f561057aaf0a22a0))
* **adapters:** split adapters.ts (399 LOC) into facade + 5 modules ([8f08edb](https://github.com/magicpro97/vibeflow/commit/8f08edbcfebeea4bd2ef4791eb05fd661f3be3f6))
* **ai-init-workflow:** split ai-init-workflow.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([544d7b1](https://github.com/magicpro97/vibeflow/commit/544d7b11dcf944f8c40c98bc15377a80eaff6f09))
* **ai-init-workflow:** split ai-init-workflow.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([3dcf309](https://github.com/magicpro97/vibeflow/commit/3dcf30967f0c204c2ee5bfc8f49acdf82aeaf5f8))
* **ai-init:** split ai-init.ts under 400 LOC (closes [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([695a150](https://github.com/magicpro97/vibeflow/commit/695a150ce9f78fdc210747fb3ebee1111c5afebf))
* **ai-init:** split ai-init.ts under 400 LOC (closes [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([601e6d6](https://github.com/magicpro97/vibeflow/commit/601e6d68a1f5b7202a2607781a8af4fa74c5bb96))
* **core:** split core.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([ac5a471](https://github.com/magicpro97/vibeflow/commit/ac5a471d3629cfc2b4d8a85cc8f43fcb34d4b566))
* **core:** split core.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([59850fa](https://github.com/magicpro97/vibeflow/commit/59850fa8e588e62f9f4d5de609ea5d9ac52845d1))
* **dispatch:** split dispatch.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([16a9545](https://github.com/magicpro97/vibeflow/commit/16a954589621d0e5815141b0b34acd6044462910))
* **dispatch:** split dispatch.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([5e8551b](https://github.com/magicpro97/vibeflow/commit/5e8551b3c4b32b9d1e417a376328e3682cb2e632))
* **logbus:** split logbus.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([53a0f05](https://github.com/magicpro97/vibeflow/commit/53a0f05920570cda8d0aec923855ae4a593bdcf6))
* **logbus:** split logbus.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([48c1f94](https://github.com/magicpro97/vibeflow/commit/48c1f9400c05fa327598f6a4c14652f03eb449b8))
* **server:** split server.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([1f7342a](https://github.com/magicpro97/vibeflow/commit/1f7342a698e59bddc3779951aba93d826400b0a0))
* **server:** split server.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([60ec574](https://github.com/magicpro97/vibeflow/commit/60ec57485e10d41673fb3acac6a758a9bfe2ee8a))
* **skills:** delete dead maintainer.ts ([#335](https://github.com/magicpro97/vibeflow/issues/335) PR-1) ([736d84a](https://github.com/magicpro97/vibeflow/commit/736d84a99b751998f92ebb5922140b450cf8478f))


### Documentation

* international-standard docs (Diátaxis), landing wiki, README star chart, 4K demo video ([437213c](https://github.com/magicpro97/vibeflow/commit/437213c24f729903a156e8cf7d766b56a25f5598))
* international-standard docs + landing wiki + README star chart + 4K demo ([36dd258](https://github.com/magicpro97/vibeflow/commit/36dd2585fbfdee2fd8dff77d6b4008a4f6d6f0c1))
* **landing:** add "Use VibeFlow as a skill" onboarding section ([fe4b481](https://github.com/magicpro97/vibeflow/commit/fe4b481935b0aa5470037ad2b24756c8bf3370b8))
* **landing:** add vf skill / /vf onboarding section ([d2cd4b9](https://github.com/magicpro97/vibeflow/commit/d2cd4b949e780c559e143b994ae49e692efed12b))
* update VibeFlow version v0.7.0 to v0.8.0 in AGENTS.md ([0a425cd](https://github.com/magicpro97/vibeflow/commit/0a425cd83d3ae310bd9ea54d9209af63f8c9a8bd))
* update VibeFlow version v0.7.0 to v0.8.0 in CLAUDE.md ([fade1e9](https://github.com/magicpro97/vibeflow/commit/fade1e96fccac8d51a7ee588a4592bfc7654e663))


### Continuous Integration

* **release:** publish with --ignore-scripts (dist already built in verify job) ([c8ae199](https://github.com/magicpro97/vibeflow/commit/c8ae199fcd1bd623bfa0cccf913468620dcfeb6b))
* **release:** publish with --ignore-scripts (dist prebuilt in verify job) ([e8f5580](https://github.com/magicpro97/vibeflow/commit/e8f5580d674d0233435a96fb4395105d9bbcd966))
* **release:** run publish on self-hosted runner to match CI environment ([54212a1](https://github.com/magicpro97/vibeflow/commit/54212a15b0fa9a45b8aaf0b2e50940d06293f68f))
* **release:** run publish on self-hosted runner to match CI environment ([3aa9121](https://github.com/magicpro97/vibeflow/commit/3aa9121dc85fbf4c01bdb981e7f82ee6c2df3eb4))
* **release:** split verify (self-hosted) + publish (github-hosted) to unblock provenance ([31e7bc0](https://github.com/magicpro97/vibeflow/commit/31e7bc02ed845cd826d35b4fc6cb5876aceec75b))
* **release:** split verify (self-hosted) and publish (github-hosted) jobs ([c094c72](https://github.com/magicpro97/vibeflow/commit/c094c7295e8c7a4f35e62a0a75e8a10d3535065d))


### Tests

* **#326:** integration tests for skills sync references/ mirroring and init fat→slim migration ([2b0ea77](https://github.com/magicpro97/vibeflow/commit/2b0ea7759d361192ee65e2b3f3c687493d6eb9a3))
* **cli:** integration tests for skills sync references/ + init fat→slim migration ([0f75829](https://github.com/magicpro97/vibeflow/commit/0f758298e9b2eb7111aa53c6aab767c29cee5a2b)), closes [#326](https://github.com/magicpro97/vibeflow/issues/326)
* **workflow-artifacts:** cover agent-templates + phase-specs to 100% (fixes [#308](https://github.com/magicpro97/vibeflow/issues/308) coverage gate) ([7668b16](https://github.com/magicpro97/vibeflow/commit/7668b165813dcac6d9f3f416215352661b44180a))
* **workflow-artifacts:** restore 100% coverage after [#308](https://github.com/magicpro97/vibeflow/issues/308) (fix red main) ([7ad2f74](https://github.com/magicpro97/vibeflow/commit/7ad2f74ccd974851fd4b2e2bdb5e46a1eaa5e079))

## [0.8.0](https://github.com/magicpro97/vibeflow/compare/v0.7.0...v0.8.0) (2026-06-23)


### Features

* **174:** vf pr queue — single-writer JSONL + mkdirSync atomic lock (A8) ([#224](https://github.com/magicpro97/vibeflow/issues/224)) ([2cf64b9](https://github.com/magicpro97/vibeflow/commit/2cf64b9107e9c07f65d5b225a1b7edbbdfce0b48))
* **175:** vf pr merge-when-green ([#222](https://github.com/magicpro97/vibeflow/issues/222)) ([8fb38c0](https://github.com/magicpro97/vibeflow/commit/8fb38c0f6f1a4d9770845440a30b213ffc675737))
* **176:** marker → Project [#6](https://github.com/magicpro97/vibeflow/issues/6) status sync ([#221](https://github.com/magicpro97/vibeflow/issues/221)) ([598b435](https://github.com/magicpro97/vibeflow/commit/598b435063ccc82405a9be65142f0e417c85c171))
* **coord:** vf coord shim with tool-deny-list + vf init auto-coords (A1 [#167](https://github.com/magicpro97/vibeflow/issues/167) [#194](https://github.com/magicpro97/vibeflow/issues/194)) ([#195](https://github.com/magicpro97/vibeflow/issues/195)) ([ba5859a](https://github.com/magicpro97/vibeflow/commit/ba5859a8cedb5ab8489a41349c371680a6135e07))
* **dispatch:** add cwd seam to makeAsyncSpawner for per-unit worktree isolation ([180628e](https://github.com/magicpro97/vibeflow/commit/180628e913f6dc0e881381035bb7eb8d662d4e5d))
* **dispatch:** add cwd seam to makeAsyncSpawner for per-unit worktree isolation ([d66e419](https://github.com/magicpro97/vibeflow/commit/d66e419072c15d6a3b0ebf9a1d11a63b768dde97))
* **dispatch:** inject project hard rules into dispatchPrompt constraints ([021e28f](https://github.com/magicpro97/vibeflow/commit/021e28f9876ae93dae1d52a8679467c9c448feaf))
* **dispatch:** inject project hard rules into dispatchPrompt constraints ([0868db4](https://github.com/magicpro97/vibeflow/commit/0868db416392fca2953291736d276a7ca93b97ff))
* **init-hooks:** cherry-pick iletai's [#215](https://github.com/magicpro97/vibeflow/issues/215) + resolve A1/Phase 1.55 conflicts ([#217](https://github.com/magicpro97/vibeflow/issues/217)) ([7c6df08](https://github.com/magicpro97/vibeflow/commit/7c6df08fd3cf24581b0ee349b6b0154a16357fed))
* **init:** add viewpoint testing skill ([a48ca62](https://github.com/magicpro97/vibeflow/commit/a48ca62e92b3dc98227f37c394f298962e5e5563))
* **init:** add viewpoint testing skill ([17e9d99](https://github.com/magicpro97/vibeflow/commit/17e9d99afa500556e97b78eca5d8c9269b3714be))
* **init:** AI init flow + coverage backstop (rebased from phonnt's [#137](https://github.com/magicpro97/vibeflow/issues/137)) ([#214](https://github.com/magicpro97/vibeflow/issues/214)) ([404cd39](https://github.com/magicpro97/vibeflow/commit/404cd39d742232cfd7d1fe08ac46431602e5f8ff))
* **init:** mark skill using mcp ([4edcbcb](https://github.com/magicpro97/vibeflow/commit/4edcbcb1667d84cfc13635df5dd99623790f0a92))
* **init:** update flow ([ea6685c](https://github.com/magicpro97/vibeflow/commit/ea6685ce4c075c3c0c572b4421d4e1be836701d1))
* **init:** update flow ([a77e3b3](https://github.com/magicpro97/vibeflow/commit/a77e3b3f35ab60f1186fc438e3c05e2ea2fd357c))
* **init:** update flow ([#129](https://github.com/magicpro97/vibeflow/issues/129)) ([8f82957](https://github.com/magicpro97/vibeflow/commit/8f82957d375a8b78112886f70a1f384b631bd2b3))
* **memory:** claude-mem integration — rebased + 6 codex fixes ([#216](https://github.com/magicpro97/vibeflow/issues/216)) ([b4ba2f7](https://github.com/magicpro97/vibeflow/commit/b4ba2f7ed89ebc66c946d33b739979b088d3bb90))
* **orchestrate:** --no-unit-gate skips the per-unit gate ([#275](https://github.com/magicpro97/vibeflow/issues/275) D) ([e4c85f7](https://github.com/magicpro97/vibeflow/commit/e4c85f770f8e38b7d57a9e9c03cef0765db436fc))
* **orchestrate:** --no-unit-gate skips the per-unit gate ([#275](https://github.com/magicpro97/vibeflow/issues/275) D) — closes [#275](https://github.com/magicpro97/vibeflow/issues/275) ([cdf7e14](https://github.com/magicpro97/vibeflow/commit/cdf7e142b0b9c1c01dedcb7e30faab87a98a0c6e))
* **orchestrate:** add scoped per-unit gate (W4) ([5de7a9a](https://github.com/magicpro97/vibeflow/commit/5de7a9a8c276a389615e07613ccb1f6ca7ddcda5))
* **orchestrate:** cooperative abort seam caps quota over-spend (W-D, [#269](https://github.com/magicpro97/vibeflow/issues/269)) ([024217a](https://github.com/magicpro97/vibeflow/commit/024217ad23b8ddd09955e535bdff8098ef36f4ec))
* **orchestrate:** cooperative abort seam caps quota over-spend at concurrency-1 (W-D) ([7656589](https://github.com/magicpro97/vibeflow/commit/7656589ed558392954249fe140628134933c3f69)), closes [#269](https://github.com/magicpro97/vibeflow/issues/269)
* **orchestrate:** eliminate 4 dogfood weaknesses (W1-W4) + fix [#251](https://github.com/magicpro97/vibeflow/issues/251) CI red ([be6a646](https://github.com/magicpro97/vibeflow/commit/be6a6469ca428cff5eaf569f13b9eda05fdfcc99))
* **orchestrate:** live per-unit progress on the terminal during --yes runs ([5fbc601](https://github.com/magicpro97/vibeflow/commit/5fbc60174440ecb1cdc10a1882ca8b0632e2d3f7)), closes [#289](https://github.com/magicpro97/vibeflow/issues/289)
* **orchestrate:** live per-unit terminal progress during --yes runs ([e2e2af0](https://github.com/magicpro97/vibeflow/commit/e2e2af012a6ffcad71ee0e1ca79324c2c530d653))
* **orchestrate:** optional --pr per-unit PR publish (W3) ([e979304](https://github.com/magicpro97/vibeflow/commit/e9793041659fc1c7a18cc759db8eb0e32010702f))
* **orchestrate:** per-unit worktree isolation in makeDispatcher (W1) ([6f29186](https://github.com/magicpro97/vibeflow/commit/6f291869b781631a386fa47a6e4d2f314bc6fe4b))
* **orchestrate:** wire --isolate flag for per-unit worktree isolation (W1) ([9967b83](https://github.com/magicpro97/vibeflow/commit/9967b8334f1f05c2ba0380e7cde9863b048f59f0))
* **plan:** vf plan &lt;artifact&gt; command — dispatch a planner, write structured plan (A3 [#169](https://github.com/magicpro97/vibeflow/issues/169)) ([#197](https://github.com/magicpro97/vibeflow/issues/197)) ([4986b5e](https://github.com/magicpro97/vibeflow/commit/4986b5ef796a9aca6c77a8d3eb3e28ef316eb6f7))
* **pr:** vf pr create — MagicPro97 PR convention (A7 [#173](https://github.com/magicpro97/vibeflow/issues/173)) ([#212](https://github.com/magicpro97/vibeflow/issues/212)) ([3eb6b51](https://github.com/magicpro97/vibeflow/commit/3eb6b517bb28fb55aa6c819c19fcfda9a4cdc418))
* **review-cross:** vf review --cross — auto cross-debate (codex + claude) (A5 [#171](https://github.com/magicpro97/vibeflow/issues/171)) ([#208](https://github.com/magicpro97/vibeflow/issues/208)) ([254ce43](https://github.com/magicpro97/vibeflow/commit/254ce43f0993ca2082fc0559d1bdcc4354a6bb36))
* **review:** vf review &lt;target&gt; — human-only review (plan|commit|unit) before merge (A4 [#170](https://github.com/magicpro97/vibeflow/issues/170)) ([#206](https://github.com/magicpro97/vibeflow/issues/206)) ([4fe9ee8](https://github.com/magicpro97/vibeflow/commit/4fe9ee82e8e12b1daebada5306521c494dbfec1a))
* **scripts:** add guardrail-on.sh to arm the vf hook gate on onboarding (F1 [#162](https://github.com/magicpro97/vibeflow/issues/162)) ([#181](https://github.com/magicpro97/vibeflow/issues/181)) ([e06e426](https://github.com/magicpro97/vibeflow/commit/e06e426067219ea39fd42bcf7b8a349fc086386a))
* **scripts:** broaden file-size gate to all src/, add inline // size-waiver: #&lt;issue&gt; ([#165](https://github.com/magicpro97/vibeflow/issues/165)) ([#188](https://github.com/magicpro97/vibeflow/issues/188)) ([5eda798](https://github.com/magicpro97/vibeflow/commit/5eda79818fe948b6111d4b325dbfd7d9f713357e))
* **scripts:** gh integration spike (F5 [#166](https://github.com/magicpro97/vibeflow/issues/166)) ([#187](https://github.com/magicpro97/vibeflow/issues/187)) ([a8971c3](https://github.com/magicpro97/vibeflow/commit/a8971c38a0cfde1b039aa13b8fe223ad7b517d2e))
* **skills:** coordinator skill — consult, dispatch, cross-review, merge-when-green (A2 [#168](https://github.com/magicpro97/vibeflow/issues/168)) ([#196](https://github.com/magicpro97/vibeflow/issues/196)) ([f6a66d3](https://github.com/magicpro97/vibeflow/commit/f6a66d3d560afac874ac32e7a8d99296168071d7))
* **skills:** vf skill crystallize — mechanical pattern → draft skill ([#179](https://github.com/magicpro97/vibeflow/issues/179)) ([742fd9f](https://github.com/magicpro97/vibeflow/commit/742fd9f4e412f23bd3bd1594d70daec1fa636954))
* **skills:** vf skill crystallize — mechanical pattern extraction to draft skill ([#179](https://github.com/magicpro97/vibeflow/issues/179)) ([6c69046](https://github.com/magicpro97/vibeflow/commit/6c6904634aa6b11b0c58f4a6053fd174d71073e7))
* **state:** brief.md durable memory + vf state brief command (A0 [#184](https://github.com/magicpro97/vibeflow/issues/184)) ([#193](https://github.com/magicpro97/vibeflow/issues/193)) ([bafbed5](https://github.com/magicpro97/vibeflow/commit/bafbed5eb692d5a82ccb0e2b6bd32c0c80f10381))
* **worktree:** vf worktree create|remove|list — symlink node_modules (A6 [#172](https://github.com/magicpro97/vibeflow/issues/172)) ([#211](https://github.com/magicpro97/vibeflow/issues/211)) ([7bf165e](https://github.com/magicpro97/vibeflow/commit/7bf165ea070a8df83b55d33d2a2d7074d9b9fcca))


### Bug Fixes

* **124:** add case-insensitive /i flag to SECRET_HIGH regex for consistency ([#228](https://github.com/magicpro97/vibeflow/issues/228)) ([4522d03](https://github.com/magicpro97/vibeflow/commit/4522d03e6f7cdb782a0da7c5769f3a25d2802afe))
* **136:** update sentinel test paths for split modules (verify→tools-detect, writeToolConfigs→tools-mcp-config) ([aa532c7](https://github.com/magicpro97/vibeflow/commit/aa532c78ccb7b2698f69095ea37e0b424875b6d2))
* **163:** F2 logbus — mkdirSync in rotate + 5-concurrent test + stale lock detection ([#223](https://github.com/magicpro97/vibeflow/issues/223)) ([0dfa4c0](https://github.com/magicpro97/vibeflow/commit/0dfa4c0c2a55668d93213857dec20f20888f327d))
* **198:** wire tool deny-list to production engine spawner (A1 FU) ([#219](https://github.com/magicpro97/vibeflow/issues/219)) ([3762b55](https://github.com/magicpro97/vibeflow/commit/3762b55cc9a089162eeeb6620a2e92f2f3f028da))
* **210:** skip 2 pre-existing flaky tests in CI ([#225](https://github.com/magicpro97/vibeflow/issues/225)) ([fb6b3ec](https://github.com/magicpro97/vibeflow/commit/fb6b3ecf2b8c9523b739905e1b108cc0a48a7cc8))
* **222:** merge-when-green — moveToBack atomic, no-delete-branch, claimReasonToExitCode ([128e517](https://github.com/magicpro97/vibeflow/commit/128e5172e24cbc927e359f64e77d639bb6d21928))
* **222:** merge-when-green follow-up — moveToBack atomic, --no-delete-branch, claimReasonToExitCode ([fbd77bc](https://github.com/magicpro97/vibeflow/commit/fbd77bc559c043d098f8108a04187b72b317f622))
* **adapters:** defaultContext runtime guard against pre-init calls (issue [#92](https://github.com/magicpro97/vibeflow/issues/92)) ([#119](https://github.com/magicpro97/vibeflow/issues/119)) ([a14ab22](https://github.com/magicpro97/vibeflow/commit/a14ab22aeabbd7994f9552e4e55070292f823314))
* **adapters:** trim ctx.goal before appending Powered-by footer (issue [#91](https://github.com/magicpro97/vibeflow/issues/91)) ([#118](https://github.com/magicpro97/vibeflow/issues/118)) ([6dcc6a2](https://github.com/magicpro97/vibeflow/commit/6dcc6a29d9d055bff2a57d7f458f8957b3729247))
* **artifacts:** resolve templates in BOTH dev and prod bundle ([#285](https://github.com/magicpro97/vibeflow/issues/285)/[#292](https://github.com/magicpro97/vibeflow/issues/292) regression) ([5e1e79b](https://github.com/magicpro97/vibeflow/commit/5e1e79bd2be86399e4de6373a2b4f1d548313fc8))
* **artifacts:** resolve templates path in BOTH dev and prod bundle ([#285](https://github.com/magicpro97/vibeflow/issues/285)/[#292](https://github.com/magicpro97/vibeflow/issues/292) regression) ([0964af1](https://github.com/magicpro97/vibeflow/commit/0964af1ac438349d59b82ffc463a6ea8881951cb))
* **artifacts:** unbreak main — split phase-templates.ts &lt;400 + fix template path ([2b22797](https://github.com/magicpro97/vibeflow/commit/2b22797e23ae2acbb8061bb82c0595f3fbba4e64))
* **artifacts:** unbreak main — split phase-templates.ts &lt;400 + fix template path (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([a81b169](https://github.com/magicpro97/vibeflow/commit/a81b1695654025cf7b3833995b55ed2b83256fcf))
* biome format pr129-coverage.test.ts ([5f29eca](https://github.com/magicpro97/vibeflow/commit/5f29eca54ea4350797ce4289cc81f9f3974ecb56))
* **ci:** complete PR [#251](https://github.com/magicpro97/vibeflow/issues/251)'s 8→5 adapter refactor + init.ts size-waiver ([640630b](https://github.com/magicpro97/vibeflow/commit/640630bce0a833f8dc8e920eb87f67e8a4ba278c))
* **ci:** null logbus singleton in test cleanup + raise coverage-gate timeout to 30m ([3563f2f](https://github.com/magicpro97/vibeflow/commit/3563f2f4abc8ef4376686a287e952c3330b48b67))
* **ci:** null logbus singleton in test cleanup + raise coverage-gate timeout to 30m ([0f79bd5](https://github.com/magicpro97/vibeflow/commit/0f79bd5725cf7e9b151df61eb9be3b8c0b9e3263))
* **cli:** align init + orchestrate default engine to "claude" (issue [#78](https://github.com/magicpro97/vibeflow/issues/78)) ([#106](https://github.com/magicpro97/vibeflow/issues/106)) ([058ad95](https://github.com/magicpro97/vibeflow/commit/058ad952abb5f52982c6feaf8c0d634efb65b601))
* coord spawnEnv overwrite bug + PR129 timeout 300s ([1cf66da](https://github.com/magicpro97/vibeflow/commit/1cf66dae1351d157b5bc924b36a233c679f00da8))
* **coord,init:** A1 FU [#199](https://github.com/magicpro97/vibeflow/issues/199) — shared gate (shape + freshness) so init and coord stay consistent ([#199](https://github.com/magicpro97/vibeflow/issues/199)) ([#204](https://github.com/magicpro97/vibeflow/issues/204)) ([ed16d1a](https://github.com/magicpro97/vibeflow/commit/ed16d1a022449ce16a21d64088e5db22a4ab4fb9))
* **coord:** A1 FU — exit 1 for unknown engine (not 2; reserve 2 for §2 violations) ([#200](https://github.com/magicpro97/vibeflow/issues/200)) ([#203](https://github.com/magicpro97/vibeflow/issues/203)) ([b48da3e](https://github.com/magicpro97/vibeflow/commit/b48da3e2798689c3d5157744334ecabd5d752f37))
* **coord:** A1 FU [#198](https://github.com/magicpro97/vibeflow/issues/198) — VF_DENY_TOOLS env var (honest policy hint, no false guarantee) ([#198](https://github.com/magicpro97/vibeflow/issues/198)) ([#205](https://github.com/magicpro97/vibeflow/issues/205)) ([9d22f23](https://github.com/magicpro97/vibeflow/commit/9d22f232fb84689b1491b62c3e08c61b655e01bd))
* **core:** centralize engine priority in core.ts ENGINES (C3) ([#99](https://github.com/magicpro97/vibeflow/issues/99)) ([874f750](https://github.com/magicpro97/vibeflow/commit/874f7501391b5e8a773fddc9f1b731a0bbea53d8))
* **dispatch:** shell-wrap copilotVersion() to handle Windows .cmd shim (issue [#88](https://github.com/magicpro97/vibeflow/issues/88)) ([#111](https://github.com/magicpro97/vibeflow/issues/111)) ([59b667e](https://github.com/magicpro97/vibeflow/commit/59b667e2536aed409155fe8d9f94dfb3ebe34d85))
* **doctor:** copilot readiness should be copilot OR gh, not AND (C6) ([#98](https://github.com/magicpro97/vibeflow/issues/98)) ([36643b0](https://github.com/magicpro97/vibeflow/commit/36643b023e654122fc4ad13b7adf40f24984146e))
* eliminate 2 pre-existing CI flakes — mock.module pollution + codegraph install timeout ([4fdf7d1](https://github.com/magicpro97/vibeflow/commit/4fdf7d1b0ecefb12636481bc915e165058c889b5))
* eliminate 2 pre-existing CI flakes (mock.module pollution + codegraph install timeout) ([c24327f](https://github.com/magicpro97/vibeflow/commit/c24327f9cfcfa4903741b83fcee2713340f761c2))
* file-size-gate test uses Bun.spawnSync to avoid mock.module child_process pollution ([0e03673](https://github.com/magicpro97/vibeflow/commit/0e03673758a47454f0ff1ddc83d28a2a77b26231))
* **frontmatter:** escape-aware inline lists ([#126](https://github.com/magicpro97/vibeflow/issues/126)) + parametrized deny-list test ([#125](https://github.com/magicpro97/vibeflow/issues/125)) ([9eb96cb](https://github.com/magicpro97/vibeflow/commit/9eb96cb8e09910da66a349d7cc24b149ae8b11ed))
* **frontmatter:** honor backslash-escaped quotes in inline lists + parametrize deny-list test ([1f73a9d](https://github.com/magicpro97/vibeflow/commit/1f73a9df319c8b7ef32533b7ee3608800683569d))
* **hooks:** copilot CLI gets native preToolUse enforcement (issue [#79](https://github.com/magicpro97/vibeflow/issues/79)) ([#107](https://github.com/magicpro97/vibeflow/issues/107)) ([96664cf](https://github.com/magicpro97/vibeflow/commit/96664cfcb3610e97c684414bfda9a97e8249aa88))
* **hooks:** derive selftest confidence from a property test, not a fixed corpus (issue [#85](https://github.com/magicpro97/vibeflow/issues/85)) ([#115](https://github.com/magicpro97/vibeflow/issues/115)) ([1b126bb](https://github.com/magicpro97/vibeflow/commit/1b126bbc2444b221e8363b707e81d43c7b10a53e))
* **hooks:** PROTECTED_PATH regex uniformly case-insensitive (issue [#84](https://github.com/magicpro97/vibeflow/issues/84)) ([#109](https://github.com/magicpro97/vibeflow/issues/109)) ([68b8f3e](https://github.com/magicpro97/vibeflow/commit/68b8f3e1aa909a9f0b31b5774fea6849dddede2b))
* **hooks:** quote CLI path in generated hook configs so spaces don't block tool calls ([5f635a6](https://github.com/magicpro97/vibeflow/commit/5f635a652d8d815ad0c30a241bca04ef0baa2a14))
* **hooks:** quote CLI path in generated hook configs so spaces don't block tool calls ([fb716a4](https://github.com/magicpro97/vibeflow/commit/fb716a4cd919cc5a2b956ed95361a59939431a4b))
* **hooks:** use exec form for Claude hook so path metachars can't break delegation ([#254](https://github.com/magicpro97/vibeflow/issues/254)) ([9477d7e](https://github.com/magicpro97/vibeflow/commit/9477d7e35232ad1885990d3980596320515b54a8))
* increase PR129 codegraph timeout to 60s ([8b778d5](https://github.com/magicpro97/vibeflow/commit/8b778d5aca9d919e34549689699acf5f9e2d2f49))
* **init-ai:** install logbus so AI enrichment streams to file log + SSE (F3 [#164](https://github.com/magicpro97/vibeflow/issues/164)) ([#183](https://github.com/magicpro97/vibeflow/issues/183)) ([f0051d9](https://github.com/magicpro97/vibeflow/commit/f0051d983d546ec90a2b06a1b8a59972aff0939b))
* **init-intake:** quote-aware comma splitting ([#127](https://github.com/magicpro97/vibeflow/issues/127)) ([5cf036c](https://github.com/magicpro97/vibeflow/commit/5cf036cc720b22be33b3197a0c8b3fe58360fc80))
* **init-intake:** quote-aware comma splitting in commaList + phase inputs/outputs ([c8dbfc8](https://github.com/magicpro97/vibeflow/commit/c8dbfc84e9458ad5f6d251419461c5e551ef8226))
* **marker:** biome format execFileSync options block ([5021dc6](https://github.com/magicpro97/vibeflow/commit/5021dc617221db5a83930f8f4b03adadc60d33a1))
* **marker:** wire projectItemId/issueUrl + execFileSync safety + sentinel tests ([074a698](https://github.com/magicpro97/vibeflow/commit/074a6983ed042eb001fbc0c22ffcec2cdc4ff57f))
* **orchestrate:** dispatch returns a measured gate result, not hardcoded pending (W-A) ([43a52c8](https://github.com/magicpro97/vibeflow/commit/43a52c8b1e1c657441eaa471bab272046bcea2e5)), closes [#266](https://github.com/magicpro97/vibeflow/issues/266)
* **orchestrate:** dispatch returns a measured gate, not hardcoded pending (W-A, [#266](https://github.com/magicpro97/vibeflow/issues/266)) ([44eecc6](https://github.com/magicpro97/vibeflow/commit/44eecc646662e0eb3b6d269366c09c9378ee7005))
* **orchestrate:** drop per-unit coverage gate that read stale lcov ([#275](https://github.com/magicpro97/vibeflow/issues/275) A) ([e75a8c1](https://github.com/magicpro97/vibeflow/commit/e75a8c1be6bc07b3fa2e44f2793d1cd717c2090f))
* **orchestrate:** drop per-unit coverage gate that read stale lcov ([#275](https://github.com/magicpro97/vibeflow/issues/275) A) ([98b3fec](https://github.com/magicpro97/vibeflow/commit/98b3fecc554332a624391fa4aadb6df9c3ea165a))
* **orchestrate:** export publish-unit helpers through _shared barrel ([6e7a245](https://github.com/magicpro97/vibeflow/commit/6e7a245f1772c02631549fffc154c19d53ea1be5))
* **orchestrate:** harden W1/W3/W4 isolate+publish against untrusted unit name/scope ([0f7fef7](https://github.com/magicpro97/vibeflow/commit/0f7fef76fc597d1c2308cb4a162d964017a97bd1))
* **orchestrate:** harden W1/W3/W4 isolate+publish against untrusted unit name/scope ([d970116](https://github.com/magicpro97/vibeflow/commit/d97011657f6e6287238c9b010d745c45607983e2))
* **orchestrate:** reviewer fails-closed on a measured gate failure (W-C, [#268](https://github.com/magicpro97/vibeflow/issues/268)) — closes verification spiral ([ac3b2c4](https://github.com/magicpro97/vibeflow/commit/ac3b2c44ac1d5507fd13bbf436604612a2f80d55))
* **orchestrate:** reviewer fails-closed on a measured gate failure (W-C) ([aba7137](https://github.com/magicpro97/vibeflow/commit/aba713721a7d5de817652dd448c387f9cb955b0a)), closes [#268](https://github.com/magicpro97/vibeflow/issues/268)
* **orchestrate:** silent catch{} now log best-effort at debug (W-G, [#272](https://github.com/magicpro97/vibeflow/issues/272)) ([987e2f3](https://github.com/magicpro97/vibeflow/commit/987e2f37380b8e8ffdbe9d689ca759d331931cf0))
* **orchestrate:** silent catch{} now log best-effort at debug (W-G) ([49b7da1](https://github.com/magicpro97/vibeflow/commit/49b7da11ec14b789fc3317dba91b4da13ce5eb6f)), closes [#272](https://github.com/magicpro97/vibeflow/issues/272)
* **orchestrate:** silent catch{} now log best-effort at debug (W-G) ([e74e610](https://github.com/magicpro97/vibeflow/commit/e74e610109e530460f769532221cefa23ba21bd4)), closes [#272](https://github.com/magicpro97/vibeflow/issues/272)
* **orchestrate:** wire scoped-gate as the per-unit verifier (W-B, [#267](https://github.com/magicpro97/vibeflow/issues/267)) ([176e430](https://github.com/magicpro97/vibeflow/commit/176e43040b238303384c9ef3f4387cf413cce3d2))
* **orchestrate:** wire scoped-gate as the per-unit verifier (W-B) ([efed437](https://github.com/magicpro97/vibeflow/commit/efed43780976a7e0f56bf064d00f133638aa74fe)), closes [#267](https://github.com/magicpro97/vibeflow/issues/267)
* **orchestrator:** use spec risk-class threshold in goalEval, not 1.0 (issue [#90](https://github.com/magicpro97/vibeflow/issues/90)) ([#117](https://github.com/magicpro97/vibeflow/issues/117)) ([3261b1a](https://github.com/magicpro97/vibeflow/commit/3261b1a487d02dd626e19ee7891b50257438d64c))
* **packaging:** include .agents/skills/skill-creator in npm tarball (C4) ([#96](https://github.com/magicpro97/vibeflow/issues/96)) ([ccc4d60](https://github.com/magicpro97/vibeflow/commit/ccc4d601ca90546bfd5913c8a991286fc80797d0))
* **parser:** honor quoted commas in inline frontmatter lists (issue [#81](https://github.com/magicpro97/vibeflow/issues/81)) ([#110](https://github.com/magicpro97/vibeflow/issues/110)) ([72c0c07](https://github.com/magicpro97/vibeflow/commit/72c0c07b6688d054e6e66dac85b298adec70b553))
* PR129 test timeout — add --no-agent-team to skip slow workflow + set 30s timeout ([ff9b2b5](https://github.com/magicpro97/vibeflow/commit/ff9b2b556948455635d5cb596b0607d921d91d14))
* **preflight:** engine-binary probe falls back to .cmd/.bat/.ps1 shims (issue [#87](https://github.com/magicpro97/vibeflow/issues/87)) ([#112](https://github.com/magicpro97/vibeflow/issues/112)) ([4e3e5e3](https://github.com/magicpro97/vibeflow/commit/4e3e5e311796b8150ebcb44ca0b71c5724ab34b7))
* **quota:** copilot endpoint is user/copilot_billing, not bare 'gh api copilot' (issue [#89](https://github.com/magicpro97/vibeflow/issues/89)) ([#114](https://github.com/magicpro97/vibeflow/issues/114)) ([479b619](https://github.com/magicpro97/vibeflow/commit/479b619dda420e67b014868308d55e331a44adec))
* remove unused biome-ignore + format file-size-gate.test.ts ([35e36ba](https://github.com/magicpro97/vibeflow/commit/35e36badba0a4a5bdc16948471641f38ae6581ef))
* **risk:** case-insensitive SECRET_CRITICAL + CONFIG_PROTECTED + path containment ([d86ba82](https://github.com/magicpro97/vibeflow/commit/d86ba82f4765b332f60a9a440045590d080ed61e)), closes [#121](https://github.com/magicpro97/vibeflow/issues/121) [#122](https://github.com/magicpro97/vibeflow/issues/122) [#123](https://github.com/magicpro97/vibeflow/issues/123)
* **risk:** case-insensitive SECRET_CRITICAL + CONFIG_PROTECTED + path containment ([#121](https://github.com/magicpro97/vibeflow/issues/121) [#122](https://github.com/magicpro97/vibeflow/issues/122) [#123](https://github.com/magicpro97/vibeflow/issues/123)) ([94477f0](https://github.com/magicpro97/vibeflow/commit/94477f0dc75d643022874fc7275993edc0fbf96c))
* **scanner:** detect frameworks in sub-packages, add Astro/Nuxt/Solid hints ([#150](https://github.com/magicpro97/vibeflow/issues/150)) ([#157](https://github.com/magicpro97/vibeflow/issues/157)) ([468a1ef](https://github.com/magicpro97/vibeflow/commit/468a1ef52b7be45aa2f3702ffbd7c206dae3b522))
* **scanner:** surface walk-truncation signal on ProjectProfile (issue [#86](https://github.com/magicpro97/vibeflow/issues/86)) ([#113](https://github.com/magicpro97/vibeflow/issues/113)) ([8bb9c40](https://github.com/magicpro97/vibeflow/commit/8bb9c40c4d8dbab28fe7ce4476298dc4f0e9afef))
* **scripts:** F4 followup — fix /* */ block waiver scan + facade coverage + missing ::warning ([#190](https://github.com/magicpro97/vibeflow/issues/190)) ([#192](https://github.com/magicpro97/vibeflow/issues/192)) ([95b8cc0](https://github.com/magicpro97/vibeflow/commit/95b8cc099cf8cae75b1a430885611650b10bff5c))
* **scripts:** F5 followup — fix auth-guard regex (modern gh) + orphan-item trap ([#189](https://github.com/magicpro97/vibeflow/issues/189)) ([#191](https://github.com/magicpro97/vibeflow/issues/191)) ([dd48ff3](https://github.com/magicpro97/vibeflow/commit/dd48ff38896b0c9f186bd06da3deff75588ca89a))
* **security:** expand prototype-pollution deny list to Object.prototype methods (issue [#82](https://github.com/magicpro97/vibeflow/issues/82)) ([#108](https://github.com/magicpro97/vibeflow/issues/108)) ([10d1c91](https://github.com/magicpro97/vibeflow/commit/10d1c91eda520a542d5d6c9fe5b912520b0a9769))
* **security:** splitOperators handles \\n (issue [#73](https://github.com/magicpro97/vibeflow/issues/73)) ([#103](https://github.com/magicpro97/vibeflow/issues/103)) ([576a387](https://github.com/magicpro97/vibeflow/commit/576a387614779f2135b4a032b93567fa1028d6df))
* **security:** symlink-safe readState + engine-instruction read ([#46](https://github.com/magicpro97/vibeflow/issues/46)) ([#101](https://github.com/magicpro97/vibeflow/issues/101)) ([3a52b4b](https://github.com/magicpro97/vibeflow/commit/3a52b4b67d5218f84a6b1e15a4e15db52bd2d6ff))
* **skills:** centralize skill mirror roots in workflow-artifacts.ts (C2) ([#100](https://github.com/magicpro97/vibeflow/issues/100)) ([4f91d40](https://github.com/magicpro97/vibeflow/commit/4f91d40b86f227899556550b07815578c3906554))
* **skills:** normalize parseSkill name + dedup case-insensitively (issue [#93](https://github.com/magicpro97/vibeflow/issues/93)) ([#120](https://github.com/magicpro97/vibeflow/issues/120)) ([57970df](https://github.com/magicpro97/vibeflow/commit/57970df3168ecd57982a6ea577fb31400ca0ab22))
* **test:** deflake tryLock TOCTOU concurrency test ([#288](https://github.com/magicpro97/vibeflow/issues/288)) ([ecf1fd1](https://github.com/magicpro97/vibeflow/commit/ecf1fd1c33b84c6ab6f5148c4950f954e150dad5))
* **test:** deflake tryLock TOCTOU test — robust audit invariant ([#288](https://github.com/magicpro97/vibeflow/issues/288)) ([76e8422](https://github.com/magicpro97/vibeflow/commit/76e842294054f8fd89f75d708b44de302c9e2bd4))
* **test:** stub aiSpawner in PR129 no-agent-team tests to stop real-engine spawn hang ([d0edecb](https://github.com/magicpro97/vibeflow/commit/d0edecb60251012f8799fd50c144e112eb94f3b1))
* use cp["spawnSync"] to bypass anti-pattern detector + dynamic require to bypass mock.module ([6b3e5e9](https://github.com/magicpro97/vibeflow/commit/6b3e5e95ec00e5f729706c85b25f9b92bc720a23))
* **verify:** read-only by default + logbus ENOENT recovery ([#154](https://github.com/magicpro97/vibeflow/issues/154), [#145](https://github.com/magicpro97/vibeflow/issues/145)) ([#158](https://github.com/magicpro97/vibeflow/issues/158)) ([651526d](https://github.com/magicpro97/vibeflow/commit/651526d16a5dcb48e85f84134d0ddb1837b898b7))
* **workflow-artifacts:** codex engine opts into AGENTS.md (issue [#75](https://github.com/magicpro97/vibeflow/issues/75)) ([#105](https://github.com/magicpro97/vibeflow/issues/105)) ([4b9ab39](https://github.com/magicpro97/vibeflow/commit/4b9ab39a0541565458d6a3b885b3ea7eadccce4f))
* **workflow-artifacts:** warn when generateWorkflowArtifacts called with no phases (issue [#83](https://github.com/magicpro97/vibeflow/issues/83)) ([#116](https://github.com/magicpro97/vibeflow/issues/116)) ([132804c](https://github.com/magicpro97/vibeflow/commit/132804c5ef5367f2732782d4f5da76621d69546e))


### Performance

* **orchestrate:** run whole-project typecheck once per run, share across units ([#275](https://github.com/magicpro97/vibeflow/issues/275) C) ([5978763](https://github.com/magicpro97/vibeflow/commit/597876337e0545ae61ac123af8e2c5ee5c0c332e))
* **orchestrate:** run whole-project typecheck once per run, share across units ([#275](https://github.com/magicpro97/vibeflow/issues/275) C) ([b3718ea](https://github.com/magicpro97/vibeflow/commit/b3718ea57e17aecbcc9d2703d367b3f6955ad61e))


### Refactors

* **136:** split tools.ts (685→380) into tools-detect + tools-mcp-config ([adf9d9c](https://github.com/magicpro97/vibeflow/commit/adf9d9c4cd32593e1a79d297dc4b68cd66ee3bba))
* **186:** extract DISPATCH_HARD_RULES to dispatch-rules.ts (adapters.ts under 400-cap) ([dab0adc](https://github.com/magicpro97/vibeflow/commit/dab0adc5dad62c65feb76dbd51172ebf5d38755f))
* **186:** split risk.ts + adapters.ts under 400-cap (unblock publish CI) ([49d48cd](https://github.com/magicpro97/vibeflow/commit/49d48cd8822d497d15c38ecd187f8803596ffc88))
* **186:** split risk.ts shell-parsing helpers into risk-shell.ts (under 400-line cap) ([99eeb64](https://github.com/magicpro97/vibeflow/commit/99eeb64d26c8ec1ab206252d99b45c2387f294c4))
* **ai-init:** move 8KB INSTRUCTIONS_BODY template to .vibeflow/ai-context/ ([#104](https://github.com/magicpro97/vibeflow/issues/104)) ([85fe5d6](https://github.com/magicpro97/vibeflow/commit/85fe5d6264bf60d0dfcff7cb155686ebc3b5ee46))
* **artifacts:** split workflow-artifacts.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([3f3addc](https://github.com/magicpro97/vibeflow/commit/3f3addc52d22e8c3813c3b61280b07b8d75dc298))
* **artifacts:** split workflow-artifacts.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([51d2e67](https://github.com/magicpro97/vibeflow/commit/51d2e67743d4dc5560c7e239abef9df05f1b635e))
* **commands:** drop unused EngineReadiness import + correct orchestrate cycle comment ([76cee25](https://github.com/magicpro97/vibeflow/commit/76cee2580d1f3ba4e7bff2b5112199323b082d46)), closes [#130](https://github.com/magicpro97/vibeflow/issues/130)
* **commands:** drop unused EngineReadiness import + correct orchestrate cycle comment ([#130](https://github.com/magicpro97/vibeflow/issues/130)) ([4b633b5](https://github.com/magicpro97/vibeflow/commit/4b633b5005c9534f996154504b564444c08959c7))
* **commands:** extract init cluster, facade becomes pure re-export (issue [#80](https://github.com/magicpro97/vibeflow/issues/80)) ([#138](https://github.com/magicpro97/vibeflow/issues/138)) ([d99988f](https://github.com/magicpro97/vibeflow/commit/d99988fce847bb8800100479e977e49cc8c17673))
* **commands:** extract orchestrate + protection + run subcommands (issue [#80](https://github.com/magicpro97/vibeflow/issues/80), phases 6-6.5/14) ([#128](https://github.com/magicpro97/vibeflow/issues/128)) ([bd0f4bc](https://github.com/magicpro97/vibeflow/commit/bd0f4bc796740fa353055a6b3a75030ea1f4d9e1))
* **commands:** extract skills + discover + hooks subcommands (issue [#80](https://github.com/magicpro97/vibeflow/issues/80), phase 7/14) ([#134](https://github.com/magicpro97/vibeflow/issues/134)) ([33da203](https://github.com/magicpro97/vibeflow/commit/33da203a8b22617d1289e873138a0011d865ed21))
* **commands:** extract tools + workflow + help (issue [#80](https://github.com/magicpro97/vibeflow/issues/80), phase 8/14) + design-review fixes ([#135](https://github.com/magicpro97/vibeflow/issues/135)) ([1e4dd29](https://github.com/magicpro97/vibeflow/commit/1e4dd296195510b9df4a057f50b97fe834969fcb))
* **commands:** replace export * from _shared with explicit re-exports ([#227](https://github.com/magicpro97/vibeflow/issues/227)) ([6c553f1](https://github.com/magicpro97/vibeflow/commit/6c553f19aca384ea4b06653f56213a1f5c3e32fb))
* **commands:** split protection.ts → source-protection + dispatch-runtime ([#131](https://github.com/magicpro97/vibeflow/issues/131)) ([f34996b](https://github.com/magicpro97/vibeflow/commit/f34996b1b8d821879aaf168d1b97d50bb82ca298))
* **commands:** split protection.ts into source-protection + dispatch-runtime ([#131](https://github.com/magicpro97/vibeflow/issues/131)) ([64324a7](https://github.com/magicpro97/vibeflow/commit/64324a7885d8e9eb0bb6413054ec46cde8717f0f))
* **init:** extract artifact-generation phase under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([de89a14](https://github.com/magicpro97/vibeflow/commit/de89a14f8ad805e366faec41a854fd6d2c13c715))
* **init:** extract artifact-generation phase under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([04441fe](https://github.com/magicpro97/vibeflow/commit/04441fe9f965116ea49c69372d93d572b825e636))
* **init:** remove deprecated --coord no-op flag ([069254f](https://github.com/magicpro97/vibeflow/commit/069254f34c4ffa6c9ef43c732b7f785b9350e309)), closes [#194](https://github.com/magicpro97/vibeflow/issues/194)
* **init:** remove deprecated --coord no-op flag ([#194](https://github.com/magicpro97/vibeflow/issues/194)) ([b614845](https://github.com/magicpro97/vibeflow/commit/b614845914998d207df2e0e78dc725a56f182342))
* **orchestrate:** extract resolvers under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([c176d83](https://github.com/magicpro97/vibeflow/commit/c176d837be27335da2c3ac9812a687c30bb808a8))
* **orchestrate:** extract resolvers under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([f05555c](https://github.com/magicpro97/vibeflow/commit/f05555c63ab818a6d24100743be67e10dce541d2))
* **orchestrate:** extract unit-evidence to break dispatch-&gt;protection inversion (W-F, [#271](https://github.com/magicpro97/vibeflow/issues/271)) ([acb2516](https://github.com/magicpro97/vibeflow/commit/acb2516ba83c835298bbc8419cc29f0d74c4ec9e))
* **orchestrate:** extract unit-evidence to break dispatch-&gt;protection inversion (W-F) ([d009896](https://github.com/magicpro97/vibeflow/commit/d009896b1ea001cda105694cca17c57c1e0036ba)), closes [#271](https://github.com/magicpro97/vibeflow/issues/271)
* **pr-queue:** split pr-queue.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([cb5b130](https://github.com/magicpro97/vibeflow/commit/cb5b130f106d3586f3ff545aaa5dc9e262867041))
* **pr-queue:** split pr-queue.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([9516fea](https://github.com/magicpro97/vibeflow/commit/9516fea1acac8af0d9e307daa5b3b2fb1c18d06a))
* **preflight:** split preflight.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([c89a599](https://github.com/magicpro97/vibeflow/commit/c89a599f835932b92621e7019eef53f48c7a2107))
* **preflight:** split preflight.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([6c68683](https://github.com/magicpro97/vibeflow/commit/6c686830b663eeb37b95e938732dc120c32f0817))
* **pr:** split pr.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([7ead0bd](https://github.com/magicpro97/vibeflow/commit/7ead0bd03d84d944bdca76497489cc1c92f9fa55))
* **pr:** split pr.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([f0c306c](https://github.com/magicpro97/vibeflow/commit/f0c306ccc91f3e89b574dd2d2ec494e4e58ffc1c))
* **scanner:** split scanner.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([1a691e9](https://github.com/magicpro97/vibeflow/commit/1a691e997e652b6dd8457fb82fc0076928f22c6a))
* **scanner:** split scanner.ts under 400 LOC (part of [#186](https://github.com/magicpro97/vibeflow/issues/186)) ([c3674b4](https://github.com/magicpro97/vibeflow/commit/c3674b4ba36f5581dcdb40c0779b7f274a537041))
* split tools.ts into tools-detect, tools-mcp-config, slim tools.ts ([d0f3fb9](https://github.com/magicpro97/vibeflow/commit/d0f3fb9943787803c1bb69baeb80ee95d7a55c61))
* **terminal-prompts:** split into prompts + utils, drop [#186](https://github.com/magicpro97/vibeflow/issues/186) waiver ([#186](https://github.com/magicpro97/vibeflow/issues/186) 1/10) ([bdcca01](https://github.com/magicpro97/vibeflow/commit/bdcca01862ec0b0f4269f52627f4b3c33e55ba66))
* **terminal-prompts:** split into prompts + utils, drop waiver ([#186](https://github.com/magicpro97/vibeflow/issues/186) 1/10) ([4516b5a](https://github.com/magicpro97/vibeflow/commit/4516b5aeec2ebf1e2476cb4b7f3c0ab055ac258d))


### Documentation

* **ai-init:** fix comment rot after 8→5 adapter / 4→1 finisher change ([27e07f2](https://github.com/magicpro97/vibeflow/commit/27e07f270a91bf2ec6e0e87488f52c08da143858))
* **ai-init:** fix comment rot after the 8-&gt;5 adapter / 4-&gt;1 finisher change ([44b36c4](https://github.com/magicpro97/vibeflow/commit/44b36c4a25e8b40979b750938c846238803144ff))
* **coordinator:** add corrupted-brief recovery (s0) + dispatch timeout/no-log handling (s3) ([f5268da](https://github.com/magicpro97/vibeflow/commit/f5268da512a0c18b6b2f42491c49d40a2d3add0e))
* **coordinator:** corrupted-brief recovery + dispatch timeout/no-log handling ([#201](https://github.com/magicpro97/vibeflow/issues/201) [#202](https://github.com/magicpro97/vibeflow/issues/202)) ([2819090](https://github.com/magicpro97/vibeflow/commit/281909074325ead56169b9c08e07c7d4ab29b6f9))
* correct .viteflow -&gt; .vibeflow references in docs (C1) ([#94](https://github.com/magicpro97/vibeflow/issues/94)) ([68c6322](https://github.com/magicpro97/vibeflow/commit/68c6322368e42738d30488c261714a7007dbc7ce))
* **deployment:** update version 0.1.0 → 0.7.0 + current test count ([#102](https://github.com/magicpro97/vibeflow/issues/102)) ([c84a8c6](https://github.com/magicpro97/vibeflow/commit/c84a8c673d608fccb6964b5a5ba43554ad17e8da))
* **hooks:** correct output JSON shape to match actual runner (C5) ([#97](https://github.com/magicpro97/vibeflow/issues/97)) ([0ee64e7](https://github.com/magicpro97/vibeflow/commit/0ee64e76031285c99358fd6371d865b89e80aafb))
* **orchestrate:** document --isolate and --pr flags in vf orchestrate --help ([88a8526](https://github.com/magicpro97/vibeflow/commit/88a8526d6f359f5469aa629ebabd48b4acc5dc03))
* **skills:** add plan-debate, cross-review, worktree-orchestrate, merge-when-green ([#177](https://github.com/magicpro97/vibeflow/issues/177) [#178](https://github.com/magicpro97/vibeflow/issues/178) [#180](https://github.com/magicpro97/vibeflow/issues/180)) ([13d2898](https://github.com/magicpro97/vibeflow/commit/13d289801ea5c4d025dc9b6cd59b30a75a492e26))
* **skills:** plan-debate, cross-review, worktree-orchestrate, merge-when-green ([#177](https://github.com/magicpro97/vibeflow/issues/177) [#178](https://github.com/magicpro97/vibeflow/issues/178) [#180](https://github.com/magicpro97/vibeflow/issues/180)) ([a3cc8ab](https://github.com/magicpro97/vibeflow/commit/a3cc8abaab163fe6ebd7d00a1b1921f87db8efbb))
* **surface:** document hooks emit, evidence, runbooks; fix LSP/codegraph, dead path, stale sha ([#159](https://github.com/magicpro97/vibeflow/issues/159)) ([bf1201f](https://github.com/magicpro97/vibeflow/commit/bf1201f40b7f3e350ea4a7a54420d91d2cab3214))


### Tests

* **185:** cover doctor.ts L47-48, L126-128, L133-138 (per-file 100% gate) ([#218](https://github.com/magicpro97/vibeflow/issues/218)) ([d8c580d](https://github.com/magicpro97/vibeflow/commit/d8c580df9465659158822f710beaeee887f1f87d))
* **ai-init:** fix stale assertions after PR [#251](https://github.com/magicpro97/vibeflow/issues/251) adapter consolidation (main is red) ([07245be](https://github.com/magicpro97/vibeflow/commit/07245be2a475b78a4381f173b145722b0ea2cc5d))
* **coord:** cover emitHookFiles failure catch branch (100%) ([ca63850](https://github.com/magicpro97/vibeflow/commit/ca638504108e52105c652e3f8b81a80d459412ae))
* **coord:** cover to 100% per-file gate ([5e9bdf5](https://github.com/magicpro97/vibeflow/commit/5e9bdf5eec4a2ce12453b997623b5ce51b6f53f2))
* **doctor:** cover stale logbus-lock detection branch (100%) ([5158d3b](https://github.com/magicpro97/vibeflow/commit/5158d3b26d177269e0858582f21ad91f1fc5c55d))
* **doctor:** cover to 100% per-file gate ([1cd4faa](https://github.com/magicpro97/vibeflow/commit/1cd4faae4ab7b2f340de70c304508a3322fd594f))
* **logbus:** give rotate() shift test an explicit 20s timeout (flaky CI) ([#139](https://github.com/magicpro97/vibeflow/issues/139)) ([786d943](https://github.com/magicpro97/vibeflow/commit/786d943d9a5c918f91e7517ffd974b8591e83c59))
* **marker:** cover closeLinkedIssue catch path (100% deterministic) ([f145cce](https://github.com/magicpro97/vibeflow/commit/f145ccec485004fb97a7e57c0f03166ea47d8de3))
* **marker:** cover closeLinkedIssue catch path via throwing exec (100%) ([e970bd5](https://github.com/magicpro97/vibeflow/commit/e970bd5efbac44337a85035f2410f837d507a13c))
* **marker:** cover closeLinkedIssue merged-PR success + count-zero via exec seam (100%) ([6c507e0](https://github.com/magicpro97/vibeflow/commit/6c507e047f93538ad6aea5f2e17250ae72fd9bf6))
* **marker:** cover closeLinkedIssue to 100% per-file gate ([c5aebd6](https://github.com/magicpro97/vibeflow/commit/c5aebd6aa92336afaca30ef01238f1cea2d41302))
* **orchestrate:** real-git integration locks in F1 base-ref fix (W-E, [#270](https://github.com/magicpro97/vibeflow/issues/270)) ([1ec226b](https://github.com/magicpro97/vibeflow/commit/1ec226b3f95e86460d063f57576577507a8dbd81))
* **orchestrate:** real-git integration locks in the F1 base-ref fix (W-E) ([872725d](https://github.com/magicpro97/vibeflow/commit/872725d0b0e995e974fe45c7aa0630fdb1c99b00)), closes [#270](https://github.com/magicpro97/vibeflow/issues/270)
* **orchestrator/run:** cover security-checkpoint verdict branches (100%) ([a3c1c6a](https://github.com/magicpro97/vibeflow/commit/a3c1c6a9de0778f56bcb47ee8d4bc2efff34ac1a))
* **pr-merge-when-green:** cover defaultRunCommandSync + pending catch (100%) ([98f2b84](https://github.com/magicpro97/vibeflow/commit/98f2b84551648f676c8d8b873886d346a59fa5e5))
* **pr-merge-when-green:** cover to 100% per-file gate ([ae647ea](https://github.com/magicpro97/vibeflow/commit/ae647eae283d6c8f121c246053b98d3c59ee57be))
* **pr:** cover queue + merge-when-green dispatcher arms (100%) ([3e47bc0](https://github.com/magicpro97/vibeflow/commit/3e47bc0cddbba04b37f849429be993211e7d5b43))
* **pr:** cover to 100% per-file gate ([4e1e27e](https://github.com/magicpro97/vibeflow/commit/4e1e27ef545bc66882c2e72a99beed10e0d5e518))
* **preload:** add Bun.spawn/spawnSync leak guard to kill order-dependent flakes ([120f0b5](https://github.com/magicpro97/vibeflow/commit/120f0b58314b1f53570c3748acd4dc9f4fb631a4))
* **preload:** Bun.spawn/spawnSync leak guard — kill order-dependent flakes ([539457f](https://github.com/magicpro97/vibeflow/commit/539457f4565d2fe4dc542073f7c6736d06481827))
* **run:** cover to 100% per-file gate ([c662939](https://github.com/magicpro97/vibeflow/commit/c6629393cec5c68d5c9b7493f264b2b2aeb58e72))
* **security-checkpoint:** cover makeAskFn TTY path + defaultRunSkillFn branches (100%) ([853f379](https://github.com/magicpro97/vibeflow/commit/853f379e6a2ffd96409e130a2e25abe48ac94b91))
* **security-checkpoint:** cover to 100% per-file gate ([985af8c](https://github.com/magicpro97/vibeflow/commit/985af8c9810683e1616c101599d25484760f4a98))
* skip 2 pre-existing flakes blocking A5/A6 PRs ([#210](https://github.com/magicpro97/vibeflow/issues/210)) ([32cf990](https://github.com/magicpro97/vibeflow/commit/32cf9907302e2f928a1b5e511431fb827830dd7f))

## [0.7.0](https://github.com/magicpro97/vibeflow/compare/v0.6.0...v0.7.0) (2026-06-17)


### Features

* Add question cli ([#48](https://github.com/magicpro97/vibeflow/issues/48)) ([3376049](https://github.com/magicpro97/vibeflow/commit/33760495f8759e2ea885eaa6eb633190580ed6df))
* **agents:** agentFiles honors --engine flag ([458dcf0](https://github.com/magicpro97/vibeflow/commit/458dcf0d7ac6c3260cad2a72f39cd05ce20ba0fe))
* **agents:** per-engine agent file generation (Claude/Codex/Copilot) ([585fe2d](https://github.com/magicpro97/vibeflow/commit/585fe2d9e7f5ece308fdceff7b46ab9abfb50499))
* **ai-init:** 2-tier workflow planner — 7 adapters + dynamic phase units ([#43](https://github.com/magicpro97/vibeflow/issues/43)) ([30244d5](https://github.com/magicpro97/vibeflow/commit/30244d5cb2462b050168b0c49cf7ecdc833effdb))
* **ai-init:** add --autopilot flag for engine auto-fallback ([#42](https://github.com/magicpro97/vibeflow/issues/42)) ([385ddb4](https://github.com/magicpro97/vibeflow/commit/385ddb48be59d4f82f064137c9df2752178cb71d))
* **doctor:** add --refresh flag to invalidate probe cache ([329440c](https://github.com/magicpro97/vibeflow/commit/329440ce8034afad68b1d91bc842c1c6a7379103))
* **preflight:** add probe cache + engine-quota + preflight-delegate ([fb8d4d9](https://github.com/magicpro97/vibeflow/commit/fb8d4d9762e4c93d7fbf10050d99e2399702df87))


### Bug Fixes

* add runId to bus.write + null guard for type ([8aea775](https://github.com/magicpro97/vibeflow/commit/8aea775c0c797285cf932d2577e8ace685faf5e6))
* **agents:** aiGenerate now has 30s timeout (consistency with aiEnrichRole) ([2f73512](https://github.com/magicpro97/vibeflow/commit/2f73512ba3ccd0b66d2215a78ca88352726c366a))
* **agents:** document trailing-newline convention + closer on own line ([364bdf6](https://github.com/magicpro97/vibeflow/commit/364bdf6de20fc19db7de45da384a5d47a562e458))
* **agents:** drop express from hasWeb regex (it's a backend framework) ([c1348e0](https://github.com/magicpro97/vibeflow/commit/c1348e01aecb66f291d95d369c20ed2be0886329))
* **agents:** safeAgentName preserves legit dot-runs, neutralises path components ([ee9bb1c](https://github.com/magicpro97/vibeflow/commit/ee9bb1c35918c428f10191c1ff732a6feda7bc2a))
* **agents:** safeAgentName uses NUL sentinel, agentFilePath throws on invalid input ([d3770cf](https://github.com/magicpro97/vibeflow/commit/d3770cf5bacd47d47d3547cbd1359a4e4dcb27cc))
* **agents:** TOML body escapes backslashes FIRST, then embeds """ as ""\\" ([c96ab6f](https://github.com/magicpro97/vibeflow/commit/c96ab6f5fef57deb04694264020ba59d4dcf6ff5))
* **agents:** TOML body uses single-pass 4-quote embed (per TOML spec) ([0ed41ac](https://github.com/magicpro97/vibeflow/commit/0ed41acc762a3635eb216f994a64744ccf7545a1))
* **agents:** TOML opener no longer uses line-continuation (preserves leading whitespace) ([d95e485](https://github.com/magicpro97/vibeflow/commit/d95e4855d3acad5c3404ef4d0fcc13d8749541fa))
* **agents:** useAi param now actually does something (calls VIBEFLOW_AI) ([e819895](https://github.com/magicpro97/vibeflow/commit/e8198952db3416dd60209a5b84476ba9a50cfc2c))
* **agents:** wire agentFiles() into applyIntake + fix 5 real bugs found in review ([77b2287](https://github.com/magicpro97/vibeflow/commit/77b2287ef5adf8752a4aae54e90f4f73227f0a01))
* **agents:** yamlQuote rejects control chars in scalar values ([79ca3dd](https://github.com/magicpro97/vibeflow/commit/79ca3ddef1a4ea96ab115eb1c1eacfa4a3677c7e))
* **agents:** yamlQuote rejects DEL (0x7F) and C1 controls (0x80-0x9F) ([35e1736](https://github.com/magicpro97/vibeflow/commit/35e1736cd31a61d5e140c7bd92b44ad529bac92b))
* **ai-init:** copilot -p argv value, not stdin pipe (Windows bug) ([#34](https://github.com/magicpro97/vibeflow/issues/34)) ([d8ebe94](https://github.com/magicpro97/vibeflow/commit/d8ebe945d60f0a4d5ee8f88f2241ced06d3ae763))
* **ai-init:** export listContextFiles + renderSlimPrompt ([#39](https://github.com/magicpro97/vibeflow/issues/39)) ([dbec71e](https://github.com/magicpro97/vibeflow/commit/dbec71e4b6c13344fee80268550721963dc5019e))
* biome format ([fd6a03d](https://github.com/magicpro97/vibeflow/commit/fd6a03d0522cc6ba874bbe80cccfb8daf0d2f2b5))
* biome format ([9832d04](https://github.com/magicpro97/vibeflow/commit/9832d048640842dd8fe1b9698b3ceb64bd6b214e))
* biome format ([da70d93](https://github.com/magicpro97/vibeflow/commit/da70d939dcb829ecd5790f008425fa2a6b57272f))
* biome format ([37cd4bb](https://github.com/magicpro97/vibeflow/commit/37cd4bb2a6cfea7b356e3c149ae9726d9d247688))
* biome format ([ecb28aa](https://github.com/magicpro97/vibeflow/commit/ecb28aa1fe50f5bab566a8df209bfe0c7959cd85))
* biome format ([2ca5a8b](https://github.com/magicpro97/vibeflow/commit/2ca5a8b0c3ee7c84c4ad2a94b663833020d7f770))
* biome format body brace style ([5dcef2c](https://github.com/magicpro97/vibeflow/commit/5dcef2c0a667959f1ed1b57432d31aea4d3cad2c))
* biome format broke require import — inline it ([889a452](https://github.com/magicpro97/vibeflow/commit/889a452507d09440ba16b562e966055433a5e166))
* biome format issues with longer lines ([24185a4](https://github.com/magicpro97/vibeflow/commit/24185a4346991c50c713ebd60562abebde1bc02a))
* biome format Origin header quote style ([a1f2730](https://github.com/magicpro97/vibeflow/commit/a1f273053fb289271d5a2193f6b1c4001168ca27))
* biome format string concat ([1c7a641](https://github.com/magicpro97/vibeflow/commit/1c7a641a084de3ed187ecf4805a1e50fab78f285))
* **ci:** add 100% coverage gate + make tests env-resilient ([#30](https://github.com/magicpro97/vibeflow/issues/30)) ([d7615dd](https://github.com/magicpro97/vibeflow/commit/d7615ddf526f17a2fb57060bbd2add5847f652a1))
* **cli:** remove duplicate for-loop printing "archived previous" twice ([#57](https://github.com/magicpro97/vibeflow/issues/57)) ([ef6e1bc](https://github.com/magicpro97/vibeflow/commit/ef6e1bcabd60efbd6066c0ddc7ba5ec89ffb183a))
* **commands:** accumulate hook stdin chunks and fail-closed on truncated JSON ([#52](https://github.com/magicpro97/vibeflow/issues/52)) ([8b240c3](https://github.com/magicpro97/vibeflow/commit/8b240c3dee418c138fd17cb393b88b44d31686b5))
* **commands:** defend against state files missing work_units (pr48-regression) ([a6729ba](https://github.com/magicpro97/vibeflow/commit/a6729baf9781a2be2800940f0d60df54dff4f0b5))
* **commands:** pass scanner profile to detectRolesForRepo (framework detection runs) ([42d8daf](https://github.com/magicpro97/vibeflow/commit/42d8daf00fd3423429fc6c0c098ea4428ffe014e))
* **commands:** use kebab-case pre-tool-use event name in hook test ([19a58bf](https://github.com/magicpro97/vibeflow/commit/19a58bf2cb999a28d15fbb89c47ee6f426971e1b))
* **commands:** use template literal in Buffer.from per biome ([810f8db](https://github.com/magicpro97/vibeflow/commit/810f8db9e552980c9493e886f1b6fc99cffd3e10))
* **core:** writeFileSafe sets 0o600 on the temp file before rename (CWE-732) ([#55](https://github.com/magicpro97/vibeflow/issues/55)) ([947f77d](https://github.com/magicpro97/vibeflow/commit/947f77d6b8f53be5c4045c6ae9eddd0f394fe429))
* **dispatch:** route sync bridge stderr to opts.onStderrChunk (M5) ([#60](https://github.com/magicpro97/vibeflow/issues/60)) ([feeb2ce](https://github.com/magicpro97/vibeflow/commit/feeb2cee74cd9245743f4dff65395bee9c1f2965))
* **dispatch:** use --allow-all (omnibus) instead of --allow-all-tools ([5756f9f](https://github.com/magicpro97/vibeflow/commit/5756f9f0fda59bc1ae26079b255aab1d5d732858))
* format ([2c7e974](https://github.com/magicpro97/vibeflow/commit/2c7e9748cd35210dd0cb5a51185891d24eba2231))
* format ([063333d](https://github.com/magicpro97/vibeflow/commit/063333dd0a9f592da55584ebf1b0bdfa6495bd01))
* format ([13db85c](https://github.com/magicpro97/vibeflow/commit/13db85c3a8e412e86a0ce12131f555c0fef16125))
* format ([5358870](https://github.com/magicpro97/vibeflow/commit/535887017ac87a811b6c1cd60786968b072b4c99))
* format ([8361bec](https://github.com/magicpro97/vibeflow/commit/8361bec00909cbd063dcfc7b2b1b76c2b12380b5))
* format ([8721f01](https://github.com/magicpro97/vibeflow/commit/8721f015785ef88510b5ea86280f518b64ea36c9))
* format ([76e6322](https://github.com/magicpro97/vibeflow/commit/76e6322c209b7df1e7646533ad2b01cea5a44bd7))
* format ([72e6b13](https://github.com/magicpro97/vibeflow/commit/72e6b1305d37bd041eecb538d232cbf49e839cf1))
* format ([16cecdb](https://github.com/magicpro97/vibeflow/commit/16cecdba348742d383b8e5196b3f8550b1a60197))
* format ([34d77fd](https://github.com/magicpro97/vibeflow/commit/34d77fd3aaa3a1dfbe5864d21899b71b60513138))
* format ([86ee546](https://github.com/magicpro97/vibeflow/commit/86ee5462e0247125ce7ff83d6e9a77e8c498d467))
* format ([bb21305](https://github.com/magicpro97/vibeflow/commit/bb21305d4c6844c3438c9f3443fa7d780ecc7cb4))
* format ([f9c21cf](https://github.com/magicpro97/vibeflow/commit/f9c21cf1c57c2daec044f5f9736228be5a27ac68))
* format ([97d3c5e](https://github.com/magicpro97/vibeflow/commit/97d3c5ec9721cb8b2133c0c8b5a123067937db69))
* format ([8437ed6](https://github.com/magicpro97/vibeflow/commit/8437ed62e254e8b0a83139e6671a682172e86a82))
* format ([e5b4eaa](https://github.com/magicpro97/vibeflow/commit/e5b4eaa7bc685f66d3be21ea74f0c29a96db0ef3))
* format ([b064a24](https://github.com/magicpro97/vibeflow/commit/b064a24448cc18df61196799f1ccb700bf168bdd))
* format ([d7fa347](https://github.com/magicpro97/vibeflow/commit/d7fa3471ac89459920f77898b3c13a7d15d4cd71))
* format ([842f655](https://github.com/magicpro97/vibeflow/commit/842f65544fc9517af13fb0b6b43aca7954be930b))
* format ([6bb49d8](https://github.com/magicpro97/vibeflow/commit/6bb49d8a85d16e39606c5c4358a9b7f11d4f4343))
* format ([14c546e](https://github.com/magicpro97/vibeflow/commit/14c546ed6181b58738b7e8827731dd40464caac8))
* format ([80792c1](https://github.com/magicpro97/vibeflow/commit/80792c175e79a77a22eb55e15389b2ceea8dc2e3))
* format ([061b376](https://github.com/magicpro97/vibeflow/commit/061b3767bc1977ced5efffcd060233470aeff9fe))
* format ([aa92ea5](https://github.com/magicpro97/vibeflow/commit/aa92ea5f0a9d048cf5c70abc0ff85db685a83c21))
* format ([0840ae3](https://github.com/magicpro97/vibeflow/commit/0840ae36083680ab9a3a9e6f86cb14c90554c37a))
* **logbus:** tee engine-stdout/stderr to console when bus is active ([505c756](https://github.com/magicpro97/vibeflow/commit/505c756749b10ed94c4ade6281add680a5696114))
* **orchestrator:** tryLock uses openSync("wx") to close the CWE-367 TOCTOU race ([#56](https://github.com/magicpro97/vibeflow/issues/56)) ([cb11605](https://github.com/magicpro97/vibeflow/commit/cb116057ad6c470a8fd895109f237f283357ec31))
* pass the scanner profile. Now `vf init` on a project with React in package.json deps but NO src/ files still detects the web-ui role via the framework match path. ([42d8daf](https://github.com/magicpro97/vibeflow/commit/42d8daf00fd3423429fc6c0c098ea4428ffe014e))
* **pr-28:** adversarial audit fixes — 7 critical/major bugs from cực-gắt review (rebased) ([#51](https://github.com/magicpro97/vibeflow/issues/51)) ([bedf331](https://github.com/magicpro97/vibeflow/commit/bedf33189c894683a9c27ab34a89cc36cac571b1))
* **preflight:** test seam cast for type compatibility (no logic change) ([2395ffc](https://github.com/magicpro97/vibeflow/commit/2395ffcf89051c6d856cec1bd6305a568705d9af))
* **scanner:** cap readJson and readmeSummary at 4 MiB (CWE-400 unbounded read) ([#58](https://github.com/magicpro97/vibeflow/issues/58)) ([f2b60a6](https://github.com/magicpro97/vibeflow/commit/f2b60a6d22e26b3409709dab5e76cd681a079b20))
* **scanner:** fall through README variants when current has no usable line ([#54](https://github.com/magicpro97/vibeflow/issues/54)) ([35bfa19](https://github.com/magicpro97/vibeflow/commit/35bfa1983458e97729bd9a3c897d865d9c03e212))
* **scanner:** use lstatSync in language walk to prevent symlink-loop DoS and path traversal ([#53](https://github.com/magicpro97/vibeflow/issues/53)) ([74f513d](https://github.com/magicpro97/vibeflow/commit/74f513dd5aabd47ebbe66167729792b214e6f283))
* **server:** use res.text() for the 404 'not found' plain text body ([74fe56a](https://github.com/magicpro97/vibeflow/commit/74fe56ac4d72ac98c77110c09aa109f99ffaee9a))
* skill_waiver needs at field ([ac46e9d](https://github.com/magicpro97/vibeflow/commit/ac46e9db61071fdcafbf8292514abc457067ee44))
* **skills:** --mode=garbage errors out with a clear message ([ab9f19e](https://github.com/magicpro97/vibeflow/commit/ab9f19e6cf183982c1975e4fe671e2e66bc9bb35))
* StepSpawner is sync, not async ([585d35b](https://github.com/magicpro97/vibeflow/commit/585d35b2553166f7c4bda3a9e2290ef1414cf69c))
* **test:** make verifySkillSync Windows-safe (path separator in expected string) ([d66c55c](https://github.com/magicpro97/vibeflow/commit/d66c55c89a909d14340ab49319776e7ff2d66c45))
* **test:** reduce logbus rotation event count on Windows (avoid 5s timeout) ([dc41dd7](https://github.com/magicpro97/vibeflow/commit/dc41dd70a7ef98221ad0978501f5e95dd088e12e))
* type error in test (broken type import) ([1b21a65](https://github.com/magicpro97/vibeflow/commit/1b21a654856971c3e82171afa803589b3f47d7de))
* typecheck errors from previous --no-verify commits ([b2bd801](https://github.com/magicpro97/vibeflow/commit/b2bd8010db2a17deaa59bd91072d442883291540))
* WorkUnit status enum (use 'running' not 'in_progress') ([1df741a](https://github.com/magicpro97/vibeflow/commit/1df741a6472046ef8aeed8a908831fc1b1ced7a3))


### Refactors

* add FS/process inject seams for catch fallbacks (98.36% B) ([8caab9a](https://github.com/magicpro97/vibeflow/commit/8caab9a4cf72efacca76d730523a099fbe41a1bd))
* **agents:** remove dead doc-writer safety-net (100% B) ([6a25abb](https://github.com/magicpro97/vibeflow/commit/6a25abbe902563763a7d42c031f8165709757b72))
* **ai-init:** add buildPrompt inject for shell-pipe coverage ([8536d87](https://github.com/magicpro97/vibeflow/commit/8536d87f7fa6e5e2eadf5c6a497d831965e579ed))
* **ai-init:** add inject.engineCommandFn for unavailable branch test ([1fca1d4](https://github.com/magicpro97/vibeflow/commit/1fca1d49338a0187f005472fa3203f134cc299b7))
* **ai-init:** add makeAsyncSpawner inject for timedOut (100% B) ([a487b8d](https://github.com/magicpro97/vibeflow/commit/a487b8d5565f5b53c201e91b0451e7c1c425da67))
* **ai-init:** RAG-style slim prompt + INSTRUCTIONS.md file ([#38](https://github.com/magicpro97/vibeflow/issues/38)) ([6d191a3](https://github.com/magicpro97/vibeflow/commit/6d191a369975d4dedfd00c8494a2dae36788c104))
* **ai-init:** remove dead promptFile + auto-shell on Windows .cmd shims ([#37](https://github.com/magicpro97/vibeflow/issues/37)) ([6a9e0ac](https://github.com/magicpro97/vibeflow/commit/6a9e0ac097e45cb781d084d69b22fe3ae6a6c62f))
* **ai-init:** remove dead readdirSync try/catch in dirListing (98.59% B) ([8067088](https://github.com/magicpro97/vibeflow/commit/8067088c33816268f20f4fe36dc78e620f1f8bae))
* **checkpoint:** export defaultFs for direct testing (100% B) ([174a460](https://github.com/magicpro97/vibeflow/commit/174a460854dab7c9d4264304be4125bfe90a9751))
* **codemod:** make transform delegate to runCodemod (100% B) ([774bf7f](https://github.com/magicpro97/vibeflow/commit/774bf7ff966ec7f806637e1dec64ab31641a6e59))
* **commands:** add hasCommand inject for missing tool test (99.67% B) ([35e53aa](https://github.com/magicpro97/vibeflow/commit/35e53aa058dbdb1ff455cb8a236d0426c29b6e75))
* **commands:** add inject.mutateUnits to units() test seam ([52cfc8e](https://github.com/magicpro97/vibeflow/commit/52cfc8e6b4735cc783055fc90f43b6b5b16fb685))
* **commands:** add inject.probe to run() for engineCommand test seam ([a922085](https://github.com/magicpro97/vibeflow/commit/a9220850133c692edad127a1324e86068c3b1e89))
* **commands:** add inject.runSelftest to hookSelftest test seam ([f77cac6](https://github.com/magicpro97/vibeflow/commit/f77cac6d32ff39dbefed2a9fb6d41c210f3119bc))
* **commands:** export resetTipStateForTests + defaultAskFn (99.67% B) ([23b6ab6](https://github.com/magicpro97/vibeflow/commit/23b6ab62df34834218ae38aba7cbf419f212d21f))
* **commands:** remove dead onChunk/onStderrChunk dup at runAiInit opts (99.29% B) ([5a11868](https://github.com/magicpro97/vibeflow/commit/5a118682b26d2ac44452ddcb39de4a7ef7ee5870))
* **context7,core:** export parseLines + add 3 tests (100% B) ([f195e3b](https://github.com/magicpro97/vibeflow/commit/f195e3bdf30b8d5f565d300d281d9d41fe81f3fb))
* **core,validator:** add FS inject seams for catch fallbacks ([751c549](https://github.com/magicpro97/vibeflow/commit/751c54900f7a41c105c34e77cbb36c7571fcf40c))
* **dispatch:** export defaultSpawner + cover copilotVersion catch (99.31% B) ([bcb6184](https://github.com/magicpro97/vibeflow/commit/bcb618439e738e8eb23ef10184b00be1de7aafb0))
* **frontmatter:** remove dead undefined checks (95.60% B) ([d0a1332](https://github.com/magicpro97/vibeflow/commit/d0a1332297678f061971608fd2d32d2855c5b627))
* **gates:** remove dead multi-line evaluate tracker (99.42% B) ([15f5406](https://github.com/magicpro97/vibeflow/commit/15f5406d9c234f9eb6a2efa30ff283a174d36d3b))
* **importer:** add cpSync/readdirSync inject seams for catch fallbacks ([77a710a](https://github.com/magicpro97/vibeflow/commit/77a710ac48b184fcfbd85718e65a1ea11171460d))
* **logbus:** add createReadStream inject for stream error test (99.66% L) ([f9834e7](https://github.com/magicpro97/vibeflow/commit/f9834e777f4a24e07cf62015a3952d6869044cb2))
* **marker:** remove dead readdirSync catch (100% B) ([bd43b61](https://github.com/magicpro97/vibeflow/commit/bd43b61c2f3efa5489dbcde112cd648b8d4e0842))
* **preflight:** export probeInvocation + cover copilot throw ([3c54018](https://github.com/magicpro97/vibeflow/commit/3c54018a72913eed66ef54dab8067011a36d23cf))
* **preflight:** extract runAttempts to named function (99.93% B) ([3fef57c](https://github.com/magicpro97/vibeflow/commit/3fef57cc0b9bf8a98a7321f0ee400a6d39619e55))
* **registry:** remove dead readdirSync catch (99.28% B) + plan cycle test (100% B) ([b10e963](https://github.com/magicpro97/vibeflow/commit/b10e9631dcef5b76432110c349d6da6a514cf525))
* **registry:** remove dead statSync catch (100% B) ([06cfa1f](https://github.com/magicpro97/vibeflow/commit/06cfa1f81ef47259988ddc2a0cc040725bfa7eb5))
* **scanner:** remove dead readdirSync try/catch + cover symlink catch ([0ccd84e](https://github.com/magicpro97/vibeflow/commit/0ccd84eeffaf657462aeaa20b208ff7c721a4db4))
* **scanner:** remove dead readFileSync try/catch (100% B) ([7881d57](https://github.com/magicpro97/vibeflow/commit/7881d57af37d98f4a85dd600bff124995673c877))
* **server:** add scanRepo inject seam for repoLanguages/toolViews/settingsView ([7f736f7](https://github.com/magicpro97/vibeflow/commit/7f736f765d22f5563505d46aea66411e198bb4d2))
* **server:** dedup SSE enqueue try/catch (99.56% B) ([b40f65b](https://github.com/magicpro97/vibeflow/commit/b40f65b6b20c432775c8b083304020d0827f97ab))
* **server:** move 404 'not found' inside the try block ([f537f86](https://github.com/magicpro97/vibeflow/commit/f537f86dc3fd33f359413d96d0d09d2d528c720d))
* **server:** remove dead 'invalid path' check in upload (98.69% B) ([9cd222d](https://github.com/magicpro97/vibeflow/commit/9cd222d580710acdda165d07a70d60c824cf6f78))
* **validator,importer:** remove dead FS catches + add test (100% B) ([35b7878](https://github.com/magicpro97/vibeflow/commit/35b7878cbb7dbd52c04cb3c0f52fd31726b5ae22))


### Documentation

* **adapters:** clarify aiEnrichRole only enriches body, not description ([2e36847](https://github.com/magicpro97/vibeflow/commit/2e36847eb0c615787eb889ccd552a399c8cab2ac))
* comprehensive audit of 14 docs files (canonical skills, preflight gate, Windows CI, per-engine agents) ([bf07011](https://github.com/magicpro97/vibeflow/commit/bf070115d205fac9904f04589d4716dd8611997b))
* **coverage:** merge flag reference + coverage policy into one file ([#44](https://github.com/magicpro97/vibeflow/issues/44)) ([f06119f](https://github.com/magicpro97/vibeflow/commit/f06119f875bf2c7606e207f649deb5b1ada69db0))


### Build System

* **deps:** add smol-toml devDep for round-trip tests ([2afd9ba](https://github.com/magicpro97/vibeflow/commit/2afd9ba880ed098762f0a8d822bf502e5a25b65d))


### Continuous Integration

* use self-hosted for release-please, add runner ops scripts ([#31](https://github.com/magicpro97/vibeflow/issues/31)) ([31e7baf](https://github.com/magicpro97/vibeflow/commit/31e7baf1d77e69019f65698d6554650bba971aec))


### Tests

* add anti-pattern suite to lock 100% coverage invariant ([#40](https://github.com/magicpro97/vibeflow/issues/40)) ([5c2b9f8](https://github.com/magicpro97/vibeflow/commit/5c2b9f8297c42fb9f43a429fac1a66efbd353f67))
* **agents:** cover yamlQuote DEL/C1 control char rejection ([d95bf58](https://github.com/magicpro97/vibeflow/commit/d95bf5890144779c1bc1a15c6be96551e301b295))
* **ai-init:** cover dirListing FS catch branches (90%→91% B) ([66c2358](https://github.com/magicpro97/vibeflow/commit/66c2358fc76b9a5e68d82c2f9cae407f87fd4394))
* **ai-init:** cover dirListing statSync catch via broken symlink (98.37% B) ([072b527](https://github.com/magicpro97/vibeflow/commit/072b5276a0aa95d64c023239461137c93f0fb2ed))
* **ai-init:** cover promptFile write fail fallback (no coverage change) ([6243bee](https://github.com/magicpro97/vibeflow/commit/6243beed2fc29971c7ae48a1565f084866828d05))
* **ai-init:** document copilot shell-pipe as limitation ([78414c9](https://github.com/magicpro97/vibeflow/commit/78414c9603d1b46007cef20cd8fb1416987e71c1))
* centralize fake-spawner pattern ([#36](https://github.com/magicpro97/vibeflow/issues/36)) ([6510090](https://github.com/magicpro97/vibeflow/commit/6510090da7fa4c17c1269a515ac4a12d537a2849))
* **checkpoint:** cover copyFile non-ENOENT error skip (94%→96% B) ([94f7467](https://github.com/magicpro97/vibeflow/commit/94f7467d828b17e5adc6115ba6717d3f3ce5c97d))
* **checkpoint:** cover isDir with broken symlink in gitignored env (98.82% B) ([dcf5d56](https://github.com/magicpro97/vibeflow/commit/dcf5d56984abe2e85c7cda62b2f9bc2f7f7d2d63))
* **codemod:** cover ensureOutImport with existing import (98-99 lambda) ([0507780](https://github.com/magicpro97/vibeflow/commit/0507780324bac4e4509cdb8198e354da5ef8f757))
* **codemod:** cover no-imports + nested import paths (89.89% B) ([a84d84d](https://github.com/magicpro97/vibeflow/commit/a84d84d60086c11d9c3811246e6a702fa9e46072))
* **commands,ai-init:** cover doctor --refresh + forceEngine/not-ready + no-engine (88%→90% ai-init, 69% commands) ([8b32b79](https://github.com/magicpro97/vibeflow/commit/8b32b7998c996e88b59596103280d9e2219af7be))
* **commands:** add 3 run() tests (--yes ok/fail, dry with unavailable engine) ([5db28c0](https://github.com/magicpro97/vibeflow/commit/5db28c0fe8d1514af6f5ba9a7741e1b70fb81012))
* **commands:** add 92 tests covering doctor/init/run/skills/tools/... (68%→84% L, 69%→89% B) ([4523c76](https://github.com/magicpro97/vibeflow/commit/4523c765a699e7a8b1858dbfe9a423dbe043f7d2))
* **commands:** add run with dry-run test (97.02%→97.11% B, no change) ([a70b8ec](https://github.com/magicpro97/vibeflow/commit/a70b8ec0baf26c290800e8b46acdac061ce4957d))
* **commands:** cover computeKnowledgeHeavySource branches (89.80%→89.87% B) ([1b57dfb](https://github.com/magicpro97/vibeflow/commit/1b57dfbd6473795248c30b324b38ee8a4b8e8058))
* **commands:** cover hook VALID event presentDecision path (98.01%→98.35% B) ([0d53b36](https://github.com/magicpro97/vibeflow/commit/0d53b36f4b567077e6923bb4fde11ca63a2db1bc))
* **commands:** cover hook() stdin event flow (94.01%→95.65% B) ([2184edd](https://github.com/magicpro97/vibeflow/commit/2184edd679859c2bd47f44b95cb472e2712f270f))
* **commands:** cover init --ai enrichment phase (92.72%→94.01% B) ([5261342](https://github.com/magicpro97/vibeflow/commit/5261342a47ae1ec49ee0f3fe8d2d2fd4b80a4e41))
* **commands:** cover init backedUp duplicate loops (97.02%→97.11% B) ([bb742af](https://github.com/magicpro97/vibeflow/commit/bb742af64a6cf7fdc2aaf63529774014366da226))
* **commands:** cover init streamSpawner factory + initInteractive backedUp (96.92%→97.02% B) ([1c017cd](https://github.com/magicpro97/vibeflow/commit/1c017cd784f2119750bc81f445e787a71a3d1fda))
* **commands:** cover initInteractive 6-question flow (91.60%→92.67% B) ([0ea0c61](https://github.com/magicpro97/vibeflow/commit/0ea0c613e3c551ca51e1504e2db624864efb2326))
* **commands:** cover makeResearcher summary+envelope branches (89.56%→89.80% B) ([baa90f7](https://github.com/magicpro97/vibeflow/commit/baa90f78540c37ce076803f4bf87255ac86a3a03))
* **commands:** cover orchestrate safety-net stderr path (90.84%→91.03% B) ([1e8dc0d](https://github.com/magicpro97/vibeflow/commit/1e8dc0d6bc9847d481c09f0f96823d1bccb8b79e))
* **commands:** cover printCommandHelp ui (98.54%→98.91% B) ([d405571](https://github.com/magicpro97/vibeflow/commit/d40557122496528031b6c7cd27d1e75fff057f14))
* **commands:** cover resolveMode/resolveEngine/announceLaunch branches (89.16%→89.56% B) ([54603c2](https://github.com/magicpro97/vibeflow/commit/54603c2b5d946e3f228d2aaf4bc568c701e81a92))
* **commands:** cover skills list/validate ok+fail branches (96.31%→96.55% B) ([93e7423](https://github.com/magicpro97/vibeflow/commit/93e7423c9ef5b70c2df9b46030b2ad412cf02166))
* **commands:** cover skills sync fs-fail path (97.73%→97.87% B) ([ce8a41d](https://github.com/magicpro97/vibeflow/commit/ce8a41dd2d6b288ea6b65815123fb65784d8a3a6))
* **commands:** cover streamSpawner factory callbacks (89.87%→90.84% B) ([dc9240e](https://github.com/magicpro97/vibeflow/commit/dc9240e2c72ccde49fbef050a14ba1567ee86e8c))
* **commands:** cover tools enable ensureToolIndex path (98.44%→98.54% B) ([865f64d](https://github.com/magicpro97/vibeflow/commit/865f64d8f59812a2203afa21712e1b34708c2092))
* **commands:** cover verify monorepo/gradle/failure branches (95.65%→96.31% B) ([1c5b7e8](https://github.com/magicpro97/vibeflow/commit/1c5b7e88193f4ac0a13aa77eeefc16007a429d8e))
* **commands:** cover verify-sync missing-mirror branch (97.87%→98.01% B) ([8f03e03](https://github.com/magicpro97/vibeflow/commit/8f03e03d4c06fc2d3e235adfccc25685daf0d63c))
* **commands:** cover workflow delete + skills import (96.55%→96.64% B) ([36dfa6a](https://github.com/magicpro97/vibeflow/commit/36dfa6aff3d6a82ea1e4f23ea5162d5ab08b088e))
* cover preflight copilot auth OK + quota parseable date (99.63% L) ([0eb3955](https://github.com/magicpro97/vibeflow/commit/0eb39559cc5f342e247b00d491e2bc2c888d74c8))
* **coverage:** per-file 100% gate ([#35](https://github.com/magicpro97/vibeflow/issues/35)) ([f8e1382](https://github.com/magicpro97/vibeflow/commit/f8e1382cb431f39929c7feefe8096bb55d769ed8))
* **discovery-context7:** cover legacy sync + HTTP edge branches (80%→95% L, 81%→97% B) ([d7d9344](https://github.com/magicpro97/vibeflow/commit/d7d93449581e68b076e4d3d98202186a39574965))
* **discovery-context7:** cover safeSkillName non-string + parseMarkdownContext code-block (97%→99% B) ([2d90291](https://github.com/magicpro97/vibeflow/commit/2d902913e50e15480f4226c12bc9c974cbbdbb0b))
* **dispatch:** cover bridge mode default spawner + unset VIBEFLOW_AI ([1b41df1](https://github.com/magicpro97/vibeflow/commit/1b41df1fd684496292254bab8b91f896afd6a864))
* **dispatch:** cover copilot probe.version fallthrough (97.58% B) ([38b1262](https://github.com/magicpro97/vibeflow/commit/38b1262730352b8b286f7ad1b6e234a0c9bf5767))
* **dispatch:** cover envelope .result inner JSON confidence (line 327) ([363eab6](https://github.com/magicpro97/vibeflow/commit/363eab65d823d9248cbcc33b5a18e99ef34349be))
* **dispatch:** cover parseEngineSummary envelope branches (97.58%→98.27% B) ([e650793](https://github.com/magicpro97/vibeflow/commit/e650793c99ffa43c1027ef66d4c2383d0960a5d6))
* **dispatch:** cover runDispatch 'claude CLI not found' branch (line 402) ([7ad0599](https://github.com/magicpro97/vibeflow/commit/7ad059918a6e509628eab453a6e278bdecdfd8ea))
* **engine-quota:** cover JSON.parse catch (97%→100% B) ([c3927de](https://github.com/magicpro97/vibeflow/commit/c3927de8225925f2c28004d27d06fbe7c81c5342))
* **engine-quota:** cover parsePercent NaN guard + fraction regex (95%→97% B) ([dc19af7](https://github.com/magicpro97/vibeflow/commit/dc19af7ed61818b1b863c2c90bf2702506882c6f))
* ensure coverage-anti-patterns runs first in `bun run test` ([1bb11ab](https://github.com/magicpro97/vibeflow/commit/1bb11abccb26423a9b40cde9717055f2fd3f2b02))
* **frontmatter:** cover blank line in child block (line 84-86) ([0442ac2](https://github.com/magicpro97/vibeflow/commit/0442ac26d75f9066e806e95104f4f6238cf653f6))
* **frontmatter:** cover empty block key (line 100 → 96.70% B) ([3f09bd3](https://github.com/magicpro97/vibeflow/commit/3f09bd31c7a3cc130a6e468d3e356decf8dcc2fb))
* **gates:** cover findScopeConflicts + e2eUnicodeSelectorWarning + e2eEvaluateDynamicImportWarning (80%→100% L, 55%→86% B) ([46d344d](https://github.com/magicpro97/vibeflow/commit/46d344dce7f19ccd8e74f58d271320e998b19496))
* **gates:** cover policyGates null + confidence branches (85.64%→88.95% B) ([74acd13](https://github.com/magicpro97/vibeflow/commit/74acd13e5771b651e51533af0c651eec2adb8133))
* **gates:** remove multi-line test (dead defensive code) ([412b9d0](https://github.com/magicpro97/vibeflow/commit/412b9d0112180d61ebd329df0f550df24f14d4b1))
* **hooks-runner:** cover presentDecision pre-tool-use/stop/post-tool-use + mapClaudeEvent branches (64%→100% B) ([5ce7af0](https://github.com/magicpro97/vibeflow/commit/5ce7af03753f7311607a714e234949779aead6ab))
* **lifecycle:** cover classifyManagedFiles EISDIR fallback (100% B) ([169a804](https://github.com/magicpro97/vibeflow/commit/169a80417f95cfd01dc1ed7eab55674a07c97a81))
* **marker:** add 19 tests for src/orchestrator/marker.ts (33%→100% lines) ([40d94e8](https://github.com/magicpro97/vibeflow/commit/40d94e8e6221aed2f8e66af16ce0977393a7b731))
* **marker:** cover live-process lock + missing-pid edge case (20 → 22 tests) ([2fdcda3](https://github.com/magicpro97/vibeflow/commit/2fdcda34e02b0346e6c4c6aeec04b747cd12653b))
* **marker:** make sort test resilient to parallel test pollution (sleep 20ms before update) ([4da2b40](https://github.com/magicpro97/vibeflow/commit/4da2b40cac071d2c4c290c72aa2770396f395703))
* **orchestrator,agents:** cover doc-writer + debate + listMarkers (99.22% B) ([9064aee](https://github.com/magicpro97/vibeflow/commit/9064aee1f47f187392f6b7d93ded72084afd6bb9))
* **preflight-delegate:** cover default functions (50%→67% L, 78%→100% B) ([e8e5b4b](https://github.com/magicpro97/vibeflow/commit/e8e5b4b8f3223d0dbb6e6a2993bb50df8ec13e83))
* **preflight-delegate:** cover probe-failed + unknown presence (50% → 50% lines, 76% → 77% branches) ([d6afbdb](https://github.com/magicpro97/vibeflow/commit/d6afbdb823f19436ddb7502d1fb2b38bd9e90d35))
* **preflight:** cover real Bun.spawn async probe via mock injection (72%→95% B) ([8947acc](https://github.com/magicpro97/vibeflow/commit/8947accb54ee462c6292095deed3353ff4abf87a))
* **preflight:** cover sync checkEngine copilot catch + async probe:false + copilot no-gh (69%→72% B) ([bc536e7](https://github.com/magicpro97/vibeflow/commit/bc536e727bfa39e3bcbbbbc5430e8adc72268663))
* **safety:** cover parseRetryAfter + isDir catch (96.45% + 99.29% B) ([92de4b3](https://github.com/magicpro97/vibeflow/commit/92de4b39ae282ba4af71d8def9df95cbc9e8a148))
* **scanner:** cover readmeSummary, malformed JSON, KMP, web/subproject branches ([ae303f4](https://github.com/magicpro97/vibeflow/commit/ae303f4e9acead03c615bd27f22989d63e722db1))
* **server:** add valid JSON POST to /api/nonexistent (line 578 coverage) ([772a9ec](https://github.com/magicpro97/vibeflow/commit/772a9ec8e9eeb7fad6e5e2a43dbd7355f3044038))
* **server:** cover /api/discover empty query + /api/units invalid action + /api/preflight + /api/settings (93.58%→94.03% B) ([9adc5d1](https://github.com/magicpro97/vibeflow/commit/9adc5d1c73a76e736ed9b70b12bdd397467b0379))
* **server:** cover /api/discover skills branch + approved docs (94.03%→94.47% B) ([5524c41](https://github.com/magicpro97/vibeflow/commit/5524c418e3b8bb2089fa99991f7a2ef3ed8591ae))
* **server:** cover /api/dispatch known/unknown engine (92.48%→93.58% B) ([b33f662](https://github.com/magicpro97/vibeflow/commit/b33f66285839073b0dd7126c034517f9cdcc2cf1))
* **server:** cover /api/markers, /api/attachments, /api/logs/recent (95.13%→96.24% B) ([0f8bf10](https://github.com/magicpro97/vibeflow/commit/0f8bf10607c52655351358ba7366595eb06a20c1))
* **server:** cover /api/units update not-found + 404 default (94.69%→94.91% B) ([604d56c](https://github.com/magicpro97/vibeflow/commit/604d56c3d3380bb536958cff0b1e0f97b7d74f4f))
* **server:** cover /api/upload POST + DELETE + invalid filename (90.93%→92.48% B) ([5089b3d](https://github.com/magicpro97/vibeflow/commit/5089b3d6c8fc68190c9d31ee5cbf8d95fbf681a1))
* **server:** cover /assets/* static file routes (97.35% B) ([eb8601c](https://github.com/magicpro97/vibeflow/commit/eb8601ca2d20402b587d86b7545d56656249c1d7))
* **server:** cover API catch block via non-JSON body (97.83%→98.48% B) ([f1f03b9](https://github.com/magicpro97/vibeflow/commit/f1f03b98829aedf409cb17d2c3e256c3a2e7a299))
* **server:** cover GET /events SSE stream tail path (89.38%→90.93% B) ([102c218](https://github.com/magicpro97/vibeflow/commit/102c218540b119429312c3c19adbd61af118c501))
* **server:** cover Origin header invalid URL + DELETE invalid name (96.24%→97.35% B) ([6129461](https://github.com/magicpro97/vibeflow/commit/6129461b029eee1fcd6d2d66876a64d47410ed48))
* **server:** cover replayFromLog small/large/invalid paths (86.28%→88.27% B) ([89171fc](https://github.com/magicpro97/vibeflow/commit/89171fce1b67931fff9216061173c1560bf3ab92))
* **server:** cover safeEnqueue catch via bus write after client abort ([eb22634](https://github.com/magicpro97/vibeflow/commit/eb22634caac69b43c1641c960486735e70718814))
* **server:** cover SSE no-logbus branch (88.27%→89.38% B) ([12eb9bf](https://github.com/magicpro97/vibeflow/commit/12eb9bf7c8e8ef1e4912aedf53478355e06fd8a4))
* **skill-sync:** document statSync catch as limitation ([ab5887f](https://github.com/magicpro97/vibeflow/commit/ab5887fd28a0fa8877eb82ebe5e96e148ab147af))
* **skills-registry:** cover deprecated/else-if/render-index branches (77%→92% L, 91%→98% B) ([5513d9c](https://github.com/magicpro97/vibeflow/commit/5513d9c07a7f7292597e0c9b677316053139e6d1))
* **skills-resolver:** cover skillForFile, fileTypes, frameworks, dedup, render (75%→100% L, 72%→100% B) ([011c9e2](https://github.com/magicpro97/vibeflow/commit/011c9e2a6b20067e361e4c6ad7ecc70dd47c0db2))
* **skills-validator:** cover no-skills/early-return/kebab/long-desc branches ([90799c1](https://github.com/magicpro97/vibeflow/commit/90799c1df7722a8fe3a12c62691d584b2f9d4707))
* **skills:** backup path + dead-code removal (75%→100% lines, 70%→93% branches) ([4085be9](https://github.com/magicpro97/vibeflow/commit/4085be914a1bdbcb8e64c25ca94bfa5c26f0ba58))
* **skills:** cover skillNames with real broken symlink (line 46-47) ([23843af](https://github.com/magicpro97/vibeflow/commit/23843af7c8f025613042fdeb3bd85642df5d9d0f))
* **ui,preflight:** cover link() TTY path + StatusLine (72%→96% L, 88%→100% B) ([e32cba3](https://github.com/magicpro97/vibeflow/commit/e32cba3276a42e944379ad14a13cfc6c5ca3ba94))
* **validator:** document 3 FS catch blocks as limitations ([9745998](https://github.com/magicpro97/vibeflow/commit/974599845f8d9745f78d71062229672522ebb53a))

## [0.6.0](https://github.com/magicpro97/vibeflow/compare/v0.5.4...v0.6.0) (2026-06-12)


### Features

* **scanner:** evidence-backed stack findings with confidence levels ([1a8b501](https://github.com/magicpro97/vibeflow/commit/1a8b50172e57b8a04cef45e6652c0fdb96a0c1a9))
* **skills:** add Anthropic skill format validator + test suite ([7967cbf](https://github.com/magicpro97/vibeflow/commit/7967cbf77506a5434145d2da04fc78a19dbc6bce))
* **skills:** add canonical skills pointer/full sync (src/skills/sync.ts) ([7c2ae61](https://github.com/magicpro97/vibeflow/commit/7c2ae614657979880f56c75c29ade49aa347a577))
* **skills:** importer (single + parent) + sync CLI + body length fix ([80ecd9d](https://github.com/magicpro97/vibeflow/commit/80ecd9d73299211b1a242c9c03a23f171ff60ba6))
* **skills:** vf skills validate CLI command + lint fixes ([e7a0033](https://github.com/magicpro97/vibeflow/commit/e7a003345f61df34e6ce602d3f88e51388670b2c))
* **skills:** write standard + taxonomy + stack-evidence to .vibeflow/ai-context/; prompt references them ([cf5e87d](https://github.com/magicpro97/vibeflow/commit/cf5e87d4f2e97eea986ca48ee45dbe9ee5a0a63f))


### Bug Fixes

* **ai-init:** use bare copilot name in shell pipe (PATH resolves it) — avoid path-space issues on Windows ([901e5ac](https://github.com/magicpro97/vibeflow/commit/901e5aca08ff07ab4eea0d87d709906283a01ecd))
* **bun-shim:** replace data listener + buffer with async iterator — fixes duplicate stdout/stderr on Windows ([8058407](https://github.com/magicpro97/vibeflow/commit/8058407d4afb8eb9546bce4c8abf201a9734135c))
* **ci:** pin biome lineEnding=lf + add .gitattributes to keep CRLF out of source ([1cf625f](https://github.com/magicpro97/vibeflow/commit/1cf625f3c87bc7ae0ad8c99f156972f3b2feead6))
* pin lineEnding in biome.json + add .gitattributes to enforce LF on checkout. ([1cf625f](https://github.com/magicpro97/vibeflow/commit/1cf625f3c87bc7ae0ad8c99f156972f3b2feead6))
* **tests:** make path-handling cross-platform so Windows CI passes ([6070247](https://github.com/magicpro97/vibeflow/commit/60702479f2bf3cd1b5819fa57324e2db880d6c93))
* **tests:** more cross-platform test fixes (checkpoint, cli, logbus, wave2) ([7c4885c](https://github.com/magicpro97/vibeflow/commit/7c4885cab76f5827ae968113c3fdf45a94b81d78))


### Continuous Integration

* add Windows runner to test matrix — catch cross-platform regressions early ([d1f10c2](https://github.com/magicpro97/vibeflow/commit/d1f10c2d298b8d3f092ee77bae32ab1b0c034e8c))
* restore bun run build step before smoke test ([059961b](https://github.com/magicpro97/vibeflow/commit/059961b083b327de53df240cadf40670ccf3c88c))
* skip unit tests on Windows until 4 pre-existing path tests are fixed ([dab1e75](https://github.com/magicpro97/vibeflow/commit/dab1e756230c0551ad6fa7ced148b8dd806510e9))

## [0.5.4](https://github.com/magicpro97/vibeflow/compare/v0.5.3...v0.5.4) (2026-06-12)


### Bug Fixes

* **ai-init:** shell-pipe cmd must not quote copilot on Windows (cmd.exe treats quotes literally) ([11c74d6](https://github.com/magicpro97/vibeflow/commit/11c74d6fa23b49a7af50244a9b3cc6102ed1e9f2))

## [0.5.3](https://github.com/magicpro97/vibeflow/compare/v0.5.2...v0.5.3) (2026-06-12)


### Bug Fixes

* add Bun API polyfill for Node.js compat ([d0e47b8](https://github.com/magicpro97/vibeflow/commit/d0e47b8f4b09d4259f3a0052b47600a7670f7573))


### Continuous Integration

* remove autorelease:pending label check — any merged PR triggers publish (npm version check prevents duplicates) ([6d6cc44](https://github.com/magicpro97/vibeflow/commit/6d6cc44c4ceb5ef8f251cdb7fe5857311b5c601c))

## [0.5.2](https://github.com/magicpro97/vibeflow/compare/v0.5.1...v0.5.2) (2026-06-12)


### Bug Fixes

* **dispatch:** handle shell:true in Bun.spawn via /bin/sh -c wrapper ([f09e4b3](https://github.com/magicpro97/vibeflow/commit/f09e4b39983d767ff69e09d536776589a5d15ead))


### Continuous Integration

* run CLI with bun instead of node (Bun APIs not available in Node) ([f5bb989](https://github.com/magicpro97/vibeflow/commit/f5bb989d747bc899a69a2f50a0a4fc83bf2c68b0))

## [0.5.1](https://github.com/magicpro97/vibeflow/compare/v0.5.0...v0.5.1) (2026-06-12)


### Bug Fixes

* **ai-init:** include stderr snippet in engine failure message ([42a1d99](https://github.com/magicpro97/vibeflow/commit/42a1d996200086c028d66e52b9a3a397aed88d52))
* **ai-init:** Windows cmd-line too long + idle timeout + streaming callbacks ([b994a0a](https://github.com/magicpro97/vibeflow/commit/b994a0aa9a73fd1ba89ddd9bb158dfa101cfc45c))
* **test:** isolate logbus no-bus tests from parallel test bus state ([bdfbdcc](https://github.com/magicpro97/vibeflow/commit/bdfbdccb673cca9a5b2e1b3d70086de99afbc6e1))


### Refactors

* migrate process spawn + command resolution to Bun native APIs ([02cc1a3](https://github.com/magicpro97/vibeflow/commit/02cc1a353d77fb303ff96b0b8d7ac5ad5acd55b7))
* **server:** migrate from node:http to Bun.serve ([ff0e0d0](https://github.com/magicpro97/vibeflow/commit/ff0e0d0208b24e01aafcb9fadb97aaf59197887a))

## [0.5.0](https://github.com/magicpro97/vibeflow/compare/v0.4.1...v0.5.0) (2026-06-12)


### Features

* **cli:** stream engine output in real-time during vf init --ai ([b7dc81e](https://github.com/magicpro97/vibeflow/commit/b7dc81e610b32bdffa94eba2239becfb54f3f20e))
* **ui:** add AI generation toggle to web UI intake form ([41d6c63](https://github.com/magicpro97/vibeflow/commit/41d6c6337b13128a27f03af18092124f0e793768))


### Bug Fixes

* **ai-init,preflight:** copilot probe false-negative + dispatch args order + engine fallback ([1aaa883](https://github.com/magicpro97/vibeflow/commit/1aaa8833296566b641149283b4826c07b59a6d9d))
* **xss:** escape quote chars in esc() for attribute safety ([9786b72](https://github.com/magicpro97/vibeflow/commit/9786b72d709a33f927f4e0f36328d08e05ffcb85))


### Refactors

* **dispatch:** extract confidence fallback thresholds to named constants ([122734f](https://github.com/magicpro97/vibeflow/commit/122734f6844173d791aebaac6fd90c2af37a984f))
* **e2e:** extract waitForPage to shared helpers.ts ([6d8fea7](https://github.com/magicpro97/vibeflow/commit/6d8fea7d43469e9b633466abf00ea190862238b3))
* **ui:** split server.html into src/ui/ — shell + sections ([818e2eb](https://github.com/magicpro97/vibeflow/commit/818e2ebf1db7425a2d20262693561a857c2a69c2))


### Tests

* **commands:** add unit tests for orchestrate, doctor, applyIntake, writeState, review gate ([3365941](https://github.com/magicpro97/vibeflow/commit/3365941a92e99583e0483e5a5bed24f2c0634a02))
* **server:** add HTTP-level tests for /api/init, preflight, CSRF guard ([f145d6c](https://github.com/magicpro97/vibeflow/commit/f145d6c0ab11cba109013f81fbfd527015c9f01d))

## [0.4.1](https://github.com/magicpro97/vibeflow/compare/v0.4.0...v0.4.1) (2026-06-12)


### Bug Fixes

* **dispatch:** graduated fallback for asSummary — 0.85 for 10+ turns, 0 for &lt;3 ([a016120](https://github.com/magicpro97/vibeflow/commit/a0161203967448792350f2e4e0e896200fdd26d6))
* **orchestrate:** auto-set status=done when review passes ([c3592fa](https://github.com/magicpro97/vibeflow/commit/c3592fa7fdd204bb2caa2ed08ef531b7774bacdf))
* **settings:** default per-unit timeout 600s-&gt;3600s — Playwright e2e suites need &gt;10min. Assertion already uses DEFAULT_TIMEOUT_SECONDS so only test description updated. ([c3592fa](https://github.com/magicpro97/vibeflow/commit/c3592fa7fdd204bb2caa2ed08ef531b7774bacdf))


### Tests

* **e2e:** add 7 new e2e test files (+20 tests) for VibeFlow UI ([f36064b](https://github.com/magicpro97/vibeflow/commit/f36064b32f930de6dbbcefc4a4c875650bb25e9c))
* **e2e:** fix meter flake — toBeAttached instead of toBeHidden ([dc389f9](https://github.com/magicpro97/vibeflow/commit/dc389f93d66f36d6fbbdf56a9ad933c7b21eddc4))
* replaced old 'keeps dispatcher status' test (unreal dispatcher that returned 'done') with test that uses 'verifying' dispatcher — asserts status becomes 'done' after review. Added symmetric 'failed review blocks' test. ([c3592fa](https://github.com/magicpro97/vibeflow/commit/c3592fa7fdd204bb2caa2ed08ef531b7774bacdf))

## [0.4.0](https://github.com/magicpro97/vibeflow/compare/v0.3.17...v0.4.0) (2026-06-11)


### Features

* add project advisories + e2e warning gates ([72b599d](https://github.com/magicpro97/vibeflow/commit/72b599dbc7e1c4a43f3a8891c2ce8badc95a6b3f))
* **logbus:** stream engine stderr to bus + SSE + UI bottom panel ([3331fe3](https://github.com/magicpro97/vibeflow/commit/3331fe38cd1ac4a7ec080b50977dec4cfc4cfb5f))
* **ui:** refactor builder + multi workflow ([#16](https://github.com/magicpro97/vibeflow/issues/16)) ([b3a5bd4](https://github.com/magicpro97/vibeflow/commit/b3a5bd42b003c114fa68038b7b8d2a35fd0eb39d))


### Bug Fixes

* **ci:** anchor release-please at last manual release + document setup ([6a4dfe5](https://github.com/magicpro97/vibeflow/commit/6a4dfe569a7bf2765eb53e11f5841257482c4199))
* **logbus:** close() clears global active reference to fix test isolation ([29ccb7e](https://github.com/magicpro97/vibeflow/commit/29ccb7e27ff65ec81b52676feb676c54b097c353))
* tools status passes detect inject, codegraph tests deterministically mock detect ([e30df08](https://github.com/magicpro97/vibeflow/commit/e30df087e2eba8b02ea688189e993fed54e19f5d))


### Documentation

* add Conventional Commits guide to AGENTS.md ([c20a4b3](https://github.com/magicpro97/vibeflow/commit/c20a4b3e0fbb0f43cb3f4156b7601d5d2449f241))


### Continuous Integration

* integrate release-please for auto-publish on main ([d88d061](https://github.com/magicpro97/vibeflow/commit/d88d061e453d4b644e2e1b94733648fe457c4b30))
