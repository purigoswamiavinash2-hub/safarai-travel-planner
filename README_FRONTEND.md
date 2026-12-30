# 🎨 SafarAI (TravelGenei AI) - Frontend Architecture & UI Documentation

## 🌟 Overview
The frontend of **SafarAI** is crafted using modern client-side technologies to deliver a **zero-latency, high-performance, glassmorphic dark-themed user interface** designed specifically for **Smart India Hackathon (SIH) 2026 - Round 2**.

---

## 💻 Tech Stack & UI Libraries
- **HTML5:** Semantic architecture, dashboard layouts, modal overlays, HTML5 video player, e-vouchers.
- **CSS3:** Glassmorphism (`backdrop-filter: blur(16px)`), CSS Grid/Flexbox, custom CSS variables, `@keyframes` ambient light pulses, gold/emerald gradient glows.
- **JavaScript (ES6+):** Client-side state engine, Leaflet map controller, dynamic DOM manipulation, real-time price calculator, promo code validator, QR generator integration.
- **Leaflet.js (v1.9.4):** Interactive map renderer, custom pulsing markers (`.custom-hotel-pin`), satellite/streets tile layers, OSRM polylines.
- **Chart.js:** Expense breakdown doughnut charts.
- **FontAwesome 6.4 & Google Fonts:** Plus Jakarta Sans typography & vector icons.

---

## 🧩 Core Frontend UI Components

### 1. 🗺️ Interactive Map & Route Planner Component (`#planner-tab`, `#map`)
- Real-time map rendering with centered satellite view.
- Snapped road path polylines connecting tourist attraction stops.
- Live click-to-plan reverse geocoding via Nominatim API.

### 2. 🏨 Luxury Hotel Booking Suite (`#hotel-booking-modal`)
- **4K HD Video Walkthrough Player:** Embedded local/CDN HTML5 player with cross-browser fallback (`hotel_tour.mp4`).
- **Multi-View Photo Gallery:** 4 clickable room views (*Master Suite*, *Lounge*, *Marble Bath*, *Rooftop Pool*).
- **Ambient Lighting Switcher:** Toggle Daylight (☀️), Sunset (🌆), and Romantic Night (🌙) room photo filters.
- **Visual Room Cards:** Standard Deluxe, Executive Balcony (+₹1,200), Presidential Villa (+₹3,500).
- **VIP Addons:** Welcome Champagne (+₹350), Candlelight Terrace Setup (+₹750), Airport Cab (+₹450).
- **Live Promo Coupon Engine:** `SAFAR10` (10% off), `ROUND2` (₹500 off), `SIH2026` (₹800 off).

### 3. 🎟️ Digital E-Voucher Ticket (`#ticket-success-modal`)
- Auto-generated booking ticket featuring Reference ID (`TG-XXXXXXX`), Primary Guest Name, Dates, Paid Amount, and Dynamic QR Code.
- One-click **Print / PDF Download** and **WhatsApp Direct Sharing**.

### 4. 🤖 SafarAI-GPT Chatbot & Voice Assistant (`#chatbot-overlay`)
- Interactive travel advisor with quick action prompts.
- Web Speech API voice synthesis & speech-to-text recognition visualizer.

### 5. 🧳 AI Luggage & Eco Carbon Footprint Calculators (`#packing-tab`)
- Dynamic cabin bag weight estimator with 7kg excess alert.
- CO2 emission savings calculator vs private car travel.

---

## 📁 Frontend File Structure
```text
PROJECT OF TRAVELGENEI AI/
├── index.html            # Main Semantic HTML Markup & Modal Templates
├── style.css             # Glassmorphic Styling & Keyframe Animations
├── app.js                # Frontend Controller, Map & Booking Logic
├── hotel_tour.mp4        # Real 4K Hotel Walkthrough Video Asset
├── README_FRONTEND.md    # Complete Frontend Architecture Document
└── FRONTEND OF PROJECT.txt # Quick Frontend Overview for Judges
```

---

## 👨‍💻 Team Info
- **Project:** SafarAI (TravelGenei AI)
- **Team Name:** GOSWAMI TEAMS
- **Event:** Smart India Hackathon (SIH) 2026 - Round 2 Submission
