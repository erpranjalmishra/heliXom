# Contributing to heliXom

Thank you for your interest in contributing to **heliXom** — an open-source video call intercom, sensor/SOS alert, and hand-gesture recognition project built for Deaf and hard-of-hearing individuals.

Contributions of all kinds are welcome: bug fixes, accessibility improvements, documentation, hardware notes, tests, and refactors.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Project Layout

- `apps/web/` — Canonical Vite + React video-call frontend
- `apps/intercom-django/` — Canonical Django video-call backend
- `apps/google-oauth/` — React Google OAuth / WebRTC prototype
- `apps/signaling-node/` — Express OAuth verification, Socket.IO signaling, and Firebase helpers
- `apps/landing/` — Firebase Hosting landing page
- `apps/static-prototypes/` — Static HTML/CSS login and legacy prototypes
- `ml/gesture_recognition/` — OpenCV + MediaPipe hand-tracking scripts
- `ml/sign_to_text/` — Alphabet, English, and final sign-to-text models and scripts
- `ml/emotions/` — Emotion gesture dataset and model
- `ml/datasets/` — Legacy datasets
- `hardware/arduino/` — Arduino sketch and Python serial controller
- `docs/` — Documentation, structure map (`STRUCTURE.md`), and demo videos

## How to Contribute

1. **Search existing issues and PRs** to avoid duplicate work.
2. **Open an issue** for major changes, refactors, or new features so we can align on scope.
3. **Fork the repository** and create a topic branch from `main`:
   ```bash
   git clone https://github.com/<your-username>/heliXom.git
   cd heliXom
   git checkout -b feat/your-change
   ```
   Use clear branch prefixes such as `feat/`, `fix/`, `docs/`, `chore/`, or `a11y/`.
4. **Make focused, minimal changes** that address one issue or task per PR.
5. **Test your changes** locally against the affected component (`apps/web`, `apps/intercom-django`, `ml/`, or `hardware/`).
6. **Commit with clear messages** (Conventional Commits style is preferred, e.g. `fix: handle missing webcam gracefully`).
7. **Push your branch and open a Pull Request** against `main`, filling out the [Pull Request template](.github/PULL_REQUEST_TEMPLATE.md).

## What NOT to Commit

Please do **not** commit:

- API keys, tokens, passwords, service-account JSON files, or `.env` files (use `.env.example` templates instead)
- Compressed archives (`.zip`, `.rar`, `.7z`, `.tar.gz`)
- Build caches, IDE folders, or local databases (`__pycache__/`, `*.pyc`, `node_modules/`, `.vscode/`, `db.sqlite3`, `*.lnk`)
- New large datasets or trained binary models (discuss GitHub Releases or Git LFS in an issue first)

## Reporting Bugs & Requesting Features

- **Bugs:** Use the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md).
- **Features / Ideas:** Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md).
- **Accessibility Issues:** See [ACCESSIBILITY.md](ACCESSIBILITY.md).
- **Security Vulnerabilities:** Do **not** open a public issue. Follow [SECURITY.md](SECURITY.md).

## Pull Request Review

Maintainers review PRs on a best-effort basis. Please be responsive to review feedback and keep PRs focused so they are easier to review and merge.

## License

By contributing to heliXom, you agree that your contributions will be licensed under the same [GNU Lesser General Public License v2.1](LICENSE) that covers the project.
