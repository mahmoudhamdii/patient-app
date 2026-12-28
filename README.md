# Patient App

Download page for the patient app's Android builds, one card per hospital with its test and live APKs: https://mahmoudhamdii.github.io/patient-app/

To publish a build:

1. Upload the APK as a release: `gh release create <hospital>-<test|live>-v<version>-<dd-mm-hhmm> <file>.apk`
2. Set that hospital's `test` or `live` in `builds.js`, then push to `main`.
