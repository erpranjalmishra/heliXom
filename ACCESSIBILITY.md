# Accessibility Statement

**heliXom** is designed specifically with Deaf and hard-of-hearing individuals in mind. Accessibility is a core requirement of this project, not an afterthought.

## Core Design Goals

- **Non-audio alerting:** Incoming calls, messages, and SOS events should always provide visual and/or haptic (vibration) alerts instead of relying on sound alone.
- **Sign-language-friendly video:** Video interfaces should prioritize clear video visibility and responsive layouts suitable for sign-language communication.
- **Text and gesture alternatives:** Sign/hand-gesture recognition and text-based communication complement video calls when sign language interpretation is unavailable.
- **Web accessibility target:** New and updated web UI components should aim to follow [WCAG 2.1 Level AA](https://www.w3.org/TR/WCAG21/), including:
  - Semantic HTML and accessible labels (`aria-label`, `<label>`)
  - Full keyboard navigation and visible focus indicators
  - Sufficient color contrast and clear visual status states
  - Text alternatives for icons and status indicators (avoid color-only signaling)

## Known Gaps

This repository is currently being consolidated and modernized. Known accessibility areas that need improvement include:

- Auditing and standardizing the web interfaces (HTML/CSS and React/Vite apps) for WCAG 2.1 AA compliance
- Adding automated accessibility checks to CI once the canonical frontend is consolidated
- Documenting hardware wiring and calibration steps for vibration/SOS alerts clearly for end users and caregivers

## Reporting an Accessibility Issue

If you encounter any accessibility barrier in heliXom's software, hardware documentation, or repository docs:

1. Open an issue using the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md) and mention **accessibility** in the title or description.
2. Or email the maintainers at `x@risg.in`.

Please include the component/page affected, assistive technology or device used (if any), and steps to reproduce the issue.
