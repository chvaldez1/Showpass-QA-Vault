# Playwright accessibility report smoke checks

[PR #626](https://github.com/showpass/showpass-test-automation/pull/626) adds seven automated checks for the accessibility scanner. They use sample pages to verify that the scanner reports findings, keeps separate reports for repeat scans, and flags scans it cannot finish.

Keep those checks in Playwright. Repeating them as manual Qase cases would ask a tester to run the same automation and inspect its output seven times. The guest-facing regression is covered by the [Events List keyboard case](<../Widget/Events List widget accessibility.md>).
