# heliXom

**Accessible video-call intercom, vibration/SOS alert, and hand-gesture recognition system tailored for Deaf and hard-of-hearing individuals.**

[![License: LGPL v2.1](https://img.shields.io/badge/License-LGPL_v2.1-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> **Project status:** heliXom combines software and hardware components originally developed by **Team-V** (including Smart India Hackathon work). Planned/associated web interface domain: `Meet.risg.in` · Project blog: [blog.risg.in](https://blog.risg.in/).

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Repository Structure](#repository-structure)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Accessibility & Security](#accessibility--security)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Code of Conduct](#code-of-conduct)
- [License](#license)
- [Contact](#contact)

## Overview

heliXom helps Deaf and hard-of-hearing users communicate reliably in homes, offices, and businesses without depending on voice-only intercoms. It brings together:

1. **Video-call intercom** — visual communication suited for sign language, designed to work across analog and IP setups.
2. **Vibration & SOS hardware alerts** — Arduino-integrated sensors/actuators to notify users of incoming calls, messages, or emergencies without relying on audio.
3. **Hand-gesture / sign-language recognition** — real-time webcam computer vision using OpenCV and MediaPipe to detect and interpret gestures.

## Key Features

- Real-time video-based communication designed for sign language users
- Vibration and SOS alert hardware integration via Arduino
- Webcam-based hand-gesture detection and sign-to-text experimentation
- Demo gesture videos in [`docs/demo-videos/`](docs/demo-videos/)
- Clean modular structure across `apps/`, `ml/`, `hardware/`, and `docs/`

## Repository Structure

See [docs/STRUCTURE.md](docs/STRUCTURE.md) for the complete migration map from earlier folder names.

```text
heliXom/
├── .github/                  # Issue & PR templates, FUNDING.yml, CI workflows
├── apps/
│   ├── web/                  # Canonical Vite + React video-call UI (ZegoCloud)
│   ├── intercom-django/      # Canonical Django video-call intercom backend
│   ├── google-oauth/         # React Google OAuth / WebRTC prototype
│   ├── signaling-node/       # Express OAuth verification, Socket.IO signaling & Firebase helpers
│   ├── landing/              # Firebase Hosting landing page
│   └── static-prototypes/    # Standalone HTML/CSS login and legacy prototypes
├── ml/
│   ├── gesture_recognition/  # OpenCV + MediaPipe hand-tracking scripts
│   ├── sign_to_text/         # Alphabet, English, and final sign-to-text models & scripts
│   ├── emotions/             # Emotion gesture dataset and Keras model
│   └── datasets/             # Legacy sign-to-text v1 dataset (A–C)
├── hardware/
│   └── arduino/              # Ultrasonic/SOS Arduino sketch & Python serial controller
├── docs/
│   ├── demo-videos/          # Gesture demo clips (A–G Final.mp4)
│   └── STRUCTURE.md          # Legacy-to-new directory mapping
├── .env.example              # Index of app-level environment templates
├── requirements.txt          # Python dependencies across ML, hardware & Django
├── ACCESSIBILITY.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

## Technologies

- **Computer Vision & ML:** Python 3, OpenCV, MediaPipe, cvzone, NumPy, Pillow, Keras models
- **Hardware:** Arduino IDE, PySerial (Python ↔ Arduino)
- **Web & Video Call:** React + Vite, Django 5.1, Node.js, Express, Socket.IO, ZegoCloud UIKit
- **Auth & Hosting:** Firebase Auth/Analytics/Hosting, Google OAuth 2.0

## Getting Started

### Prerequisites

- Git
- Python 3.10+ (with `pip`)
- Node.js 18+ & npm
- Arduino IDE (for uploading the sensor/alert sketch)

### 1. Clone the repository

```bash
git clone https://github.com/erpranjalmishra/heliXom.git
cd heliXom
```

### 2. Python environment & gesture recognition

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python ml/gesture_recognition/main.py
```

For the sign-to-text scripts, run them from inside their respective directory so relative `Model/` and `Data/` paths resolve cleanly:

```bash
cd ml/sign_to_text/alphabet
python testing.py
```

### 3. Arduino hardware setup

1. Open `hardware/arduino/sensor_intercom.ino` in the Arduino IDE.
2. Connect your Arduino board, select the board and port, and upload the sketch.
3. Update the serial port in `hardware/arduino/arduino_control.py` (default `COM5`) and run:
   ```bash
   python hardware/arduino/arduino_control.py
   ```

### 4. React + Vite frontend (`apps/web`)

```bash
cd apps/web
cp .env.example .env   # Fill in your ZegoCloud credentials
npm install
npm run dev
```

### 5. Django video-call backend (`apps/intercom-django`)

```bash
cd apps/intercom-django
cp .env.example .env   # Optional for local dev; required for production
python manage.py runserver
```

### 6. Other apps & prototypes

- **Node signaling / OAuth:** `apps/signaling-node/` (see `apps/signaling-node/.env.example`)
- **Google OAuth prototype:** `apps/google-oauth/` (`npm install && npm start`)
- **Firebase Hosting landing page:** `apps/landing/`
- **Static HTML prototypes:** `apps/static-prototypes/`

## Environment Configuration

Hardcoded secrets have been replaced with environment variables. See [`.env.example`](.env.example) and the per-app templates:

- `apps/web/.env.example`
- `apps/intercom-django/.env.example`
- `apps/signaling-node/.env.example`

> **Production note:** Generate ZegoCloud Kit Tokens on a secure backend server rather than shipping `VITE_ZEGO_SERVER_SECRET` in client-side bundles.

## Accessibility & Security

- **Accessibility:** Read [ACCESSIBILITY.md](ACCESSIBILITY.md) for design goals and how to report accessibility barriers.
- **Security:** Never commit API keys, `.env` files, or credentials. To report vulnerabilities privately, follow [SECURITY.md](SECURITY.md).

## Roadmap

- Move large datasets and demo videos to Git LFS or GitHub Releases to keep the Git clone lightweight
- Migrate `apps/google-oauth/` off deprecated `react-scripts` (Create React App) to Vite
- Replace client-side ZegoCloud test token generation with a backend token endpoint
- Add unit tests, accessibility checks, and hardware wiring diagrams in `docs/`

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and use the issue and PR templates in `.github/`.

## Code of Conduct

All participants are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

This project is licensed under the **GNU Lesser General Public License v2.1 (LGPL-2.1)**. See the [LICENSE](LICENSE) file for the full text.

## Contact

- **Maintainers:** Team-V (`@erpranjalmishra`)
- **Email:** `x@risg.in`
- **Website:** [https://blog.risg.in/](https://blog.risg.in/)
