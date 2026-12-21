# Changelog

All notable changes to **heliXom** will be documented in this file.

## [Unreleased]

### Changed
- Reorganized repository into `apps/`, `ml/`, `hardware/`, and `docs/` (see [docs/STRUCTURE.md](docs/STRUCTURE.md) for the full legacy migration map).
- Extracted unique assets from `Data.rar`, `Video.rar` (`docs/demo-videos/`), and `SIGN TO TEXT.rar` (`ml/datasets/sign_to_text_v1/`), then removed all 14 committed `.rar`/`.zip` archives.
- Consolidated duplicate React (`Website Content/`) and Django (`hackthon/`) copies and removed redundant static/media duplicates.
- Updated `README.md`, `CONTRIBUTING.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` for open-source clarity and community standards compliance.

### Added
- `CONTRIBUTING.md`, `ACCESSIBILITY.md`, `.github/PULL_REQUEST_TEMPLATE.md`, root `.gitignore`, `.env.example` templates, `requirements.txt`, and `docs/STRUCTURE.md`.
- Repository topics covering accessibility, assistive technology, sign language, OpenCV/MediaPipe, Arduino, and video calling.

### Security
- Replaced hardcoded Firebase, Google OAuth, ZegoCloud, and Django credentials with environment variables and placeholders (`.env.example`).
- Removed tracked local SQLite databases (`db.sqlite3`), IDE folders (`.vscode/`), Python bytecode (`__pycache__/*.pyc`), and stray Windows shortcut (`Home - Shortcut.lnk`).

### Fixed
- Fixed invalid YAML line in `.github/FUNDING.yml`.
- Filled in missing enforcement contact email (`x@risg.in`) in `CODE_OF_CONDUCT.md`.
