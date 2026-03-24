# Fraud Mirror – Fraud Detection Dashboard

A premium, interactive, dark-themed web dashboard for real-time fraud monitoring, risk score tracking, and suspicious transaction analysis.

![Dashboard Preview](.gemini/antigravity/brain/c2af063e-980b-4bb4-99c2-b67247916b1e/screenshot_top.png) <!-- Note: Local preview images may require absolute paths or moving to project root to display in all markdown viewers -->

## Overview

Fraud Mirror is a high-fidelity front-end project designed to visualize complex financial security data. It features a custom design system utilizing glassmorphism, ambient background animations, and custom HTML5 Canvas-based data visualizations without relying on any external charting libraries.

## Key Features

- **Live Monitoring Simulation**: Dynamic toast notifications that simulate real-time fraud alerts and system actions.
- **Custom Canvas Data Visualizations**:
  - **Fraud Trend Chart**: A dual-line chart plotting transaction volume against fraud cases.
  - **Risk Score Distribution**: A segmented donut chart breaking down analyzed transactions by risk level.
  - **Average Risk Score Gauge**: A color-coded semi-circular gauge indicating the current overall threat level.
  - **Geographic Hotspots Map**: An animated world map pinpointing and pulsing at high-alert locations.
- **Animated Metrics**: CSS and JS-driven animated counters for total transactions, flagged items, confirmed fraud, and prevented losses.
- **Categorical Breakdown**: Visual progress bars showing the distribution of fraud types (e.g., Card Not Present, Account Takeover, Phishing).
- **Detailed Data Tables**: A stylized list of recent fraud alerts with severity tags and a comprehensive Suspicious Transactions table.
- **Premium UI/UX**: Dark theme (`#0a0b14`), glassmorphic panels (`backdrop-filter`), custom scrollbars, and floating ambient orbs. Fully responsive layout.

## Technologies Used

- **HTML5**: Semantic web structure.
- **CSS3**: Variables, Flexbox, Grid, CSS animations, and backdrop filters for glassmorphism.
- **JavaScript (ES6+)**: DOM manipulation, interval-based simulation, and extensive use of the HTML5 `<canvas>` API for charting and animations.
- **Fonts**: Inter (via Google Fonts).
- *Zero external frameworks or libraries.*

## How to Run

Since this project consists entirely of static frontend files, it is extremely simple to run:

1. Clone or download the repository to your local machine.
2. Open the project folder.
3. Double-click on the `index.html` file to open it in your default web browser.

*Note: For the best experience and to avoid any cross-origin resource sharing (CORS) issues if you decide to extend the project with local JSON files later, running it via a local HTTP server is recommended (e.g., `npx http-server`, `python -m http.server`, or the VS Code Live Server extension).*

## Project Structure

```text
├── index.html    # The main structural document containing the dashboard layout
├── index.css     # All styling, variables, animations, and responsive rules
├── app.js        # The application logic, data simulation, and canvas painting functions
└── README.md     # This documentation file
```

## Potential Future Enhancements

- **Backend Integration**: Replace the hardcoded `ALERTS_DATA` and `TRANSACTIONS_DATA` arrays with `fetch()` calls to a real REST or WebSocket API.
- **Chart Tooltips**: Add pointer event tracking to canvas charts to display exact values on hover.
- **Export Functionality**: Implement CSV/PDF export logic tied to the "Export Report" button.
- **Theme Toggling**: Add a light mode variant.
