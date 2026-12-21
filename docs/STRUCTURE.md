# Repository Structure & Migration Map

During the structural cleanup, legacy folders, archives, and duplicate copies were consolidated into a clear layout without losing unique source code, datasets, models, or demo videos.

## Directory Moves

| Legacy Path | New Path |
| --- | --- |
| `SIH react (2)/SIH react/sih/` | `apps/web/` |
| `videocall/heliXom/` | `apps/intercom-django/` |
| `fingerdeaf/google-oauth-app/` | `apps/google-oauth/` |
| `fingerdeaf/{server.js, signaling-server.js, firebase.js, fb.js, app.css}` | `apps/signaling-node/` |
| `comming soon/` | `apps/landing/` |
| `index.html` | `apps/static-prototypes/index.html` |
| `index (2).html` | `apps/static-prototypes/swagatam-landing.html` |
| `index/index.html` | `apps/static-prototypes/zego-room-legacy.html` |
| `Swagatam.html` | `apps/static-prototypes/zego-swagatam-legacy.html` |
| `LOGIN PAGE/{login.html, login.css}` | `apps/static-prototypes/login/` |
| `Python Script/main.py` | `ml/gesture_recognition/main.py` |
| `trial.py` | `ml/gesture_recognition/legacy_trial.py` |
| `fingerdeaf/{HandTrackingModule.py, basic.py, camera.py, FingerImages/}` | `ml/gesture_recognition/fingerdeaf/` |
| `fingerdeaf/import cv2.py` | `ml/gesture_recognition/fingerdeaf/finger_counter.py` |
| `DataBase/` | `ml/sign_to_text/alphabet/` |
| `english/` | `ml/sign_to_text/english/` |
| `final/` | `ml/sign_to_text/final/` |
| `Emotions/` | `ml/emotions/` |
| `Arduino Script/arduino control.py` | `hardware/arduino/arduino_control.py` |
| `Arduino Script/as..ino` | `hardware/arduino/sensor_intercom.ino` |

## Unique Content Extracted from Archives

| Archive | Destination | Notes |
| --- | --- | --- |
| `Data.rar` (1 missing image) | `ml/sign_to_text/alphabet/Data/A/Image_1725339242.4475424.jpg` | All other 4,388 files already existed |
| `Video.rar` (7 `.mp4` files) | `docs/demo-videos/` | Directly playable without WinRAR |
| `SIGN TO TEXT.rar` (904 files) | `ml/datasets/sign_to_text_v1/` | Preserves A/B/C dataset, model, and scripts |

## Removed Redundant Archives, Duplicates & Tracked Artifacts

- **Archives removed (14):** `Data.rar`, `Emotions.zip`, `Emotions/Model/converted_keras (2).zip`, `english.rar`, `english/Model.zip`, `final.rar`, `hackthon.rar`, `index.rar`, `SIH react.zip`, `SIH react (2).zip`, `videocall.zip`, `videocall (2).zip`, `Video.rar`, `SIGN TO TEXT.rar`.
- **Duplicate / empty directories removed:** `Website Content/` (19/19 identical copy of `apps/web/` + empty `Index.html`), `SIH react/` (only `.gitattributes`), `hackthon/` (older Django copy superseded by `apps/intercom-django/`).
- **Duplicate / unrelated files removed:** `SIH react (2)/SIH react/package-lock.json` (empty 94-byte lockfile), `comming soon/public/New Text Document.txt`, `DataBase/pm.lm`, `final/SparseMatrix.java`, `english/output.mp3`, `final/output.mp3`, `videocall/heliXom/video/static/styles.css`, `videocall/heliXom/video/templates/1.jpg`, `fingerdeaf/app.js` (identical to `apps/google-oauth/src/App.js`).
- **Tracked artifacts removed (36 files):** `__pycache__/`, `*.pyc`, `.vscode/settings.json`, `db.sqlite3`, and `Home - Shortcut.lnk`.
