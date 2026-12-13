# Native back navigation — device test plan

## Purpose

Validate that history-aware overlays close before route navigation or application exit on real Android and iOS devices, including installed PWAs. Browser automation alone cannot certify operating-system back gestures or standalone-app behavior.

## Preconditions

- Test the exact build/commit intended for release.
- Use a real device, not only desktop device emulation.
- Record device model, OS version, browser/version, install mode, build/commit, and date.
- Start from a known route with no overlay open.
- Confirm the test account/session has no unrelated modal or onboarding sheet active.

## Test matrix

| ID | Environment | Action | Expected result |
|---|---|---|---|
| AND-01 | Android browser | Open Menu 2×2, press system Back button | Menu closes; route remains unchanged |
| AND-02 | Android browser | Open Communication center, press system Back button | Communication center closes; route remains unchanged |
| AND-03 | Android browser | Open Profile Quick Preview, press system Back button | Preview closes; route remains unchanged |
| AND-04 | Android browser | Repeat AND-01 to AND-03 using system Back gesture | Same result as system Back button |
| AND-05 | Android browser | Close overlay using its close control, then press Back | No stale overlay history entry reopens or consumes an unexpected extra Back |
| AND-06 | Android browser | Navigate from an overlay using an in-app link, then press Back | Previous route is restored; closed overlay does not reappear |
| IOS-01 | iOS browser | Open each of the three overlays, then use browser navigation Back where available | Overlay closes before route navigation |
| IOS-02 | iOS browser | Open an overlay and use the edge-swipe Back gesture on a navigable route | No accidental route exit while the overlay is open; overlay closes first |
| IOS-03 | iOS browser | Close overlay manually, then use edge-swipe Back | No stale overlay entry causes an unexpected extra step |
| PWA-AND-01 | Installed Android PWA | Open each overlay and use system Back button | Overlay closes; PWA remains on the same route |
| PWA-AND-02 | Installed Android PWA | Open each overlay and use system Back gesture | Same result as system Back button |
| PWA-IOS-01 | Installed iOS PWA | Open each overlay and exercise available in-app/browser back navigation | Overlay closes first; standalone shell remains stable |
| PWA-ALL-01 | Installed PWA | Open overlay, background/resume app, then invoke Back | No stuck overlay or stale history entry |
| PWA-ALL-02 | Installed PWA | Refresh/relaunch while an overlay is open, then invoke Back | No invisible history entry traps the user or closes the wrong surface |
| NAV-01 | All environments | Open an overlay, activate a link in a new tab/window (where supported) | Original tab keeps its overlay state; new tab navigation is unaffected |
| NAV-02 | All environments | Open and close overlays repeatedly, then navigate across routes | No duplicate Back steps, stale overlays, or incorrect route changes |

## Recording results

For every test, record:

- Result: PASS / FAIL / BLOCKED / NOT AVAILABLE
- Exact reproduction steps and observed behavior
- Device and OS/browser versions
- Screenshot or screen recording when useful
- Console/runtime errors if available

Do not mark a platform as validated based only on another platform's result.

## Release acceptance

- All applicable Android browser and installed-PWA cases pass on at least one physical Android device.
- All applicable iOS browser and installed-PWA cases pass on at least one physical iPhone.
- No overlay remains visible after its history entry has been consumed.
- Manual close and in-app navigation do not leave stale Back entries.
- No route is exited while a supported back action should first dismiss an open overlay.
- Any unavailable OS gesture is explicitly marked NOT AVAILABLE rather than inferred as passing.

## Current status

- Automated history-aware overlay tests: added; execution must be confirmed by a successful CI run.
- Physical Android validation: NOT TESTED.
- Physical iOS validation: NOT TESTED.
- Installed Android PWA validation: NOT TESTED.
- Installed iOS PWA validation: NOT TESTED.
