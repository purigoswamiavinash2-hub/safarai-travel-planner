/**
 * SafarAI (TravelGenei AI) - Smart Travel Optimizer & Booking Backend API
 * Hackathon Round 2 Production Backend Engine
 * Stack: Node.js / Express.js / RESTful API / OSRM & OpenStreetMap Integration
 * Team: GOSWAMI TEAMS
 */

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const http = require('http');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// ==========================================
// 1. IN-MEMORY DATABASE & KNOWLEDGE BASE
// ==========================================

const destinationDatabase = {
    jaipur: {
        name: "Jaipur",
        coords: [26.9124, 75.7873],
        weather: { temp: "32°C", desc: "Sunny & Warm" },
        attractions: [
            { id: "j1", name: "Amber Palace", coords: [26.9855, 75.8513], cost: 500, duration: "3 hrs", tag: "history", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300" },
            { id: "j2", name: "Hawa Mahal", coords: [26.9239, 75.8267], cost: 200, duration: "1 hr", tag: "history", img: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=300" },
            { id: "j3", name: "Jantar Mantar", coords: [26.9248, 75.8245], cost: 200, duration: "1.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=300" },
            { id: "j4", name: "City Palace", coords: [26.9258, 75.8237], cost: 700, duration: "2 hrs", tag: "history", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300" },
            { id: "j5", name: "Nahargarh Fort", coords: [26.9373, 75.8155], cost: 300, duration: "2.5 hrs", tag: "viewpoint", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300" }
        ],
        hotels: [
            { id: "h_j1", name: "Jaipur Heritage Grand Palace", type: "5-Star Luxury Resort", rating: 4.9, pricePerNight: 4500, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", distFromCenterKm: 1.2 },
            { id: "h_j2", name: "Rajputana Haveli Stays", type: "Boutique Heritage Hotel", rating: 4.7, pricePerNight: 2800, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400", distFromCenterKm: 2.1 },
            { id: "h_j3", name: "Pink City Eco Residency", type: "Budget Homestay", rating: 4.5, pricePerNight: 1400, img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400", distFromCenterKm: 0.8 }
        ]
    },
    agra: {
        name: "Agra",
        coords: [27.1767, 78.0081],
        weather: { temp: "30°C", desc: "Clear Sky" },
        attractions: [
            { id: "a1", name: "Taj Mahal", coords: [27.1751, 78.0421], cost: 1100, duration: "3 hrs", tag: "monument", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300" },
            { id: "a2", name: "Agra Fort", coords: [27.1795, 78.0211], cost: 600, duration: "2 hrs", tag: "history", img: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=300" },
            { id: "a3", name: "Mehtab Bagh", coords: [27.1799, 78.0421], cost: 300, duration: "1.5 hrs", tag: "viewpoint", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300" }
        ],
        hotels: [
            { id: "h_a1", name: "Taj View Luxury Villas", type: "5-Star Palace Stay", rating: 4.9, pricePerNight: 5200, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", distFromCenterKm: 0.9 },
            { id: "h_a2", name: "Yamuna River Front Suites", type: "Executive Suite Hotel", rating: 4.6, pricePerNight: 3200, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400", distFromCenterKm: 1.5 }
        ]
    },
    delhi: {
        name: "Delhi",
        coords: [28.6139, 77.2090],
        weather: { temp: "34°C", desc: "Hazy Sunshine" },
        attractions: [
            { id: "d1", name: "Qutub Minar", coords: [28.5244, 77.1855], cost: 500, duration: "2 hrs", tag: "monument", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300" },
            { id: "d2", name: "India Gate", coords: [28.6129, 77.2295], cost: 0, duration: "1 hr", tag: "monument", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300" },
            { id: "d3", name: "Red Fort", coords: [28.6562, 77.2410], cost: 600, duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300" }
        ],
        hotels: [
            { id: "h_d1", name: "The Imperial Capital Hotel", type: "5-Star Business Luxury", rating: 4.8, pricePerNight: 4800, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400", distFromCenterKm: 1.0 }
        ]
    }
};

// In-Memory Storage for Active Bookings & Tickets
const bookingStore = new Map();
const busBookingStore = new Map();

// Valid Promo Codes Engine
const promoDatabase = {
    "SAFAR10": { type: "percent", value: 10, desc: "10% Instant Discount on Total Stay" },
    "ROUND2": { type: "flat", value: 500, desc: "₹500 Hackathon Special Discount" },
    "SIH2026": { type: "flat", value: 800, desc: "₹800 VIP Pass Discount" }
};

// ==========================================
// 2. HELPER MATHEMATICAL & ROUTING UTILITIES
// ==========================================

// Haversine distance formula between two GPS coordinates (in km)
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of Earth in KM
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(2));
}

// Generate unique booking reference ID
function generateRefId(prefix = 'TG') {
    const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
    return `${prefix}-${randomDigits}`;
}

// Fetch OSRM Snapped Road Coordinates Proxy
function fetchOSRMRouteGeometry(coordsList) {
    return new Promise((resolve) => {
        if (!coordsList || coordsList.length < 2) {
            return resolve(coordsList);
        }
        const formattedCoords = coordsList.map(c => `${c[1]},${c[0]}`).join(';');
        const osrmUrl = `http://router.project-osrm.org/route/v1/driving/${formattedCoords}?overview=full&geometries=geojson`;

        http.get(osrmUrl, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    if (parsed.routes && parsed.routes[0] && parsed.routes[0].geometry) {
                        // OSRM returns [lon, lat], reverse to [lat, lon]
                        const roadPath = parsed.routes[0].geometry.coordinates.map(pt => [pt[1], pt[0]]);
                        return resolve(roadPath);
                    }
                    resolve(coordsList);
                } catch (e) {
                    resolve(coordsList);
                }
            });
        }).on('error', () => {
            resolve(coordsList);
        });
    });
}

// ==========================================
// 3. API ENDPOINTS
// ==========================================

// Server Health Check & API Status
app.get('/api/health', (req, res) => {
    res.json({
        status: "ONLINE",
        system: "SafarAI (TravelGenei AI) Backend API Engine",
        version: "2.5.0-SIH-ROUND2",
        author: "GOSWAMI TEAMS",
        timestamp: new Date().toISOString(),
        activeRoutes: [
            "POST /api/route/optimize",
            "GET  /api/hotels/search",
            "POST /api/hotels/book",
            "GET  /api/hotels/voucher/:refId",
            "GET  /api/buses/search",
            "POST /api/buses/book",
            "POST /api/chat/assistant",
            "POST /api/luggage/calculate",
            "POST /api/eco/calculate"
        ]
    });
});

app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; padding: 40px; background: #0f172a; color: white; min-height: 100vh;">
            <h1 style="color: #10b981;">🚀 SafarAI - Backend API Server is Running!</h1>
            <p style="color: #94a3b8;">Smart AI Route Optimizer & Travel Suite API Engine (SIH Hackathon Round 2)</p>
            <hr style="border: 1px solid rgba(255,255,255,0.1); margin: 20px 0;">
            <h3>API Status: <span style="color: #10b981;">ACTIVE (PORT ${PORT})</span></h3>
            <p>Visit <a href="/api/health" style="color: #38bdf8;">/api/health</a> for complete system diagnostics.</p>
        </div>
    `);
});

// ------------------------------------------
// ROUTE OPTIMIZATION ENGINE API
// ------------------------------------------
app.post('/api/route/optimize', async (req, res) => {
    try {
        const { destination, days = 2, budget = 'medium', interests = [] } = req.body;
        const key = (destination || 'jaipur').toLowerCase().trim();
        
        const destData = destinationDatabase[key] || destinationDatabase.jaipur;
        let selectedAttractions = [...destData.attractions];

        // Apply TSP Nearest-Neighbor sorting based on start coordinates
        const startPoint = destData.coords;
        let unvisited = [...selectedAttractions];
        let currentPos = startPoint;
        let optimizedPath = [];

        while (unvisited.length > 0) {
            unvisited.sort((a, b) => {
                const distA = calculateHaversineDistance(currentPos[0], currentPos[1], a.coords[0], a.coords[1]);
                const distB = calculateHaversineDistance(currentPos[0], currentPos[1], b.coords[0], b.coords[1]);
                return distA - distB;
            });

            const nextStop = unvisited.shift();
            optimizedPath.push(nextStop);
            currentPos = nextStop.coords;
        }

        // Fetch OSRM Road Geometry for realistic line plotting
        const stopCoords = [startPoint, ...optimizedPath.map(s => s.coords)];
        const snappedRoadCoords = await fetchOSRMRouteGeometry(stopCoords);

        // Calculate Totals
        const totalMonumentsCost = optimizedPath.reduce((sum, spot) => sum + spot.cost, 0);
        const totalDistanceKm = calculateHaversineDistance(startPoint[0], startPoint[1], currentPos[0], currentPos[1]);

        res.json({
            success: true,
            destination: destData.name,
            centerCoords: destData.coords,
            weather: destData.weather,
            days: parseInt(days),
            totalSpots: optimizedPath.length,
            totalMonumentsCost: totalMonumentsCost,
            estimatedDistanceKm: totalDistanceKm,
            itinerary: optimizedPath,
            roadPathCoordinates: snappedRoadCoords,
            hotels: destData.hotels
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ------------------------------------------
// HOTEL BOOKING & MEDIA API
// ------------------------------------------

// Search Hotels
app.get('/api/hotels/search', (req, res) => {
    const { city = 'jaipur' } = req.query;
    const dest = destinationDatabase[city.toLowerCase()] || destinationDatabase.jaipur;
    res.json({
        success: true,
        city: dest.name,
        count: dest.hotels.length,
        hotels: dest.hotels
    });
});

// Validate Promo Code
app.post('/api/hotels/promo/apply', (req, res) => {
    const { code, subtotal = 2400 } = req.body;
    const cleanCode = (code || '').trim().toUpperCase();

    if (!cleanCode || !promoDatabase[cleanCode]) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired promo code. Try SAFAR10, ROUND2, or SIH2026."
        });
    }

    const promo = promoDatabase[cleanCode];
    let discount = 0;
    if (promo.type === 'percent') {
        discount = Math.round((subtotal * promo.value) / 100);
    } else {
        discount = promo.value;
    }

    res.json({
        success: true,
        code: cleanCode,
        discountAmount: discount,
        description: promo.desc
    });
});

// Create Hotel Reservation
app.post('/api/hotels/book', (req, res) => {
    try {
        const {
            hotelName,
            roomType = 'standard',
            checkinDate,
            nights = 2,
            guests = 2,
            guestName,
            guestPhone,
            guestEmail,
            promoCode,
            addons = {}
        } = req.body;

        if (!hotelName || !guestName) {
            return res.status(400).json({ success: false, message: "Hotel name and guest name are required." });
        }

        // Room Multipliers
        let roomMultiplier = 0;
        let roomTitle = "Standard Deluxe Room";
        if (roomType === 'deluxe') { roomMultiplier = 1200; roomTitle = "Executive Balcony Suite"; }
        else if (roomType === 'luxury') { roomMultiplier = 3500; roomTitle = "Presidential Luxury Villa"; }

        const baseRatePerNight = 1200;
        const staySubtotal = (baseRatePerNight + roomMultiplier) * parseInt(nights);

        // Addon costs
        let addonCost = 0;
        if (addons.airportCab) addonCost += 450;
        if (addons.champagne) addonCost += 350;
        if (addons.candlelight) addonCost += 750;

        // Promo evaluation
        let discount = 0;
        const cleanPromo = (promoCode || '').trim().toUpperCase();
        if (promoDatabase[cleanPromo]) {
            const p = promoDatabase[cleanPromo];
            discount = p.type === 'percent' ? Math.round((staySubtotal * p.value) / 100) : p.value;
        }

        const finalTotalCost = Math.max(500, staySubtotal + addonCost - discount);
        const refId = generateRefId('TG');

        const bookingPayload = {
            refId: refId,
            hotelName: hotelName,
            roomType: roomTitle,
            checkinDate: checkinDate || new Date().toISOString().split('T')[0],
            nights: parseInt(nights),
            guests: parseInt(guests),
            guestName: guestName,
            guestPhone: guestPhone || "N/A",
            guestEmail: guestEmail || "N/A",
            addons: addons,
            subtotal: staySubtotal,
            discount: discount,
            finalTotalCost: finalTotalCost,
            status: "CONFIRMED",
            qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=VOUCHER:${refId}|GUEST:${encodeURIComponent(guestName)}|HOTEL:${encodeURIComponent(hotelName)}|TOTAL:₹${finalTotalCost}`,
            createdAt: new Date().toISOString()
        };

        bookingStore.set(refId, bookingPayload);

        res.json({
            success: true,
            message: "Reservation authorized and voucher generated successfully!",
            booking: bookingPayload
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Fetch Voucher Ticket Details
app.get('/api/hotels/voucher/:refId', (req, res) => {
    const { refId } = req.params;
    if (!bookingStore.has(refId)) {
        return res.status(404).json({ success: false, message: "Booking voucher reference not found." });
    }
    res.json({ success: true, voucher: bookingStore.get(refId) });
});

// ------------------------------------------
// BUS TRANSIT BOOKING API
// ------------------------------------------
app.get('/api/buses/search', (req, res) => {
    res.json({
        success: true,
        route: "Delhi -> Jaipur Intercity Express",
        buses: [
            { id: "b1", name: "SafarAI Volvo AC Sleeper", fare: 650, departure: "06:00 AM", duration: "5.5 hrs", availableSeats: 18 },
            { id: "b2", name: "Royal Rajasthan Gold Class Bus", fare: 850, departure: "09:30 AM", duration: "5 hrs", availableSeats: 12 }
        ]
    });
});

app.post('/api/buses/book', (req, res) => {
    const { busName, seats = [], passengerName } = req.body;
    if (!busName || seats.length === 0) {
        return res.status(400).json({ success: false, message: "Bus name and selected seats are required." });
    }

    const farePerSeat = 650;
    const totalFare = seats.length * farePerSeat;
    const refId = generateRefId('BUS');

    const busTicketPayload = {
        refId: refId,
        busName: busName,
        seats: seats,
        passengerName: passengerName || "Traveler",
        totalFare: totalFare,
        status: "CONFIRMED",
        createdAt: new Date().toISOString()
    };

    busBookingStore.set(refId, busTicketPayload);

    res.json({
        success: true,
        ticket: busTicketPayload
    });
});

// ------------------------------------------
// AI ASSISTANT / CHATBOT ENGINE API
// ------------------------------------------
app.post('/api/chat/assistant', (req, res) => {
    const { message = '', destination = 'Jaipur' } = req.body;
    const query = message.toLowerCase();

    let reply = `SafarAI Assistant: I can help you plan your travel in ${destination}. You can optimize routes, book verified hotels with video walkthroughs, select bus seats, or check weather updates!`;

    if (query.includes('hotel') || query.includes('stay') || query.includes('room')) {
        reply = `🏨 For ${destination}, I recommend **5-Star Heritage Stays** located within 1.2 km of top attractions. You can watch our 4K HD Video Walkthrough, inspect room photos, and apply code **SAFAR10** for 10% off!`;
    } else if (query.includes('food') || query.includes('eat') || query.includes('dish')) {
        reply = `🍽️ In ${destination}, don't miss local authentic dishes like Dal Baati Churma, Pyaaz Kachori, and Ghevar at heritage food quarters!`;
    } else if (query.includes('coupon') || query.includes('discount')) {
        reply = `🏷️ Active Hackathon Promo Coupons: \n• **SAFAR10**: 10% Off Total Stay \n• **ROUND2**: Flat ₹500 Off \n• **SIH2026**: VIP Flat ₹800 Off!`;
    }

    res.json({
        success: true,
        response: reply,
        suggestedActions: ["View Live Map", "Watch 4K Video Tour", "Apply Coupon SAFAR10"]
    });
});

// ------------------------------------------
// LUGGAGE & ECO AI COMPUTATION API
// ------------------------------------------
app.post('/api/luggage/calculate', (req, res) => {
    const { bagsCount = 1, checkedItemsCount = 6 } = req.body;
    const estimatedWeightKg = parseFloat(((checkedItemsCount * 0.45) + (bagsCount * 2.2)).toFixed(1));
    const isExceeded = estimatedWeightKg > 7.0;

    res.json({
        success: true,
        estimatedWeightKg: estimatedWeightKg,
        maxCarryOnLimitKg: 7.0,
        isExceeded: isExceeded,
        alertMessage: isExceeded ? "⚠️ Luggage exceeds 7kg cabin allowance. Consider checking in one bag." : "✅ Luggage is within free cabin weight limits."
    });
});

app.post('/api/eco/calculate', (req, res) => {
    const { distanceKm = 280, mode = 'bus' } = req.body;
    const carEmissionsCo2 = distanceKm * 0.170; // 170g/km
    const busEmissionsCo2 = distanceKm * 0.045; // 45g/km
    const co2SavedKg = parseFloat((carEmissionsCo2 - busEmissionsCo2).toFixed(2));

    res.json({
        success: true,
        distanceKm: distanceKm,
        co2SavedKg: co2SavedKg,
        greenPointsEarned: Math.round(co2SavedKg * 10),
        certificateTitle: "Green Traveler Eco Badge"
    });
});

// ==========================================
// 4. GLOBAL ERROR HANDLER & SERVER START
// ==========================================
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Endpoint not found on SafarAI Backend Server." });
});

app.use((err, req, res, next) => {
    console.error("Backend Exception:", err.stack);
    res.status(500).json({ success: false, error: "Internal Server Error" });
});

app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 SafarAI (TravelGenei AI) Backend API Server Started`);
    console.log(`📡 Listening on: http://localhost:${PORT}`);
    console.log(`🏆 SIH Hackathon Round 2 Production Mode Active`);
    console.log(`=================================================`);
});
