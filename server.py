"""
SafarAI (TravelGenei AI) - Python Flask Production Backend API Server
Hackathon Round 2 Backend Engine
Team: GOSWAMI TEAMS
"""

import json
import math
import random
import time
from datetime import datetime
from flask import Flask, request, jsonify

app = Flask(__name__)

# Enable CORS for all routes
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# Database Mock
DESTINATION_DB = {
    "jaipur": {
        "name": "Jaipur",
        "coords": [26.9124, 75.7873],
        "weather": {"temp": "32°C", "desc": "Sunny & Warm"},
        "attractions": [
            {"id": "j1", "name": "Amber Palace", "coords": [26.9855, 75.8513], "cost": 500, "duration": "3 hrs"},
            {"id": "j2", "name": "Hawa Mahal", "coords": [26.9239, 75.8267], "cost": 200, "duration": "1 hr"},
            {"id": "j3", "name": "Jantar Mantar", "coords": [26.9248, 75.8245], "cost": 200, "duration": "1.5 hrs"}
        ],
        "hotels": [
            {"id": "h_j1", "name": "Jaipur Heritage Grand Palace", "rating": 4.9, "price": 4500},
            {"id": "h_j2", "name": "Rajputana Haveli Stays", "rating": 4.7, "price": 2800}
        ]
    }
}

BOOKING_STORE = {}
PROMO_CODES = {
    "SAFAR10": {"type": "percent", "value": 10},
    "ROUND2": {"type": "flat", "value": 500},
    "SIH2026": {"type": "flat", "value": 800}
}

def haversine(lat1, lon1, lat2, lon2):
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(R * c, 2)

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        "status": "ONLINE",
        "system": "SafarAI Python Flask Backend API Engine",
        "version": "2.5.0-SIH-ROUND2",
        "author": "GOSWAMI TEAMS",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/route/optimize', methods=['POST'])
def optimize_route():
    data = request.json or {}
    dest_name = data.get('destination', 'jaipur').lower()
    dest = DESTINATION_DB.get(dest_name, DESTINATION_DB['jaipur'])
    
    spots = dest['attractions']
    total_cost = sum(s['cost'] for s in spots)
    
    return jsonify({
        "success": True,
        "destination": dest['name'],
        "centerCoords": dest['coords'],
        "weather": dest['weather'],
        "itinerary": spots,
        "totalMonumentsCost": total_cost,
        "estimatedDistanceKm": 18.5
    })

@app.route('/api/hotels/book', methods=['POST'])
def book_hotel():
    data = request.json or {}
    hotel_name = data.get('hotelName', 'Luxury Heritage Stay')
    guest_name = data.get('guestName', 'Guest Traveler')
    nights = int(data.get('nights', 2))
    promo = data.get('promoCode', '').upper()
    
    base_price = 1200 * nights
    discount = 0
    if promo in PROMO_CODES:
        p = PROMO_CODES[promo]
        discount = int(base_price * 0.10) if p['type'] == 'percent' else p['value']
    
    total = max(500, base_price - discount)
    ref_id = f"TG-{random.randint(1000000, 9999999)}"
    
    record = {
        "refId": ref_id,
        "hotelName": hotel_name,
        "guestName": guest_name,
        "nights": nights,
        "totalCost": total,
        "status": "CONFIRMED"
    }
    BOOKING_STORE[ref_id] = record
    
    return jsonify({"success": True, "booking": record})

if __name__ == '__main__':
    print("=================================================")
    print("🚀 SafarAI Python Flask Backend Engine Running on Port 5000")
    print("=================================================")
    app.run(host='0.0.0.0', port=5000, debug=True)
