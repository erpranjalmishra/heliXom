# heliXom

**Accessible video-call intercom, vibration/SOS alert, and hand-gesture recognition system tailored for Deaf and hard-of-hearing individuals.**

[![License: LGPL v2.1](https://img.shields.io/badge/License-LGPL_v2.1-blue.svg)](LICENSE)

> **Project status:** heliXom combines software and hardware components originally developed by **Team-V** (including Smart India Hackathon work). The repository is currently being consolidated to make setup, security, and open-source contributions easier. Planned/associated web interface domain: `Meet.risg.in` · Project blog: [blog.risg.in](https://blog.risg.in/).

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Repository Structure](#repository-structure)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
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
- Multiple web interfaces and prototypes (static HTML/CSS, React + Vite, Django, and Node/Firebase signaling)

## Repository Structure

> **Note:** Several prototypes and backup archives currently coexist while we consolidate the repository into a cleaner layout. Please check before opening large refactors.

| Path | Description |
| ---- | ----------- |
| `Python Script/` | Hand-gesture recognition entry script (`main.py`) |
| `Arduino Script/` | Arduino sketch and Python serial control script (`arduino control.py`) |
| `fingerdeaf/` | Hand-tracking, camera, Node signaling (`server.js`, `signaling-server.js`), and Firebase/OAuth prototypes |
| `DataBase/`, `Emotions/`, `english/`, `final/` | Gesture/emotion datasets, models, and experimental scripts |
| `SIH react (2)/SIH react/sih/` | React + Vite frontend prototype |
| `videocall/heliXom/` | Django video-call backend prototype |
| `comming soon/` | Firebase Hosting landing page |
| `LOGIN PAGE/`, `Website Content/`, `index/` | Static HTML/CSS pages and earlier frontend prototypes |

## Technologies

- **Computer Vision & ML:** Python 3, OpenCV, MediaPipe
- **Hardware:** Arduino IDE, serial communication (Python ↔ Arduino)
- **Web & Video Call:** HTML/CSS, JavaScript, React + Vite, Django, Node.js
- **Auth / Hosting:** Firebase (configuration should be supplied via environment variables)

## Getting Started

### Prerequisites

- Git
- Python 3.x (with `pip`)
- Node.js & npm (for the React / Node components)
- Arduino IDE (for uploading the sensor/alert sketch)

### 1. Clone the repository

```bash
git clone https://github.com/erpranjalmishra/heliXom.git
cd heliXom
```

### 2. Python gesture recognition script

> A consolidated `requirements.txt` is planned as part of the repository cleanup.

```bash
pip install opencv-python mediapipe
python "Python Script/main.py"
```

### 3. Arduino hardware setup

1. Open the Arduino IDE and load the sketch inside `Arduino Script/`.
2. Connect your Arduino board, select the board and serial port, and upload the sketch.
3. Run `python "Arduino Script/arduino control.py"` as needed for Python-to-Arduino communication.

### 4. React frontend prototype

```bash
cd "SIH react (2)/SIH react/sih"
npm install
npm run dev
```

### 5. Django video-call prototype

```bash
cd videocall/heliXom
python manage.py runserver
```

> Install Django and any required Python packages in a virtual environment before running `manage.py`. Do not commit local `db.sqlite3` files.

### 6. Static pages

Open `Website Content/Index.html` (or `index.html`) directly in a web browser to preview the static web UI.

## Accessibility & Security

- **Accessibility:** Read [ACCESSIBILITY.md](ACCESSIBILITY.md) for design goals and how to report accessibility barriers.
- **Security:** Do **not** commit API keys, `.env` files, or credentials. To report vulnerabilities privately, follow [SECURITY.md](SECURITY.md).

## Roadmap

- Consolidate duplicate React/Django/HTML folders into a clean layout (`apps/`, `ml/`, `hardware/`, `docs/`)
- Remove committed `.rar`/`.zip` backups, `__pycache__/`, `.vscode/`, and `db.sqlite3` artifacts (after verifying nothing unique is lost)
- Move hardcoded Firebase configuration to environment variables and `.env.example`
- Add `requirements.txt`, automated tests, and GitHub Actions CI checks
- Resolve open dependency vulnerability alerts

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
