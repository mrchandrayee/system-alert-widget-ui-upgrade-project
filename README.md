# System Alert Widget UI Upgrade — Runnable Project

Recreation of the uploaded **“SYSTEM ALERT WIDGET UI UPGRADE — HTML | CSS”** video.

## Video-matched UI

### Basic System Alert Widget
- Small System Alert header with dismiss icon.
- “Storage Almost Full” warning title.
- Short storage warning description.
- Red storage usage bar at 95%.
- “Manage Storage” button.

### Premium System Alert Widget
- Red circular warning icon and close control.
- “Storage is almost full” alert heading and explanatory text.
- Storage Usage progress bar (95%).
- Usage labels: 9.5 GB of 10 GB used / 500 MB left.
- Expandable Recommended Actions section.
- Manage Storage and Remind Me Later actions.
- Responsive layout.

## Interactions
- Dismiss Basic alert.
- Close Premium alert.
- Expand/collapse Recommended Actions.
- Manage Storage and Remind Me Later show demo feedback.

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
system-alert-widget-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source extraction note

The video shows HTML/CSS editor panels, but their text is too small in the 720x1280
recording to transcribe line-by-line reliably. The labels, storage warning, 95% indicator,
and visible interactions are recreated from the video. This project is a complete working
frontend reconstruction, not a byte-for-byte copy of the original source.

## Scope

The storage values are sample UI data. This demo does not inspect or manage the device's
actual storage and does not connect to a system monitoring service.
