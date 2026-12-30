# 🛠️ SafarAI (TravelGenei AI) - Backend Architecture & API Documentation

## 🌟 Overview
**SafarAI** is powered by a high-performance, decoupled **Node.js / Express RESTful API Backend**. It orchestrates route optimization using Traveling Salesperson Problem (TSP) algorithms, integrates with OpenSource Routing Machine (OSRM) for road snapping, manages luxury hotel suite reservations with promo codes, processes bus ticketing, and powers AI travel advisory chat responses.

---

## 🏗️ Backend Tech Stack
- **Server Runtime:** Node.js (v16+)
- **Web Framework:** Express.js (v4.18)
- **Middleware:** CORS, Morgan, Body-Parser
- **Geospatial & Routing Engines:** 
  - OSRM (Open Source Routing Machine) Engine
  - Nominatim Reverse Geocoding API (OpenStreetMap)
  - Haversine Distance Calculation Engine
- **Mock DB & Voucher Engine:** In-memory collection maps with dynamic QR code generators.

---

## ⚡ Quick Start Guide (How to Run Backend)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Backend Server
```bash
npm start
```
The server will start on `http://localhost:5000` with the following output:
```text
=================================================
🚀 SafarAI (TravelGenei AI) Backend API Server Started
📡 Listening on: http://localhost:5000
🏆 SIH Hackathon Round 2 Production Mode Active
=================================================
```

---

## 📡 Complete REST API Route Reference

### 1. Health & Status
- **GET `/api/health`**
  - Returns backend server status, active API list, and timestamp.

---

### 2. AI Route Optimizer Engine
- **POST `/api/route/optimize`**
  - **Payload:**
    ```json
    {
      "destination": "Jaipur",
      "days": 2,
      "budget": "medium",
      "interests": ["history", "viewpoint"]
    }
    ```
  - **Response:**
    - Snapped road coordinates, TSP sorted itinerary, monument costs, and total distance in KM.

---

### 3. Verified Hotel & Stays Booking Engine
- **GET `/api/hotels/search?city=jaipur`**
  - Returns verified 5-Star stays and homestays.

- **POST `/api/hotels/promo/apply`**
  - **Payload:** `{ "code": "SAFAR10", "subtotal": 2400 }`
  - Validates coupons (`SAFAR10`, `ROUND2`, `SIH2026`).

- **POST `/api/hotels/book`**
  - **Payload:**
    ```json
    {
      "hotelName": "Jaipur Heritage Grand Palace",
      "roomType": "deluxe",
      "checkinDate": "2026-09-16",
      "nights": 2,
      "guests": 2,
      "guestName": "Ramesh Sharma",
      "guestPhone": "+91 98765 43210",
      "promoCode": "SAFAR10",
      "addons": {
        "airportCab": true,
        "champagne": true
      }
    }
    ```
  - **Response:** Generates booking reference ID (`TG-XXXXXXX`), voucher summary, and dynamic QR Code URI.

- **GET `/api/hotels/voucher/:refId`**
  - Retrieves saved e-voucher ticket details by reference ID.

---

### 4. Interactive Bus Seat Booking Engine
- **GET `/api/buses/search`** & **POST `/api/buses/book`**
  - Manages seat grid selection and bus pass issuance.

---

### 5. AI Chatbot & Luggage / Eco Computing APIs
- **POST `/api/chat/assistant`**: Travel advisory chatbot backend.
- **POST `/api/luggage/calculate`**: Baggage weight & cabin allowance calculator.
- **POST `/api/eco/calculate`**: CO2 carbon savings & Eco Badge points engine.

---

## 👨‍💻 Team Info
- **Project:** SafarAI (TravelGenei AI)
- **Team Name:** GOSWAMI TEAMS
- **Event:** Smart India Hackathon (SIH) 2026 - Round 2 Submission
