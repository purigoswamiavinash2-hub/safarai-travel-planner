# SafarAI (TravelGenei AI)

**Smart AI Route Optimizer & Multi-Modal Travel Concierge**

![SafarAI Portfolio Cover](safarai_portfolio_cover.jpg)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-10b981?style=for-the-badge)](https://precious-nougat-87fc82.netlify.app)

---

## Overview

**SafarAI (TravelGenei AI)** is a full-stack travel planning, route optimization, and unified booking web application built for Indian tourism (**Smart India Hackathon — GOSWAMI TEAMS**). It combines **OSRM road-snapped routing**, **OpenStreetMap Nominatim & Overpass APIs**, a **voice-enabled travel assistant**, a **luxury hotel booking suite with HD video walkthrough**, **intercity transit seat selection**, **group expense splitting**, and **tourist safety SOS tools** in a glassmorphic dark UI.

## Live Demo

- **Web App:** https://precious-nougat-87fc82.netlify.app

## Key Features

- **Geospatial AI Route Optimizer & Interactive Map**
  - TSP Nearest-Neighbor stop ordering (`Haversine` distance) with `OSRM` road-snapped polylines on `Leaflet.js`.
  - Forward & reverse geocoding (`Nominatim`) — click anywhere on the map to generate a route.
  - Tourism POI discovery via `Overpass API` plus regional destination datasets (Jaipur, Delhi, Agra, Goa, Kerala, Varanasi, Jammu & Kashmir, Punjab/Amritsar).
  - **360° Panoramic Virtual Tour Explorer** modal for landmarks.
- **Luxury Hotel Booking Suite**
  - 4-view room photo gallery, Daylight / Sunset / Night mood lighting switcher, and embedded HTML5 HD video tour (`hotel_tour.mp4`).
  - Room tier selection, VIP add-ons, live promo code validation (`SAFAR10`, `ROUND2`, `SIH2026`), simulated UPI QR checkout, and QR e-vouchers.
- **Multi-Modal Transit Booking Hub**
  - Unified Flight & Indian Railways (IRCTC) search view.
  - Interactive **Lower Deck / Upper Sleeper bus seat grid** with Eco CO₂ savings indicators.
- **Voice-Enabled `SafarAI-GPT` Travel Assistant**
  - Web Speech API microphone input (Speech-to-Text) and Text-to-Speech message playback.
  - Direct in-chat action buttons (book room, view on map, generate route) and Wikipedia REST API lookups.
- **Smart Travel Utilities, Eco Analytics & Tourist Safety**
  - `Chart.js` cost breakdown, Group Expense Splitter with UPI QR settlement, Global Currency Converter, regional Phrasebook, AI Packing Checklist (with 7 kg cabin alert), Climate Radar, Eco-Travel Quiz & Green Certificate.
  - **1-Click PDF Trip Pass Export** (with QR code) and **WhatsApp itinerary sharing**.
  - **Tourism Safety & SOS Hub:** Helplines (`112`, `1363`, `102`), nearest hospital map routing, and downloadable safety pass.
- **Decoupled Backend APIs**
  - REST API servers available in both **Node.js / Express** (`server.js`) and **Python / Flask** (`server.py`).

## Tech Stack

- **Frontend:** HTML5, CSS3 (Glassmorphism), JavaScript (ES6+), Leaflet.js v1.9.4, Chart.js, Web Speech API, FontAwesome 6.4
- **Backend:** Node.js, Express.js v4.18, Python Flask, REST APIs, CORS, Morgan
- **APIs:** OSRM Routing API, OpenStreetMap Nominatim, Overpass POI API, Wikipedia REST API, QRServer API

## Project Structure

```text
safar_ai/
├── index.html                    # Main dashboard & booking/SOS/VR modals
├── style.css                     # Glassmorphic dark UI & animations
├── app.js                        # Map, routing, booking, chatbot & utilities logic
├── hotel_tour.mp4                # Embedded HD hotel suite walkthrough video
├── server.js                     # Node.js / Express REST API backend
├── server.py                     # Python / Flask REST API backend
├── package.json                  # Backend dependencies & scripts
├── README_FRONTEND.md            # Frontend architecture docs
├── README_BACKEND.md             # Backend API endpoint reference
├── presentation.html             # HTML hackathon presentation
├── generate_ppt.py               # PowerPoint generator script
└── SafarAI_SIH_Presentation.pptx # Pitch deck
```

## Quick Start

### Frontend
Open `index.html` with a local static server (required for microphone / Speech Recognition):
```bash
npx serve .
```

### Node.js Backend (`http://localhost:5000`)
```bash
npm install
npm start
```

### Python Flask Backend (`http://localhost:5000`)
```bash
pip install flask
python server.py
```

## Team

- **Developed by:** GOSWAMI TEAMS
- **License:** MIT
