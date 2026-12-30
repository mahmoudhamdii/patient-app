# Apps download pages

Android builds of each hospital's patient, doctor and HR apps, test and live.

- The team page lists every hospital, with the link to send each one. It asks for the team password.
- Each hospital has a page of its own that shows only its apps.

The pages are generated: edit `_source/builds.mjs`, never a page. The team password goes in `_source/password.txt`, which git ignores: ask the team for it.

To publish a build:

1. Upload the APK as a release: `gh release create <hospital>-<app>-<test|live>-v<version>-<dd-mm-hhmm> <file>.apk`
2. Set that app's `test` or `live` in `_source/builds.mjs`.
3. Run `node _source/build.mjs`, then push to `main`.
