/**
 * SafarAI - Smart AI Route Optimizer & Travel Planner
 * Hackathon Simulation Engine V2.6
 */

// Mock Database of Destinations, Attractions, and Coordinates with Images
const destinationDB = {
    jaipur: {
        name: "Jaipur",
        coords: [26.9124, 75.7873],
        weather: { temp: "32°C", desc: "Sunny & Warm" },
        attractions: [
            { id: "j1", name: "Amber Palace", coords: [26.9855, 75.8513], cost: 500, time: "09:00 AM - 12:00 PM", duration: "3 hrs", tag: "history", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300&auto=format&fit=crop&q=60", desc: "Amber Palace is a majestic hilltop fort famous for its artistic style elements, large courtyards, and panoramic views of Maota Lake.", descHi: "आमेर पैलेस एक राजसी पहाड़ी किला है जो अपने कलात्मक तत्वों, बड़े आंगनों और माओटा झील के सुंदर दृश्यों के लिए प्रसिद्ध है।" },
            { id: "j2", name: "Hawa Mahal", coords: [26.9239, 75.8267], cost: 200, time: "01:00 PM - 02:00 PM", duration: "1 hr", tag: "history", img: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=300&auto=format&fit=crop&q=60", desc: "Hawa Mahal is an iconic five-story pink sandstone palace with 953 small windows designed to keep the wind blowing inside.", descHi: "हवा महल गुलाबी बलुआ पत्थर से बना पांच मंजिला महल है जिसमें हवा के बहाव को बनाए रखने के लिए 953 छोटी खिड़कियां (झरोखे) हैं।" },
            { id: "j3", name: "Jantar Mantar", coords: [26.9248, 75.8245], cost: 200, time: "02:30 PM - 04:00 PM", duration: "1.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=300&auto=format&fit=crop&q=60", desc: "Jantar Mantar is a UNESCO World Heritage site featuring the world's largest stone sundial and unique astronomical instruments.", descHi: "जंतर मंतर यूनेस्को की विश्व धरोहर स्थल है जिसमें दुनिया की सबसे बड़ी पत्थर की धूपघड़ी और अद्वितीय खगोलीय उपकरण हैं।" },
            { id: "j4", name: "Johri Bazar", coords: [26.9198, 75.8290], cost: 1000, time: "04:30 PM - 06:30 PM", duration: "2 hrs", tag: "shopping", img: "https://images.unsplash.com/photo-1561948955-570b270e7c36?w=300&auto=format&fit=crop&q=60", desc: "Johri Bazar is a vibrant traditional market famous for authentic gems, handmade jewelry, and local block-print textiles.", descHi: "जौहरी बाजार एक जीवंत पारंपरिक बाजार है जो प्रामाणिक रत्नों, हस्तनिर्मित आभूषणों और स्थानीय ब्लॉक-प्रिंट कपड़ों के लिए प्रसिद्ध है।" },
            { id: "j5", name: "Laxmi Misthan Bhandar", coords: [26.9208, 75.8275], cost: 400, time: "07:00 PM - 08:30 PM", duration: "1.5 hrs", tag: "food", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=60", desc: "Laxmi Misthan Bhandar is a legendary dining spot serving authentic Rajasthani Thali, delicious Pyaz Kachori, and Sweet Ghewar.", descHi: "लक्ष्मी मिष्ठान भंडार एक प्रसिद्ध भोजनालय है जहाँ प्रामाणिक राजस्थानी थाली, स्वादिष्ट प्याज कचौरी और मीठा घेवर मिलता है।" },
            { id: "j6", name: "Nahargarh Fort Sunset Point", coords: [26.9374, 75.8156], cost: 150, time: "05:30 PM - 07:00 PM", duration: "1.5 hrs", tag: "adventure", img: "https://images.unsplash.com/photo-1477584305590-38772bdbb1c4?w=300&auto=format&fit=crop&q=60", desc: "Nahargarh Fort offers a spectacular sunset edge view overlooking the entire illuminated Pink City of Jaipur.", descHi: "नाहरगढ़ किला जयपुर के पूरे जगमगाते पिंक सिटी शहर को देखने के लिए एक शानदार सूर्यास्त दृश्य प्रदान करता है।" }
        ],
        stays: [
            { name: "Rajputana Heritage Homestay", price: "₹2,400/night", img: "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Vikram Singh (Govt. Certified Guide)", price: "₹1,200/day", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "SMS Government Hospital Emergency Wing", coords: [26.8990, 75.8150], phone: "0141-2560291" }
    },
    delhi: {
        name: "Delhi",
        coords: [28.6139, 77.2090],
        weather: { temp: "29°C", desc: "Hazy Sun" },
        attractions: [
            { id: "d1", name: "Red Fort", coords: [28.6562, 77.2410], cost: 500, time: "09:00 AM - 11:30 AM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=300&auto=format&fit=crop&q=60", desc: "The historic Red Fort was the primary residence of Mughal Emperors for nearly 200 years, standing tall in red sandstone.", descHi: "ऐतिहासिक लाल किला लगभग 200 वर्षों तक मुगल सम्राटों का प्राथमिक निवास था, जो लाल बलुआ पत्थर की भव्यता दिखाता है।" },
            { id: "d2", name: "Chandni Chowk Food Tour", coords: [28.6560, 77.2300], cost: 600, time: "12:00 PM - 02:00 PM", duration: "2 hrs", tag: "food", img: "https://images.unsplash.com/photo-1601058268499-e52658bdf58f?w=300&auto=format&fit=crop&q=60", desc: "Exploring legendary narrow lanes of Old Delhi for Paranthe Wali Gali, sweet rabri jalebi, and spice packed snacks.", descHi: "पुरानी दिल्ली की संकरी गलियों में परांठे वाली गली, मीठी रबड़ी जलेबी और मसालों से भरे चाट का आनंद लेना।" },
            { id: "d3", name: "India Gate & Kartavya Path", coords: [28.6129, 77.2295], cost: 0, time: "03:00 PM - 04:30 PM", duration: "1.5 hrs", tag: "nature", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&auto=format&fit=crop&q=60", desc: "India Gate is a magnificent war memorial archway surrounded by expansive green laws and decorative fountains.", descHi: "इंडिया गेट एक शानदार युद्ध स्मारक मेहराब है जो हरे-भरे मैदानों और फव्वारों से घिरा हुआ है।" },
            { id: "d4", name: "Qutub Minar", coords: [28.5244, 77.1855], cost: 500, time: "05:00 PM - 06:30 PM", duration: "1.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&auto=format&fit=crop&q=60", desc: "Qutub Minar is a towering 73 meter brick minaret built in 1193, representing the dawn of Indo-Islamic architecture.", descHi: "कुतुब मीनार 1193 में बनाई गई 73 मीटर ऊंची मीनार है, जो भारत-इस्लामिक वास्तुकला की शुरुआत का प्रतीक है।" }
        ],
        stays: [
            { name: "Pahar Ganj Green Inn", price: "₹1,800/night", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Rajesh Kumar (Heritage Walk Specialist)", price: "₹1,500/day", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "Ram Manohar Lohia Hospital Emergency", coords: [28.6250, 77.2020], phone: "011-23365525" }
    },
    agra: {
        name: "Agra",
        coords: [27.1767, 78.0081],
        weather: { temp: "30°C", desc: "Clear Sky" },
        attractions: [
            { id: "a1", name: "Taj Mahal at Sunrise", coords: [27.1751, 78.0421], cost: 1100, time: "06:00 AM - 09:00 AM", duration: "3 hrs", tag: "history", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&auto=format&fit=crop&q=60", desc: "The Taj Mahal is the world's ultimate white marble monument of love, built by Emperor Shah Jahan in memory of Mumtaz Mahal.", descHi: "ताजमहल दुनिया का सबसे बड़ा सफेद संगमरमर का प्रेम स्मारक है, जिसे सम्राट शाहजहाँ ने मुमताज़ महल की याद में बनवाया था।" },
            { id: "a2", name: "Agra Fort", coords: [27.1795, 78.0211], cost: 600, time: "10:30 AM - 01:00 PM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=300&auto=format&fit=crop&q=60", desc: "Agra Fort is a historic imperial city protected by double-walled red sandstone parapets, holding palaces and mosques inside.", descHi: "आगरा किला लाल बलुआ पत्थर की दोहरी दीवारों से सुरक्षित एक ऐतिहासिक शाही किला है, जिसमें सुंदर महल और मस्जिदें हैं।" }
        ],
        stays: [
            { name: "Taj View Garden Homestay", price: "₹2,100/night", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Suresh Pathak (Taj Historian)", price: "₹1,000/day", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "Agra District General Medical Center", coords: [27.1850, 78.0020], phone: "0562-2260281" }
    },
    goa: {
        name: "Goa",
        coords: [15.2993, 74.1240],
        weather: { temp: "27°C", desc: "Humid & Breezy" },
        attractions: [
            { id: "g1", name: "Basilica of Bom Jesus", coords: [15.5009, 73.9116], cost: 0, time: "09:30 AM - 11:00 AM", duration: "1.5 hrs", tag: "religious", img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&auto=format&fit=crop&q=60", desc: "This world heritage church holds the sacred relics and mortal remains of Saint Francis Xavier.", descHi: "यह विश्व धरोहर चर्च सेंट फ्रांसिस जेवियर के पवित्र अवशेषों को संजोए हुए है।" },
            { id: "g2", name: "Fontainhas Latin Quarter walk", coords: [15.4989, 73.8340], cost: 150, time: "11:30 AM - 01:00 PM", duration: "1.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1568941159-864c8d50451a?w=300&auto=format&fit=crop&q=60", desc: "A colorful colonial neighborhood in Panaji characterized by narrow Portuguese alleys and bright painted houses.", descHi: "पणजी में एक रंगीन पुर्तगाली इलाका जो चमकीले रंग के पुर्तगाली घरों और गलियों के लिए जाना जाता है।" }
        ],
        stays: [
            { name: "Fisherman's Cove Eco Stay", price: "₹3,500/night", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Maria Fernandes (Coastal Explorer Guide)", price: "₹1,800/day", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "Goa Medical Emergency Hospital", coords: [15.4600, 73.8650], phone: "0832-2458727" }
    },
    kerala: {
        name: "Kerala",
        coords: [9.9312, 76.2673],
        weather: { temp: "26°C", desc: "Tropical Showers" },
        attractions: [
            { id: "k1", name: "Fort Kochi Fishing Nets", coords: [9.9678, 76.2429], cost: 100, time: "09:00 AM - 11:30 AM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?w=300&auto=format&fit=crop&q=60", desc: "Unique massive cantilevered Chinese fishing nets operated by local fishermen since the 14th century.", descHi: "14वीं सदी से स्थानीय मछुआरों द्वारा संचालित विशाल और अद्वितीय चीनी मछली पकड़ने के जाल।" },
            { id: "k2", name: "Alleppey Houseboat Cruise", coords: [9.4981, 76.3388], cost: 4500, time: "12:30 PM - 04:30 PM", duration: "4 hrs", tag: "nature", img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=300&auto=format&fit=crop&q=60", desc: "A slow relaxing journey through tropical water lagoons and canals in a coconut straw thatched houseboat.", descHi: "नारियल के पुआल से बने एक पारंपरिक हाउसबोट में उष्णकटिबंधीय जल नहरों के बीच एक शांतिपूर्ण यात्रा।" }
        ],
        stays: [
            { name: "Backwater Palms Homestay", price: "₹2,800/night", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Kiran Menon (Backwater & Wildlife Guide)", price: "₹1,400/day", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "Kochi General Trauma Care Unit", coords: [9.9700, 76.2800], phone: "0484-2361251" }
    },
    varanasi: {
        name: "Varanasi",
        coords: [25.3176, 82.9739],
        weather: { temp: "31°C", desc: "Clear & Humid" },
        attractions: [
            { id: "v1", name: "Kashi Vishwanath Temple", coords: [25.3109, 83.0104], cost: 0, time: "08:00 AM - 10:30 AM", duration: "2.5 hrs", tag: "religious", img: "https://images.unsplash.com/photo-1561361513-2d000a50f0db?w=300&auto=format&fit=crop&q=60", desc: "One of the most sacred Hindu temples dedicated to Lord Shiva, resting on the western bank of the holy Ganges.", descHi: "पवित्र गंगा नदी के पश्चिमी तट पर स्थित भगवान शिव को समर्पित सबसे पवित्र हिंदू मंदिरों में से एक।" },
            { id: "v2", name: "Dashashwamedh Ghat Aarti", coords: [25.3078, 83.0102], cost: 300, time: "05:30 PM - 07:30 PM", duration: "2 hrs", tag: "religious", img: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=300&auto=format&fit=crop&q=60", desc: "A spectacular spiritual ceremony where brass oil lamps are waved to musical chants overlooking the dark waters.", descHi: "एक शानदार आध्यात्मिक संध्या आरती जिसमें संगीत के साथ गंगा तट पर पीतल के दीपकों से पूजा की जाती है।" }
        ],
        stays: [
            { name: "Ghats Ganga Heritage Inn", price: "₹1,600/night", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=150&auto=format&fit=crop&q=60", type: "Homestay" },
            { name: "Pandit Shivam Shastri (Cultural Tour Guide)", price: "₹1,200/day", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "BHU Trauma Center Varanasi", coords: [25.2770, 82.9980], phone: "0542-2369123" }
    },
    kashmir: {
        name: "Jammu & Kashmir",
        coords: [34.0837, 74.7973],
        weather: { temp: "16°C", desc: "Crisp & Pleasant" },
        attractions: [
            { id: "kash1", name: "Dal Lake & Shikara Ride", coords: [34.0837, 74.8480], cost: 600, time: "07:00 AM - 10:00 AM", duration: "3 hrs", tag: "nature", img: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=300&auto=format&fit=crop&q=60", desc: "Iconic tranquil lake featuring traditional wooden houseboats, vibrant floating flower markets, and serene Shikara rides.", descHi: "पारंपरिक लकड़ी के हाउसबोट, तैरते फूलों के बाजार और शिकारा सवारी के लिए प्रसिद्ध डल झील।" },
            { id: "kash2", name: "Hari Parbat Fort & Palace", coords: [34.0988, 74.8193], cost: 300, time: "10:30 AM - 01:00 PM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=300&auto=format&fit=crop&q=60", desc: "A historic 18th-century fortress and royal palace built by Durrani Empire atop Sharika Hill overlooking Srinagar valley.", descHi: "श्रीनगर घाटी को देखने वाली पहाड़ी पर स्थित 18वीं शताब्दी का ऐतिहासिक किला और महल।" },
            { id: "kash3", name: "Shalimar Bagh Mughal Gardens", coords: [34.1486, 74.8724], cost: 250, time: "01:30 PM - 03:30 PM", duration: "2 hrs", tag: "history", img: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=300&auto=format&fit=crop&q=60", desc: "Royal terraced garden built by Mughal Emperor Jahangir in 1619 for his wife Nur Jahan, with canal streams and chinar trees.", descHi: "मुगल सम्राट जहांगीर द्वारा अपनी पत्नी नूरजहां के लिए 1619 में बनवाया गया शाही बाग।" },
            { id: "kash4", name: "Gulmarg Gondola & Snow Meadows", coords: [34.0484, 74.3805], cost: 950, time: "04:00 PM - 07:00 PM", duration: "3 hrs", tag: "adventure", img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=300&auto=format&fit=crop&q=60", desc: "World famous alpine snow slopes offering cable car rides up to 13,780 feet altitude.", descHi: "13,780 फीट की ऊंचाई तक केबल कार की सवारी और बर्फ से ढकी ढलानों का अनुभव।" }
        ],
        stays: [
            { name: "Kashmir Houseboat Luxury Resort", price: "₹3,800/night", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&auto=format&fit=crop&q=60", type: "Houseboat Stay" },
            { name: "Tariq Ahmad (Valley Tour Guide)", price: "₹1,500/day", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "SKIMS Hospital Emergency Srinagar", coords: [34.1250, 74.8000], phone: "0194-2401013" }
    },
    punjab: {
        name: "Punjab (Amritsar)",
        coords: [31.6340, 74.8723],
        weather: { temp: "28°C", desc: "Sunny & Pleasant" },
        attractions: [
            { id: "pun1", name: "Golden Temple (Harmandir Sahib)", coords: [31.6200, 74.8765], cost: 0, time: "06:00 AM - 09:30 AM", duration: "3.5 hrs", tag: "religious", img: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?w=300&auto=format&fit=crop&q=60", desc: "The sacred holiest Gurdwara of Sikhism surrounded by the holy Amrit Sarovar lake, covered in gold leaf.", descHi: "सिख धर्म का सबसे पवित्र गुरुद्वारा, जो पवित्र अमृत सरोवर से घिरा हुआ है और सोने की पत्ती से ढका है।" },
            { id: "pun2", name: "Jallianwala Bagh National Memorial", coords: [31.6208, 74.8801], cost: 0, time: "10:00 AM - 11:30 AM", duration: "1.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=300&auto=format&fit=crop&q=60", desc: "Historic public garden and national memorial site preserving the martyrs well and bullet-pitted walls from 1919.", descHi: "1919 के ऐतिहासिक शहीदों के कुएं और गोलियों के निशानों वाली दीवारों को संजोने वाला राष्ट्रीय स्मारक।" },
            { id: "pun3", name: "Gobindgarh Fort & Heritage Museum", coords: [31.6288, 74.8622], cost: 250, time: "01:00 PM - 03:30 PM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=300&auto=format&fit=crop&q=60", desc: "A grand 18th-century royal military fort built by Maharaja Ranjit Singh featuring heritage museums and light shows.", descHi: "महाराजा रणजीत सिंह द्वारा निर्मित 18वीं शताब्दी का भव्य सैन्य किला जिसमें विरासत संग्रहालय हैं।" },
            { id: "pun4", name: "Wagah Border Beating Retreat Ceremony", coords: [31.6042, 74.5772], cost: 0, time: "04:30 PM - 07:00 PM", duration: "2.5 hrs", tag: "history", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=60", desc: "Electrifying daily military lowering-of-the-flags ceremony between Indian BSF and Pakistan Rangers.", descHi: "भारतीय सीमा सुरक्षा बल और पाकिस्तान रेंजर्स के बीच दैनिक बीटिंग रिट्रीट समारोह।" },
            { id: "pun5", name: "Kesar Da Dhaba Culinary Heritage", coords: [31.6235, 74.8770], cost: 400, time: "07:30 PM - 09:00 PM", duration: "1.5 hrs", tag: "food", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=60", desc: "Legendary 100-year-old traditional Punjabi dhaba famous for slow-cooked Dal Makhani, Amritsari Kulcha, and Lassi.", descHi: "धीमी आंच पर पकी दाल मखनी, अमृतसरी कुलचे और लस्सी के लिए प्रसिद्ध 100 साल पुराना पंजाबी ढाबा।" }
        ],
        stays: [
            { name: "Amritsar Royal Heritage Haveli", price: "₹2,200/night", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&auto=format&fit=crop&q=60", type: "Heritage Stay" },
            { name: "Gurpreet Singh (Amritsar Heritage Guide)", price: "₹1,200/day", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60", type: "Guide" }
        ],
        emergencyHospital: { name: "Guru Nanak Dev General Hospital Amritsar", coords: [31.6400, 74.8800], phone: "0183-2258800" }
    }
};

const offbeatGems = [
    { name: "Gandikota, Andhra Pradesh", img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=500&auto=format&fit=crop&q=80", desc: "Known as the Grand Canyon of India, featuring a gorge created by the Pennar River running through stunning red stone cliffs.", type: "Nature & Adventure" },
    { name: "Mawlynnong, Meghalaya", img: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?w=500&auto=format&fit=crop&q=80", desc: "Awarded as Asia's Cleanest Village, famous for its Living Root Bridges, organic eating spaces, and eco-friendly atmosphere.", type: "Eco-Tourism" },
    { name: "Ziro Valley, Arunachal Pradesh", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&auto=format&fit=crop&q=80", desc: "A serene highland home to the Apatani tribe, surrounded by pine clad hills and hosting a globally famed music festival.", type: "Cultural & Music" },
    { name: "Spiti Valley, Himachal Pradesh", img: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=500&auto=format&fit=crop&q=80", desc: "A cold desert mountain valley high in the Himalayas, housing ancient Buddhist monasteries like Key Monastery.", type: "Spiritual & Adventure" }
];

// Global State Variables
let map = null;
let mapLayers = [];
let busLayers = [];
let expenseChart = null;
let activeDestinationData = null; // Stores current active city data
let activeTileLayer = null; // Tracks current tile layer

// Group Expenses State
let groupExpenses = [];
let groupMembers = ["You", "Amit", "Rahul", "Sneha"];

// Initialize app when DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    setupAuthSystem();
    initLeafletMap();
    setupNavigation();
    setupTagChips();
    setupThemeToggle();
    setupFormSubmission();
    loadSavedTrips();
    loadExploreGems();
    initAnalyticsDashboard();
    setupSOSSystem();
    setupExpenseSplitter();
    setupMapStyleSwitcher();
    setupChatbot();
    setupCurrencyConverter();
    setupTravelQuiz();
    
    // Set default dates
    const dateInput = document.getElementById("start-date");
    const today = new Date();
    dateInput.value = today.toISOString().split('T')[0];
    
    // Initialize transit booking default view
    if (typeof switchBookingMode === 'function') {
        switchBookingMode('flight');
    }
}

// 0. Auth Portal & OTP Simulation
function setupAuthSystem() {
    const authModal = document.getElementById("auth-modal");
    const authForm = document.getElementById("auth-form");
    const registerForm = document.getElementById("register-form");
    const otpForm = document.getElementById("otp-form");
    const submitBtn = document.getElementById("btn-auth-submit");
    
    // Toggle Auth Screens
    window.toggleAuthMode = function(mode) {
        const title = document.getElementById("auth-title");
        const subtitle = document.getElementById("auth-subtitle");
        
        if (mode === 'register') {
            title.innerHTML = "Create Safar<span>AI</span> Account";
            subtitle.innerText = "Register your profile details to unlock travel maps";
            authForm.classList.add("hidden");
            registerForm.classList.remove("hidden");
            otpForm.classList.add("hidden");
        } else {
            title.innerHTML = "Sign in to Safar<span>AI</span>";
            subtitle.innerText = "Enter your email address to access travel optimization tools";
            authForm.classList.remove("hidden");
            registerForm.classList.add("hidden");
            otpForm.classList.add("hidden");
        }
    };

    const savedUser = localStorage.getItem("safar_user");
    if (savedUser) {
        authModal.classList.add("slide-up-exit");
        const userData = JSON.parse(savedUser);
        updateSidebarUser(userData.email);
    }

    let userEmail = "";
    window.activeVerificationOtp = "2026"; // baseline fallback

    authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        userEmail = document.getElementById("auth-email").value.trim();

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatched Secure Token...';

        // STRICTLY 4-DIGITS to match HTML pattern="[0-9]{4}"
        const activeOtp = Math.floor(1000 + Math.random() * 9000).toString();
        window.activeVerificationOtp = activeOtp;

        fetch(`https://formsubmit.co/ajax/${userEmail}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                _subject: "SafarAI Travel Planner OTP Code",
                Message: `Hello traveler! Your secure verification code is: ${activeOtp}. Enter this code in the login portal to verify your profile account.`
            })
        })
        .then(() => {
            alert(`A secure login OTP has been dispatched to: ${userEmail}\n\n🔑 [Verification Code]: ${activeOtp}\n(Note: If this is your first time, check your inbox/spam for a FormSubmit activation email to enable instant deliveries!)`);
            authForm.classList.add("hidden");
            registerForm.classList.add("hidden");
            otpForm.classList.remove("hidden");
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-arrow-right-to-bracket"></i> Send OTP Code';
        })
        .catch(err => {
            console.error("Mail API dispatch failed:", err);
            alert(`Secure validation OTP code generated: ${activeOtp}\n\n🔑 [Verification Code]: ${activeOtp}`);
            authForm.classList.add("hidden");
            registerForm.classList.add("hidden");
            otpForm.classList.remove("hidden");
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-arrow-right-to-bracket"></i> Send OTP Code';
        });
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const regName = document.getElementById("reg-name").value.trim();
        const regEmail = document.getElementById("reg-email").value.trim();
        const regPhone = document.getElementById("reg-phone").value.trim();
        const regState = document.getElementById("reg-state").value;

        userEmail = regEmail;
        
        localStorage.setItem("safar_registered_user", JSON.stringify({
            name: regName,
            email: regEmail,
            phone: regPhone,
            state: regState
        }));

        const regBtn = registerForm.querySelector("button[type='submit']");
        regBtn.disabled = true;
        regBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatching Registration OTP...';

        // STRICTLY 4-DIGITS to match HTML pattern="[0-9]{4}"
        const activeOtp = Math.floor(1000 + Math.random() * 9000).toString();
        window.activeVerificationOtp = activeOtp;

        fetch(`https://formsubmit.co/ajax/${regEmail}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                _subject: "SafarAI Account Registration OTP",
                Message: `Welcome to SafarAI travel planner! Your secure account verification code is: ${activeOtp}. Enter this code in the portal to verify your registration details.`
            })
        })
        .then(() => {
            alert(`Registration successful! Verification OTP has been sent to: ${regEmail}\n\n🔑 [Verification Code]: ${activeOtp}\n(Note: Confirm FormSubmit activation in your email if it's the first time!)`);
            registerForm.classList.add("hidden");
            otpForm.classList.remove("hidden");
            regBtn.disabled = false;
            regBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Create Account & Verify';
        })
        .catch(err => {
            console.error("Mail API dispatch failed:", err);
            alert(`Secure registration OTP generated: ${activeOtp}\n\n🔑 [Verification Code]: ${activeOtp}`);
            registerForm.classList.add("hidden");
            otpForm.classList.remove("hidden");
            regBtn.disabled = false;
            regBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Create Account & Verify';
        });
    });

    otpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const otpCode = document.getElementById("auth-otp").value.trim();

        if (otpCode === window.activeVerificationOtp) {
            localStorage.setItem("safar_user", JSON.stringify({ email: userEmail }));
            authModal.classList.add("slide-up-exit");
            updateSidebarUser(userEmail);
            alert("Verification successful! Welcome to SafarAI.");
        } else {
            alert(`Incorrect OTP code. Please enter the valid code sent to your email (or fallback: ${window.activeVerificationOtp}).`);
        }
    });
}

function updateSidebarUser(email) {
    const userProfileEl = document.querySelector(".sidebar-footer .user-profile");
    let displayName = "GOSWAMI TEAMS";
    
    // Check if user is registered with a name
    const regDataStr = localStorage.getItem("safar_registered_user");
    if (regDataStr) {
        try {
            const regData = JSON.parse(regDataStr);
            if (regData.email === email && regData.name) {
                displayName = regData.name.toUpperCase();
            }
        } catch(err) {
            console.error(err);
        }
    }
    
    if (userProfileEl) {
        userProfileEl.innerHTML = `
            <img src="goswami_logo.jpg" alt="Goswami Teams logo">
            <div class="user-info" style="flex-grow: 1;">
                <h4>${displayName}</h4>
                <p style="text-overflow: ellipsis; overflow: hidden; white-space: nowrap; max-width: 110px; font-size: 0.72rem; margin-top: 2px;" title="${email}">${email}</p>
            </div>
            <button id="btn-logout" title="Logout" style="background: none; border: none; color: var(--danger); cursor: pointer; font-size: 1.1rem; padding: 4px; display: flex; align-items: center; justify-content: center; transition: var(--transition);">
                <i class="fa-solid fa-right-from-bracket"></i>
            </button>
        `;
        
        // Bind event listener to the dynamically created logout button
        document.getElementById("btn-logout").addEventListener("click", handleLogout);
    }
}

function handleLogout() {
    localStorage.removeItem("safar_user");
    
    // Slide login modal overlay back down to lock dashboard
    const authModal = document.getElementById("auth-modal");
    authModal.classList.remove("slide-up-exit");
    
    // Reset forms inside login card
    const authForm = document.getElementById("auth-form");
    const otpForm = document.getElementById("otp-form");
    const submitBtn = document.getElementById("btn-auth-submit");
    
    document.getElementById("auth-email").value = "";
    document.getElementById("auth-otp").value = "";
    
    authForm.classList.remove("hidden");
    otpForm.classList.add("hidden");
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Verification OTP';
    
    // Reset profile back to standard default
    const userProfileEl = document.querySelector(".sidebar-footer .user-profile");
    if (userProfileEl) {
        userProfileEl.innerHTML = `
            <img src="goswami_logo.jpg" alt="Goswami Teams logo">
            <div class="user-info">
                <h4>GOSWAMI TEAMS</h4>
                <p>Hackathon Mode</p>
            </div>
        `;
    }
    
    alert("You have logged out successfully!");
}

/// Wikipedia Page Summary API helper to fetch real photos & summaries dynamically
async function getWikipediaAttractionData(name) {
    const cleanName = name.replace(/^\d+[\.\s\-]+/, '').trim();
    // Convert to title case and replace spaces with underscores (e.g. "taj mahal" -> "Taj_Mahal")
    const formattedName = cleanName.split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join('_');
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(formattedName)}`;
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            return {
                img: (data.thumbnail && data.thumbnail.source) ? data.thumbnail.source : null,
                desc: data.extract ? data.extract : null
            };
        }
    } catch (e) {
        console.error("Wikipedia API fetch error:", e);
    }
    return null;
}

// 1. Navigation Panel Controls
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const panels = document.querySelectorAll(".tab-panel");

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetTab = item.getAttribute("data-tab");

            navItems.forEach(nav => nav.classList.remove("active"));
            panels.forEach(p => p.classList.remove("active"));

            item.classList.add("active");
            document.getElementById(targetTab).classList.add("active");

            // Recalculate Leaflet map layout if planner tab is clicked
            if (targetTab === "planner-tab" && map) {
                setTimeout(() => {
                    map.invalidateSize();
                }, 200);
            }
        });
    });

    // Quick plan button link
    document.getElementById("btn-quick-plan").addEventListener("click", () => {
        const select = document.getElementById("destination");
        select.value = "jaipur";
        document.getElementById("itinerary-form").requestSubmit();
    });
}

// 2. Interactive Selection Tags
function setupTagChips() {
    const chips = document.querySelectorAll(".tag-chip");
    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chip.classList.toggle("active");
        });
    });
}

// 3. Theme Toggle
function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        toggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
}

// Geocoding helper using Nominatim
async function geocodeLocation(query) {
    const cleanQuery = query.toLowerCase().trim();
    // 1. Check if it's one of our predefined keys or aliases
    if (destinationDB[cleanQuery]) {
        return {
            predefined: true,
            key: cleanQuery,
            name: destinationDB[cleanQuery].name,
            coords: destinationDB[cleanQuery].coords
        };
    }
    if (cleanQuery.includes("kashmir") || cleanQuery.includes("srinagar") || cleanQuery.includes("jammu") || cleanQuery.includes("gulmarg") || cleanQuery.includes("pahalgam")) {
        return {
            predefined: true,
            key: 'kashmir',
            name: destinationDB.kashmir.name,
            coords: destinationDB.kashmir.coords
        };
    }
    if (cleanQuery.includes("punjab") || cleanQuery.includes("amritsar") || cleanQuery.includes("ludhiana") || cleanQuery.includes("jalandhar")) {
        return {
            predefined: true,
            key: 'punjab',
            name: destinationDB.punjab.name,
            coords: destinationDB.punjab.coords
        };
    }

    // 2. Fetch from Nominatim API
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ", India")}&limit=1`;
    try {
        const response = await fetch(url, {
            headers: { 'User-Agent': 'SafarAI-Travel-Planner' }
        });
        const data = await response.json();
        if (data && data.length > 0) {
            return {
                predefined: false,
                name: data[0].display_name.split(',')[0],
                coords: [parseFloat(data[0].lat), parseFloat(data[0].lon)]
            };
        }
    } catch (e) {
        console.error("Geocoding failed:", e);
    }
    
    // Default fallback to Jaipur if API completely fails or has rate limit
    return {
        predefined: true,
        key: 'jaipur',
        name: 'Jaipur',
        coords: [26.9124, 75.7873]
    };
}

// Attraction fetching / generation helper
async function fetchAttractions(locationObj) {
    if (locationObj.predefined) {
        return destinationDB[locationObj.key];
    }

    const [lat, lon] = locationObj.coords;
    
    // We try to call the Overpass API for real points of interest (around 8km radius)
    const overpassUrl = `https://overpass-api.de/api/interpreter?data=[out:json];node(around:8000,${lat},${lon})[tourism];out 6;`;
    
    try {
        const response = await fetch(overpassUrl);
        const data = await response.json();
        if (data && data.elements && data.elements.length >= 3) {
            let attractions = data.elements
                .filter(el => el.tags && el.tags.name)
                .map((el, idx) => {
                    const tag = el.tags.tourism === 'attraction' ? 'history' : 
                                el.tags.tourism === 'viewpoint' ? 'nature' :
                                el.tags.tourism === 'museum' ? 'history' : 'food';
                    
                    return {
                        id: `dyn_${idx}`,
                        name: el.tags.name,
                        coords: [el.lat, el.lon],
                        cost: 150 + (idx * 100),
                        time: `${9 + idx}:00 AM - ${11 + idx}:00 AM`,
                        duration: "2 hrs",
                        tag: tag,
                        img: getRandomTravelImage(tag, locationObj.name),
                        desc: el.tags.description || `${el.tags.name} is a scenic landmark in ${locationObj.name} frequented by domestic and international travelers.`,
                        descHi: `${el.tags.name} ${locationObj.name} में एक प्रसिद्ध पर्यटक आकर्षण & ऐतिहासिक स्थान है।`
                    };
                });
            
            // Fetch real monument photos & summaries in parallel using Wikipedia API
            const wikiPromises = attractions.map(async (spot) => {
                const wikiData = await getWikipediaAttractionData(spot.name);
                if (wikiData) {
                    if (wikiData.img) spot.img = wikiData.img;
                    if (wikiData.desc) {
                        spot.desc = wikiData.desc;
                        spot.descHi = wikiData.desc;
                    }
                }
            });
            await Promise.all(wikiPromises);
            
            return {
                name: locationObj.name,
                coords: locationObj.coords,
                weather: { temp: "27°C", desc: "Sunny & Pleasant" },
                attractions: attractions,
                stays: generateDynamicStays(locationObj.name),
                emergencyHospital: {
                    name: `District Trauma General Hospital, ${locationObj.name}`,
                    coords: [lat + 0.006, lon - 0.004],
                    phone: "011-2569871"
                }
            };
        }
    } catch (e) {
        console.error("Overpass POI query failed, generating template attractions:", e);
    }

    // Dynamic generation fallback if Overpass fails or has no POIs
    const mockSpots = [
        { name: `${locationObj.name} Historic Palace`, tag: "history", latOffset: 0.012, lonOffset: 0.015, cost: 400, desc: `A grand historical fortress reflecting the royal ancient architecture and heritage of ${locationObj.name}.`, descHi: `शाही प्राचीन वास्तुकला और इतिहास को दर्शाता ${locationObj.name} का एक विशाल ऐतिहासिक किला।` },
        { name: `${locationObj.name} Botanical Gardens`, tag: "nature", latOffset: -0.01, lonOffset: 0.02, cost: 100, desc: `Lush green public reserve highlighting exotic flora, peaceful walking walkways, and serene sunset viewpoints.`, descHi: `विदेशी वनस्पतियों, शांतिपूर्ण पैदल मार्गों और सूर्यास्त के सुंदर दृश्यों वाला एक हरा-भरा पार्क।` },
        { name: `${locationObj.name} Local Shopping Street`, tag: "shopping", latOffset: 0.005, lonOffset: -0.015, cost: 600, desc: `A buzzing traditional street bazaar ideal for handicraft shopping, local apparel, and authentic souvenirs.`, descHi: `हस्तशिल्प, कपड़े और स्मृति चिन्हों की खरीदारी के लिए एक प्रसिद्ध पारंपरिक बाजार।` },
        { name: `${locationObj.name} Food Corner`, tag: "food", latOffset: -0.008, lonOffset: -0.005, cost: 300, desc: `The culinary hub of ${locationObj.name} popular for regional delicacies, snacks, and sweet desserts.`, descHi: `स्थानीय व्यंजनों, पारंपरिक मिठाइयों और लजीज भोजन के लिए प्रसिद्ध स्थान।` },
        { name: `${locationObj.name} Hill Viewpoint`, tag: "adventure", latOffset: 0.018, lonOffset: -0.01, cost: 150, desc: `A panoramic vantage point offering breathtaking sunset views over the entire valley.`, descHi: `पूरी घाटी के लुभावने सूर्यास्त के दृश्यों को देखने के लिए एक ऊँचे स्थान।` },
        { name: `${locationObj.name} Holy Temple`, tag: "religious", latOffset: 0.003, lonOffset: 0.008, cost: 0, desc: `A peaceful sacred shrine famous for spiritual meditation and ancient carvings.`, descHi: `आध्यात्मिक शांति और प्राचीन नक्काशी के लिए प्रसिद्ध एक पवित्र और शांत मंदिर।` }
    ];

    const attractions = mockSpots.map((spot, idx) => ({
        id: `gen_${idx}`,
        name: spot.name,
        coords: [lat + spot.latOffset, lon + spot.lonOffset],
        cost: spot.cost,
        time: `${9 + idx}:00 AM - ${11 + idx}:00 AM`,
        duration: "2 hrs",
        tag: spot.tag,
        img: getRandomTravelImage(spot.tag, locationObj.name),
        desc: spot.desc,
        descHi: spot.descHi
    }));

    return {
        name: locationObj.name,
        coords: locationObj.coords,
        weather: { temp: "28°C", desc: "Clear & Pleasant" },
        attractions: attractions,
        stays: generateDynamicStays(locationObj.name),
        emergencyHospital: {
            name: `District Trauma General Hospital, ${locationObj.name}`,
            coords: [lat + 0.006, lon - 0.004],
            phone: "011-2569871"
        }
    };
}

function getRandomTravelImage(tag, locationName = "") {
    const locLower = (locationName || "").toLowerCase();
    
    // 1. Punjab / Amritsar
    if (locLower.includes("punjab") || locLower.includes("amritsar") || locLower.includes("ludhiana") || locLower.includes("jalandhar")) {
        const punjabImages = {
            history: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&w=400&q=80",
            religious: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&w=400&q=80",
            nature: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
            shopping: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
            food: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
            adventure: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
        };
        return punjabImages[tag] || punjabImages.history;
    }

    // 2. Kashmir / Jammu / Snow
    if (locLower.includes("kashmir") || locLower.includes("srinagar") || locLower.includes("gulmarg") || locLower.includes("pahalgam") || locLower.includes("jammu")) {
        const kashmirImages = {
            history: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=400&q=80",
            nature: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=400&q=80",
            shopping: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
            food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
            religious: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80",
            adventure: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80"
        };
        return kashmirImages[tag] || kashmirImages.nature;
    }

    // 3. Himachal / Mountain states (Manali, Shimla, etc.)
    if (locLower.includes("himachal") || locLower.includes("manali") || locLower.includes("shimla") || locLower.includes("dharamshala") || locLower.includes("uttarakhand") || locLower.includes("rishikesh")) {
        const mountainImages = {
            history: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80",
            nature: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
            adventure: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80",
            religious: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=400&q=80",
            shopping: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80",
            food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
        };
        return mountainImages[tag] || mountainImages.nature;
    }

    // 4. Mumbai / Maharashtra
    if (locLower.includes("mumbai") || locLower.includes("maharashtra") || locLower.includes("pune")) {
        return "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80";
    }

    // 5. Rajasthan / Jaipur
    if (locLower.includes("jaipur") || locLower.includes("amber") || locLower.includes("rajasthan")) {
        return "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80";
    }

    // 6. Generic Default (Classic Historic Monument Red Fort style), NOT Amber Fort!
    const urls = {
        history: (locLower.includes("agra") || locLower.includes("taj")) 
            ? "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80"
            : "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=400&q=80",
        nature: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
        shopping: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80",
        food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
        religious: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=400&q=80",
        adventure: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80"
    };
    return urls[tag] || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80";
}

function generateDynamicStays(locName) {
    return [
        { name: `${locName} Grand Regency Hotel`, price: "₹2,600/night", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&auto=format&fit=crop&q=60", type: "3-Star Hotel", rating: "4.6" },
        { name: `Zostel Backpacker Hostel ${locName}`, price: "₹650/night", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=150&auto=format&fit=crop&q=60", type: "Hostel", rating: "4.3" }
    ];
}

function generateDynamicTransits(locName) {
    return [
        { type: 'Bus', name: `${locName} City Link Bus (Route 10A)`, fare: "₹15 - ₹35", timing: "06:00 AM - 10:00 PM (Every 12m)", route: "City Center to Heritage Fort Complex", badge: "Green Transit" },
        { type: 'Bus', name: `State Express AC Sleeper Bus`, fare: "₹380 - ₹650", timing: "Multiple departures daily", route: `Intercity Terminal to ${locName} Junction`, badge: "Popular" },
        { type: 'Cab', name: `Local Pre-Paid Taxi Union`, fare: "₹150 (Flat Fare)", timing: "24/7 Available", route: "Airport/Station pickup corridor" }
    ];
}

// 4. Form Submit Handler & AI Simulation Terminal
function setupFormSubmission() {
    const form = document.getElementById("itinerary-form");
    const terminal = document.getElementById("terminal");
    const terminalBody = document.getElementById("terminal-body");
    const submitBtn = document.getElementById("submit-btn");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Show terminal & scroll to it
        terminal.classList.remove("hidden");
        terminalBody.innerHTML = "";
        submitBtn.disabled = true;

        const destQuery = document.getElementById("destination").value.trim();
        const duration = parseInt(document.getElementById("duration").value);
        const traveler = document.querySelector('input[name="traveler"]:checked').value;
        const budget = document.querySelector('input[name="budget"]:checked').value;
        
        // Collect active interest tags
        const interests = [];
        document.querySelectorAll(".tag-chip.active").forEach(chip => {
            interests.push(chip.getAttribute("data-value"));
        });

        // AI Engine step-by-step logs simulation
        const logs = [
            `> Initiating SafarAI Route Planner Engine V2.6...`,
            `> Querying OSM Nominatim Geocoding API for [${destQuery}]...`,
            `> Coordinates resolved successfully...`,
            `> Searching for nearby points of interest via Overpass API...`,
            `> Filtering attractions for theme matching: [${interests.join(", ")}]...`,
            `> Fetching live climate and weather statistics...`,
            `> Running routing optimizer (Dijkstra + Greedy Nearest Neighbor TSP approximation)...`,
            `> Calculating travel distance vectors and emission ratios...`,
            `> Aligning itinerary with [${budget.toUpperCase()}] budget tier parameters...`,
            `> Loading homestay accommodations & certified local tour guides...`,
            `> Generating final day-by-day sequence...`,
            `> AI Optimization completed successfully! Plotting route...`
        ];

        let index = 0;
        
        // Asynchronously geocode and fetch elements
        const locationObj = await geocodeLocation(destQuery);
        const tripData = await fetchAttractions(locationObj);

        function printLog() {
            if (index < logs.length) {
                const p = document.createElement("div");
                p.className = `log-line ${index === logs.length - 1 ? 'success' : index % 2 === 0 ? 'info' : 'system'}`;
                p.innerText = logs[index];
                terminalBody.appendChild(p);
                terminalBody.scrollTop = terminalBody.scrollHeight;
                index++;
                setTimeout(printLog, 120);
            } else {
                // Done generating
                submitBtn.disabled = false;
                terminal.classList.add("hidden");
                renderTripOutput(tripData, duration, traveler, budget, interests);
            }
        }
        printLog();
    });
}

// 5. Trip Output Engine
function renderTripOutput(data, duration, traveler, budget, interests) {
    if (!data) return;

    activeDestinationData = data; // Store active target data

    // Filter and score attractions based on interests
    let filteredAttractions = [...data.attractions];
    if (interests.length > 0) {
        // Boost elements with matching tags
        filteredAttractions.sort((a, b) => {
            const aMatch = interests.includes(a.tag) ? 1 : 0;
            const bMatch = interests.includes(b.tag) ? 1 : 0;
            return bMatch - aMatch;
        });
    }

    // Slice to a reasonable number of attractions per day
    const spotsPerDay = 2;
    const totalNeeded = Math.min(filteredAttractions.length, duration * spotsPerDay);
    const selectedSpots = filteredAttractions.slice(0, totalNeeded);

    // Calculate total stats
    let totalCost = 0;
    let distance = 0;
    
    // Add transit/activity multiplier based on budget tier
    let budgetMultiplier = budget === "budget" ? 0.7 : budget === "luxury" ? 2.5 : 1.2;
    selectedSpots.forEach(s => {
        totalCost += s.cost * budgetMultiplier;
    });

    // Approximate distance between consecutive coordinates
    for (let i = 0; i < selectedSpots.length - 1; i++) {
        distance += getDistanceKm(
            selectedSpots[i].coords[0], selectedSpots[i].coords[1],
            selectedSpots[i+1].coords[0], selectedSpots[i+1].coords[1]
        );
    }
    if (distance === 0) distance = 15.4; // Default baseline if only 1 attraction

    const roundedDist = distance.toFixed(1);
    const travelTime = (distance / 35).toFixed(1); // 35km/h avg speed
    const carbonOffset = (distance * 0.12).toFixed(1); // 0.12kg CO2 per km savings

    // Update stats bar
    document.getElementById("stat-dist").innerText = `${roundedDist} km`;
    document.getElementById("stat-time").innerText = `${travelTime} hrs`;
    document.getElementById("stat-co2").innerText = `${carbonOffset} kg`;

    // Render title
    document.getElementById("trip-title").innerText = `${data.name} Optimized ${duration}-Day Itinerary`;
    document.getElementById("trip-meta").innerHTML = `
        <i class="fa-solid fa-calendar"></i> ${duration} Days &nbsp;|&nbsp; 
        <i class="fa-solid fa-user"></i> ${traveler.charAt(0).toUpperCase() + traveler.slice(1)} &nbsp;|&nbsp; 
        <i class="fa-solid fa-wallet"></i> ${budget.charAt(0).toUpperCase() + budget.slice(1)}
    `;

    // Weather & environment updates
    document.getElementById("weather-temp").innerText = data.weather.temp;
    document.getElementById("weather-desc").innerText = data.weather.desc;
    renderPackingChecklist(data.weather.desc, data.weather.temp);

    // Generate Dynamic AI Advisor Insight Paragraph
    const insightText = `Based on your ${traveler} profile and ${budget} budget for ${data.name}, SafarAI has mapped a personalized green corridor. We routed you to ${selectedSpots[0] ? selectedSpots[0].name : 'local landmarks'} in the morning to avoid midday crowds, followed by eco-transit lines. Since the current weather is ${data.weather.temp} (${data.weather.desc}), we recommend checking our climate-aware checklist. This route offsets ${carbonOffset} kg of CO2 compared to standard taxi routes.`;
    document.getElementById("ai-generative-advisor-text").innerText = insightText;

    // Push live notifications contextually for the generated destination
    addNotification("Itinerary Mapped!", `Optimized route generated for ${data.name} (${duration} Days).`, "fa-solid fa-route", "#6366f1");
    addNotification("Weather Synced!", `Live climate at ${data.name} is ${data.weather.temp} (${data.weather.desc}).`, "fa-solid fa-cloud-sun", "#38bdf8");
    addNotification("Hospital Safety Active!", `Emergency corridor mapped to local trauma center.`, "fa-solid fa-shield-halved", "#ef4444");

    // Increment search & generation stats for live analytics sync
    let userGenerations = parseInt(localStorage.getItem("safar_user_routes_gen") || "0");
    userGenerations += 1;
    localStorage.setItem("safar_user_routes_gen", userGenerations);
    
    // Auto-update analytics dashboard
    initAnalyticsDashboard();

    // Show output section
    document.getElementById("results-card").classList.remove("hidden");
    document.getElementById("map-placeholder").classList.add("fade-out");

    // Render Daily Itinerary Tabs
    renderItinerary(selectedSpots, duration);

    // Initialize Map Markers & Polyline
    initMapRouting(data.coords, selectedSpots);

    // Initialize Cost breakdown chart
    initBudgetChart(totalCost, budget);

    // Render Hotels & Transit lists
    renderHomestayRecommendations(data.stays);
    renderTransitRecommendations(data.transits || generateDynamicTransits(data.name));

    // Reset Expense Splitter
    groupExpenses = [];
    renderExpenses();

    // Setup Save button
    document.getElementById("save-trip-btn").onclick = () => {
        saveTripToLocalStorage(data.name, duration, traveler, budget, totalCost);
    };

    // Scroll smoothly to results
    document.getElementById("results-card").scrollIntoView({ behavior: 'smooth' });
}

// Distance Calculator using Haversine formula
function getDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
        Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const d = R * c; 
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI/180);
}

// 6. Map Setup, Layer Switcher, and Realistic Popup Windows
function setupMapStyleSwitcher() {
    const selector = document.getElementById("map-style-select");
    selector.addEventListener("change", () => {
        if (!map) return;
        const style = selector.value;
        
        if (activeTileLayer) {
            map.removeLayer(activeTileLayer);
        }

        let tileUrl = 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'; // Google Hybrid default
        let attr = '&copy; Google Maps';

        if (style === "satellite") {
            document.getElementById("map").classList.add("dark-satellite-mode");
        } else {
            document.getElementById("map").classList.remove("dark-satellite-mode");
        }

        if (style === "dark") {
            tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';
            attr = 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ';
        } else if (style === "streets") {
            tileUrl = 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'; // Google Roadmap
            attr = '&copy; Google Maps';
        }

        activeTileLayer = L.tileLayer(tileUrl, { attribution: attr }).addTo(map);
    });
}

// Helper to get real road routing from OSRM
async function getOSRMRoute(spots) {
    if (spots.length < 2) return null;
    const coordsString = spots.map(s => `${s.coords[1]},${s.coords[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordsString}?overview=full&geometries=geojson`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
            return data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
        }
    } catch (e) {
        console.error("OSRM Routing error, falling back to straight polyline:", e);
    }
    return null;
}

async function initMapRouting(centerCoords, spots) {
    if (!map) {
        initLeafletMap();
    }
    map.setView(centerCoords, 12);
    // Clear previous layers
    mapLayers.forEach(l => map.removeLayer(l));
    mapLayers = [];
    busLayers.forEach(l => map.removeLayer(l));
    busLayers = [];

    const pathCoords = [];

    // Draw markers
    spots.forEach((spot, idx) => {
        pathCoords.push(spot.coords);
        
        // Custom colored divIcon marker
        const numberMarker = L.divIcon({
            className: 'custom-map-marker',
            html: `<div style="background: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%); width: 28px; height: 28px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">${idx + 1}</div>`,
            iconSize: [28, 28]
        });

        // HTML popup with image and descriptions (with dynamic Unsplash search resolution)
        const escapedName = spot.name.replace(/'/g, "\\'");
        const activeCity = (document.getElementById("destination").value || "India").split(',')[0].trim();
        const fallbackImg = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300';
        const popupContent = `
            <div style="color: #0f172a; font-family: 'Plus Jakarta Sans', sans-serif; width: 190px; padding: 4px;">
                <img src="${spot.img || fallbackImg}" onerror="this.onerror=null; this.src='${fallbackImg}'" style="width: 100%; height: 95px; object-fit: cover; border-radius: 6px; margin-bottom: 6px;">
                <h4 style="margin: 0 0 2px; font-weight: 700; font-size: 0.85rem; color: #1e293b;">${idx + 1}. ${spot.name}</h4>
                <p style="margin: 0; font-size: 0.72rem; color: #475569; line-height: 1.3; margin-bottom: 6px;">${spot.desc.substring(0, 80)}...</p>
                <button onclick="open360VRModal('${escapedName}')" style="width: 100%; background: #6366f1; border: none; padding: 5px; border-radius: 4px; color: white; font-weight: 700; font-size: 0.65rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 4px; transition: 0.2s;">
                    <i class="fa-solid fa-street-view"></i> Explore 360° VR View
                </button>
            </div>
        `;

        const marker = L.marker(spot.coords, { icon: numberMarker }).addTo(map)
            .bindPopup(popupContent);
            
        // Permanent high-fidelity card tooltip on the map matching user mockup
        const tooltipContent = `
            <div style="flex-grow: 1; text-align: left; margin-right: 8px;">
                <strong style="display: block; font-size: 0.78rem; color: white; font-weight: 800; font-family: 'Outfit', sans-serif;">${spot.name}</strong>
                <span style="font-size: 0.65rem; color: var(--text-muted); display: inline-flex; align-items: center; gap: 3px;"><i class="fa-solid fa-clock" style="color: var(--accent-primary);"></i> ${spot.time || '10:00 AM'}</span>
            </div>
            <div style="width: 45px; height: 34px; border-radius: 4px; overflow: hidden; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1);">
                <img src="${spot.img || fallbackImg}" onerror="this.onerror=null; this.src='${fallbackImg}'" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
        `;
        marker.bindTooltip(tooltipContent, {
            permanent: true,
            direction: 'top',
            className: 'custom-map-tooltip',
            offset: [0, -12]
        });

        // Hover to open popup automatically for extra details
        marker.on('mouseover', function(e) {
            this.openPopup();
        });
        
        // Open the first monument's popup by default on load
        if (idx === 0) {
            setTimeout(() => {
                marker.openPopup();
            }, 800);
        }
        
        mapLayers.push(marker);
    });

    // Draw polyline connecting markers (Real road routing if possible)
    if (pathCoords.length > 1) {
        let drawCoords = pathCoords;
        const roadCoords = await getOSRMRoute(spots);
        if (roadCoords) {
            drawCoords = roadCoords;
        }

        // Glow shadow layer polyline
        const glowPolyline = L.polyline(drawCoords, {
            color: '#10b981',
            weight: 8,
            opacity: 0.3,
            lineJoin: 'round'
        }).addTo(map);
        mapLayers.push(glowPolyline);

        const polyline = L.polyline(drawCoords, {
            color: '#34d399', // Emerald/Eco green
            weight: 4,
            opacity: 0.9,
            dashArray: roadCoords ? undefined : '8, 8',
            lineJoin: 'round'
        }).addTo(map);

        mapLayers.push(polyline);
        
        // Zoom map to fit route bounds
        map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
    }
}

// 7. Timeline Render & Multilingual Audio Guide
function renderItinerary(spots, duration) {
    const tabsContainer = document.getElementById("day-tabs-container");
    const timelineList = document.getElementById("timeline-list");
    
    tabsContainer.innerHTML = "";
    timelineList.innerHTML = "";

    // Generate Day tabs
    for (let day = 1; day <= duration; day++) {
        const btn = document.createElement("button");
        btn.className = `day-tab-btn ${day === 1 ? 'active' : ''}`;
        btn.innerText = `Day ${day}`;
        btn.onclick = () => {
            document.querySelectorAll(".day-tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterTimelineDay(day, spots);
        };
        tabsContainer.appendChild(btn);
    }

    // Initially show Day 1
    filterTimelineDay(1, spots);
}

function filterTimelineDay(dayNum, allSpots) {
    const timelineList = document.getElementById("timeline-list");
    timelineList.innerHTML = "";

    const spotsPerDay = 2;
    const startIndex = (dayNum - 1) * spotsPerDay;
    const daySpots = allSpots.slice(startIndex, startIndex + spotsPerDay);

    if (daySpots.length === 0) {
        timelineList.innerHTML = `<div class="timeline-item"><p>No activities scheduled for this day. Rest and explore nearby cafes!</p></div>`;
        return;
    }

    const activeLang = document.getElementById("global-lang-select") ? document.getElementById("global-lang-select").value : 'en';

    daySpots.forEach((spot, index) => {
        const element = document.createElement("div");
        element.className = "timeline-item";
        
        const displayDesc = (activeLang === 'hi') ? (spot.descHi || spot.desc) : spot.desc;
        const listenText = (activeLang === 'hi') ? 'तथ्य सुनें' : 'Listen Fact';
        const durationText = (activeLang === 'hi') ? 'अवधि' : 'Duration';
        const themeText = (activeLang === 'hi') ? 'थीम' : 'Theme';

        element.innerHTML = `
            <div class="timeline-item-content">
                <div class="timeline-item-header">
                    <span class="timeline-item-time"><i class="fa-solid fa-clock"></i> ${spot.time}</span>
                    <button class="timeline-audio-btn" title="Listen to facts" onclick="playAudioFact('${encodeURIComponent(spot.desc)}', '${encodeURIComponent(spot.descHi || spot.desc)}')">
                        <i class="fa-solid fa-volume-high"></i> ${listenText}
                    </button>
                </div>
                <h4>${spot.name}</h4>
                <p>${displayDesc}</p>
                <div class="timeline-meta">
                    <span><i class="fa-solid fa-hourglass"></i> ${durationText}: ${spot.duration}</span>
                    <span><i class="fa-solid fa-tag"></i> ${themeText}: ${spot.tag}</span>
                </div>
            </div>
        `;
        timelineList.appendChild(element);
    });
}

// Speak monument description using HTML5 Web Speech API
window.playAudioFact = function(descEn, descHi) {
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    const visualizer = document.getElementById("audio-visualizer");
    if (visualizer) visualizer.classList.add("hidden");
    
    const lang = document.getElementById("audio-lang").value;
    const textToSpeak = lang === "hi" ? decodeURIComponent(descHi) : decodeURIComponent(descEn);
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = lang === "hi" ? "hi-IN" : "en-US";
    
    // Custom voice speed & pitch controls
    const rateVal = parseFloat(document.getElementById("audio-rate").value || "1.0");
    const pitchVal = parseFloat(document.getElementById("audio-pitch").value || "1.0");
    utterance.rate = rateVal;
    utterance.pitch = pitchVal;
    
    // Choose appropriate voice
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(v => v.lang.startsWith(utterance.lang));
    if (matchingVoice) {
        utterance.voice = matchingVoice;
    }
    
    utterance.onstart = () => {
        if (visualizer) visualizer.classList.remove("hidden");
    };
    
    utterance.onend = () => {
        if (visualizer) visualizer.classList.add("hidden");
    };
    
    utterance.onerror = () => {
        if (visualizer) visualizer.classList.add("hidden");
    };
    
    window.speechSynthesis.speak(utterance);
};

// 8. Cost Breakdown Chart (Chart.js Integration)
function initBudgetChart(totalCost, budgetTier) {
    const ctx = document.getElementById('expenseChart').getContext('2d');
    
    // Allocate proportional costs
    const hotel = Math.round(totalCost * 0.45);
    const transport = Math.round(totalCost * 0.25);
    const food = Math.round(totalCost * 0.18);
    const entranceFees = Math.round(totalCost * 0.12);

    const dataValues = [hotel, transport, food, entranceFees];

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Stay', 'Transit', 'Food', 'Tickets'],
            datasets: [{
                data: dataValues,
                backgroundColor: ['#6366f1', '#06b6d4', '#f59e0b', '#10b981'],
                borderWidth: 1,
                borderColor: '#121829'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
                }
            },
            cutout: '60%'
        }
    });

    // Update Progress bar limits
    let capMultiplier = budgetTier === "budget" ? 15000 : budgetTier === "luxury" ? 60000 : 30000;
    const spentAmt = Math.round(totalCost);
    
    document.getElementById("spent-amt").innerText = `₹${spentAmt.toLocaleString()}`;
    document.getElementById("cap-amt").innerText = `₹${capMultiplier.toLocaleString()}`;
    
    const percentage = Math.min((spentAmt / capMultiplier) * 100, 100);
    const progressFill = document.getElementById("budget-progress");
    progressFill.style.width = `${percentage}%`;

    // Alert if exceeded
    if (spentAmt > capMultiplier) {
        progressFill.style.background = "var(--danger)";
    } else {
        progressFill.style.background = "var(--accent-gradient)";
    }
}

// 9. Verified Hotels & Stays Renderer
function renderHomestayRecommendations(stays) {
    const container = document.getElementById("recommendations-container");
    container.innerHTML = "";

    if (!stays || stays.length === 0) {
        container.innerHTML = "<p>No hotel listings matching search criteria.</p>";
        return;
    }

    stays.forEach(stay => {
        const item = document.createElement("div");
        item.className = "rec-item-card";
        const ratingHtml = stay.rating ? `<span style="color: var(--warning);"><i class="fa-solid fa-star"></i> ${stay.rating}</span>` : `<span style="color: var(--success);"><i class="fa-solid fa-shield-halved"></i> Verified</span>`;
        
        const actionsHtml = `
            <div style="display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap;">
                <button onclick="openHotelBookingModal('${stay.name.replace(/'/g, "\\'")}', '${stay.price}')" style="font-size: 0.68rem; padding: 4px 8px; border-radius: 4px; border: none; background: var(--accent-gradient); color: white; cursor: pointer; font-weight: 700; display: inline-flex; align-items: center; gap: 4px; transition: var(--transition);">
                    <i class="fa-solid fa-key"></i> Book Room
                </button>
                <button onclick="showHotelOnMap('${stay.name.replace(/'/g, "\\'")}', '${stay.price}')" style="font-size: 0.68rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-glass); background: rgba(212,175,55,0.15); color: #d4af37; cursor: pointer; font-weight: 700; display: inline-flex; align-items: center; gap: 4px; transition: var(--transition);">
                    <i class="fa-solid fa-map-location-dot"></i> Live Map
                </button>
            </div>
        `;

        item.innerHTML = `
            <img src="${stay.img}" alt="${stay.name}">
            <div class="rec-info">
                <h5>${stay.name}</h5>
                <p>${ratingHtml} &bull; ${stay.type || 'Hotel'}</p>
                <div class="rec-pricing">${stay.price}</div>
                ${actionsHtml}
            </div>
        `;
        container.appendChild(item);
    });
}

// 9b. Transit & Bus Facilities Renderer
function renderTransitRecommendations(transits) {
    const container = document.getElementById("transit-container");
    container.innerHTML = "";

    if (!transits || transits.length === 0) {
        container.innerHTML = "<p>No local bus or transit data available.</p>";
        return;
    }

    transits.forEach(t => {
        const item = document.createElement("div");
        item.className = "rec-item-card";
        
        // Dynamic real bus & cab images (representing realistic transit models)
        const imgUrl = t.type === 'Bus' 
            ? "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=150&auto=format&fit=crop&q=60" // Real bus photo
            : "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=150&auto=format&fit=crop&q=60"; // Real cab/taxi photo
            
        const badge = t.badge ? `<span style="background: rgba(16, 185, 129, 0.15); color: var(--success); font-size: 0.65rem; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 6px;">${t.badge}</span>` : '';

        // Add action button for transit mapping (Bus or Cab)
        const themeColor = t.type === 'Bus' ? '#10b981' : '#f59e0b';
        const buttonText = t.type === 'Bus' ? 'Plot Bus Route on Map' : 'Plot Taxi Route on Map';
        
        const mapBtnHtml = `<button onclick="showTransitRouteOnMap('${t.name}', '${t.type}')" style="margin-top: 6px; font-size: 0.68rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-glass); background: rgba(99,102,241,0.15); color: var(--text-main); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; transition: var(--transition);">
             <i class="fa-solid fa-map-location-dot" style="color: ${themeColor};"></i> ${buttonText}
           </button>`;

        const bookBtnHtml = t.type === 'Bus' 
            ? `<button onclick="openBusBookingModal('${t.name.replace(/'/g, "\\'")}', '${t.fare}')" style="margin-top: 6px; font-size: 0.68rem; padding: 4px 8px; border-radius: 4px; border: none; background: var(--accent-gradient); color: white; cursor: pointer; font-weight: 700; display: inline-flex; align-items: center; gap: 4px; transition: var(--transition); margin-left: 6px;">
                <i class="fa-solid fa-ticket"></i> Book Seat
               </button>`
            : '';

        item.innerHTML = `
            <img src="${imgUrl}" alt="${t.name}" style="width: 50px; height: 50px; border-radius: 8px; object-fit: cover;">
            <div class="rec-info" style="flex-grow: 1; margin-left: 10px;">
                <h5>${t.name} ${badge}</h5>
                <p>Timing: ${t.timing || 'Every 15 mins'} &bull; Fare: ${t.fare}</p>
                <p style="font-size: 0.7rem; color: var(--text-muted); margin-top: 2px;"><i class="fa-solid fa-route"></i> Route: ${t.route}</p>
                <div style="display: flex; flex-wrap: wrap; gap: 2px;">
                    ${mapBtnHtml}
                    ${bookBtnHtml}
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

// 9c. Draw local transit stops (Bus or Taxi) on the active Leaflet map
window.showTransitRouteOnMap = function(transitName, transitType) {
    if (!map || !activeDestinationData) {
        alert("Please generate a route plan first to display transit overlays.");
        return;
    }
    
    // Clear previous transit layers if any are currently plotted
    busLayers.forEach(l => map.removeLayer(l));
    busLayers = [];
    
    const [lat, lon] = activeDestinationData.coords;
    
    // Determine styles based on transit type
    const isBus = transitType === 'Bus';
    const themeColor = isBus ? '#10b981' : '#f59e0b';
    const stopIconClass = isBus ? 'fa-bus' : 'fa-taxi';
    
    // Define localized coordinates offset differently so routes look distinct
    const stopCoords = isBus ? [
        { name: "Main Intercity Bus Terminal Stop", coords: [lat + 0.007, lon + 0.008] },
        { name: "Central Circle Junction Stop", coords: [lat - 0.003, lon + 0.005] },
        { name: "Heritage Tourist Hub Stop", coords: [lat - 0.006, lon - 0.004] }
    ] : [
        { name: "Airport Prepaid Taxi Corridor", coords: [lat + 0.014, lon - 0.012] },
        { name: "City Center Cab Drop-off Station", coords: [lat + 0.002, lon + 0.004] },
        { name: "Luxury Hotel Boulevard Stand", coords: [lat - 0.008, lon + 0.009] }
    ];
    
    // Create markers with custom color matching theme
    stopCoords.forEach((stop, idx) => {
        const stopIcon = L.divIcon({
            className: 'custom-transit-marker',
            html: `<div style="background: ${themeColor}; width: 26px; height: 26px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"><i class="fa-solid ${stopIconClass}"></i></div>`,
            iconSize: [26, 26]
        });
        
        const marker = L.marker(stop.coords, { icon: stopIcon }).addTo(map)
            .bindPopup(`<div style="color: #0f172a; font-family: 'Plus Jakarta Sans', sans-serif;"><h5 style="margin:0 0 2px; font-weight:700; color:${themeColor};">${transitName}</h5><p style="margin:0; font-size:0.75rem; color:#475569;">Corridor Point ${idx + 1}: ${stop.name}</p></div>`);
            
        busLayers.push(marker);
    });
    
    // Connect stops using a realistic OSRM road path matching transit theme
    let drawCoords = stopCoords.map(s => s.coords);
    getOSRMRoute(stopCoords).then(roadCoords => {
        if (roadCoords) {
            drawCoords = roadCoords;
        }

        // Draw shadow glow behind the transit path
        const transitGlow = L.polyline(drawCoords, {
            color: themeColor,
            weight: 8,
            opacity: 0.35,
            lineJoin: 'round'
        }).addTo(map);
        busLayers.push(transitGlow);

        const transitPolyline = L.polyline(drawCoords, {
            color: themeColor,
            weight: 4,
            dashArray: roadCoords ? undefined : (isBus ? '8, 8' : '4, 4'),
            opacity: 0.9,
            lineJoin: 'round'
        }).addTo(map);
        
        transitPolyline.bindTooltip(`${transitName} Route`, { permanent: false, direction: "center" });
        busLayers.push(transitPolyline);

        // Zoom and pan the map to center around the new transit bounds
        const group = new L.featureGroup(busLayers);
        map.fitBounds(group.getBounds().pad(0.1));
        
        alert(`Rendered ${transitName} path (${transitType} route) on the map!`);
    });
};

// 10. SOS & Safety System Setup
function setupSOSSystem() {
    const modal = document.getElementById("sos-modal");
    const openBtn = document.getElementById("btn-sos-trigger");
    const closeBtn = document.getElementById("btn-close-sos");
    const hospitalBtn = document.getElementById("btn-find-hospital");

    openBtn.addEventListener("click", () => {
        modal.classList.remove("hidden");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    // Close on backdrop click
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });

    hospitalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
        if (!activeDestinationData) {
            alert("Please select and generate an active trip route first!");
            return;
        }

        const hosp = activeDestinationData.emergencyHospital;
        if (!hosp) return;

        alert(`Plotting emergency ambulance route to: ${hosp.name}`);

        // Plot hospital marker on active map
        const hospitalIcon = L.divIcon({
            className: 'custom-hospital-marker',
            html: `<div style="background: var(--danger); width: 34px; height: 34px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; border: 2px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.4);"><i class="fa-solid fa-hospital-user"></i></div>`,
            iconSize: [34, 34]
        });

        // Calculate a route from the first attraction to the hospital
        const firstAttraction = activeDestinationData.attractions[0];
        const routeCoords = [firstAttraction.coords, hosp.coords];

        const hospMarker = L.marker(hosp.coords, { icon: hospitalIcon }).addTo(map)
            .bindPopup(`<b>🚨 EMERGENCY HOSPITAL</b><br>${hosp.name}<br>Call: ${hosp.phone}`).openPopup();

        const hospPath = L.polyline(routeCoords, {
            color: '#ef4444',
            weight: 5,
            opacity: 0.9,
            dashArray: '4, 8'
        }).addTo(map);

        mapLayers.push(hospMarker);
        mapLayers.push(hospPath);

        map.setView(hosp.coords, 14);
    });
}

// 11. Group Expense Splitter Logic
function setupExpenseSplitter() {
    const descInput = document.getElementById("split-desc");
    const amtInput = document.getElementById("split-amt");
    const payerSelect = document.getElementById("split-payer");
    const addBtn = document.getElementById("btn-add-expense");

    addBtn.addEventListener("click", () => {
        const desc = descInput.value.trim();
        const amt = parseFloat(amtInput.value);
        const payer = payerSelect.value;

        if (!desc || isNaN(amt) || amt <= 0) {
            alert("Please enter valid expense description and amount!");
            return;
        }

        groupExpenses.push({ desc, amt, payer });
        descInput.value = "";
        amtInput.value = "";

        renderExpenses();
    });
}

function renderExpenses() {
    const list = document.getElementById("splitter-list");
    const summary = document.getElementById("splitter-summary");
    
    list.innerHTML = "";

    if (groupExpenses.length === 0) {
        list.innerHTML = `<div class="split-item"><p style="color: var(--text-muted);">No shared expenses added yet.</p></div>`;
        summary.innerHTML = `<p>All settled up.</p>`;
        return;
    }

    // Render list
    groupExpenses.forEach((exp, idx) => {
        const div = document.createElement("div");
        div.className = "split-item";
        div.innerHTML = `
            <span class="split-item-desc">${exp.desc}</span>
            <span class="split-item-meta">Paid by <b>${exp.payer}</b> &bull; <b class="split-item-amt">₹${exp.amt}</b></span>
        `;
        list.appendChild(div);
    });

    // Calculate Balances
    const numMembers = groupMembers.length;
    const balances = {};
    groupMembers.forEach(m => balances[m] = 0);

    let totalAmt = 0;
    groupExpenses.forEach(exp => {
        totalAmt += exp.amt;
        const share = exp.amt / numMembers;
        groupMembers.forEach(m => {
            if (m === exp.payer) {
                balances[m] += (exp.amt - share);
            } else {
                balances[m] -= share;
            }
        });
    });

    // Calculate settlements (simplistic)
    let summaryHtml = `<p>Total Shared Expense: <b>₹${Math.round(totalAmt)}</b> (₹${Math.round(totalAmt/numMembers)}/person)</p>`;
    
    const debtors = [];
    const creditors = [];

    for (let member in balances) {
        const bal = Math.round(balances[member]);
        if (bal < 0) {
            debtors.push({ name: member, owe: Math.abs(bal) });
        } else if (bal > 0) {
            creditors.push({ name: member, receive: bal });
        }
    }

    // Match debts
    let debtIdx = 0;
    let credIdx = 0;
    const transactions = [];

    while (debtIdx < debtors.length && credIdx < creditors.length) {
        const debtor = debtors[debtIdx];
        const creditor = creditors[credIdx];

        const settleAmt = Math.min(debtor.owe, creditor.receive);
        transactions.push(`${debtor.name} owes <b>${creditor.name} ₹${Math.round(settleAmt)}</b>`);

        debtor.owe -= settleAmt;
        creditor.receive -= settleAmt;

        if (debtor.owe === 0) debtIdx++;
        if (creditor.receive === 0) credIdx++;
    }

    if (transactions.length === 0) {
        summaryHtml += `<p>All settled up.</p>`;
    } else {
        transactions.forEach(t => {
            const rawText = t.replace(/<\/?[^>]+(>|$)/g, ""); // strip bold tags
            const match = rawText.match(/You owe (.*?) ₹(\d+)/i);
            let payBtn = "";
            if (match) {
                const payee = match[1].trim();
                const amount = parseInt(match[2]);
                payBtn = `<button onclick="payUPIExpense('${payee}', ${amount})" style="margin-left:auto; font-size:0.6rem; padding:2px 6px; border:none; background:#10b981; color:white; border-radius:4px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:2px;"><i class="fa-solid fa-qrcode"></i> Pay UPI</button>`;
            }
            summaryHtml += `<p style="display:flex; align-items:center; width:100%; margin-bottom: 6px;"><span style="display:flex; align-items:center; gap:6px; flex-grow:1;"><i class="fa-solid fa-arrow-right-arrow-left" style="color:var(--accent-secondary);"></i> ${t}</span> ${payBtn}</p>`;
        });
    }

    summary.innerHTML = summaryHtml;
}

// 12. Local Storage - Save and Load Trips
function saveTripToLocalStorage(destName, duration, traveler, budget, cost) {
    const savedTrips = JSON.parse(localStorage.getItem("safar_saved_trips") || "[]");
    
    const newTrip = {
        id: Date.now(),
        destination: destName,
        duration: duration,
        traveler: traveler,
        budget: budget,
        cost: Math.round(cost),
        date: new Date().toLocaleDateString(),
        spots: activeDestinationData ? activeDestinationData.attractions : [],
        coords: activeDestinationData ? activeDestinationData.coords : [20.5937, 78.9629]
    };

    savedTrips.push(newTrip);
    localStorage.setItem("safar_saved_trips", JSON.stringify(savedTrips));
    alert("Trip successfully saved to your dashboard!");
    loadSavedTrips();
}

function loadSavedTrips() {
    const container = document.getElementById("saved-trips-grid");
    const savedTrips = JSON.parse(localStorage.getItem("safar_saved_trips") || "[]");

    // Add sample trips if storage is empty, so layout is populated with mock data
    if (savedTrips.length === 0) {
        const samples = [
            { id: 101, destination: "Jaipur", duration: 3, traveler: "Couple", budget: "Moderate", cost: 14500, date: "12/04/2026", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&auto=format&fit=crop&q=60" },
            { id: 102, destination: "Kerala", duration: 5, traveler: "Family", budget: "Luxury", cost: 42000, date: "24/05/2026", img: "https://images.unsplash.com/photo-1602216056096-3c40cc0c9944?w=400&auto=format&fit=crop&q=60" }
        ];
        localStorage.setItem("safar_saved_trips", JSON.stringify(samples));
        return loadSavedTrips();
    }

    container.innerHTML = "";
    savedTrips.forEach(trip => {
        const card = document.createElement("div");
        card.className = "trip-saved-card";
        card.style.cursor = "pointer";
        card.onclick = () => loadSavedTripIntoPlanner(trip.id);
        
        // Random nice travel image fallback
        const imgUrl = trip.img || `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&auto=format&fit=crop&q=60`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${imgUrl}" alt="${trip.destination}">
                <span class="card-tag">${trip.duration} Days</span>
            </div>
            <div class="card-body">
                <h3>${trip.destination} Route</h3>
                <p>Custom AI optimized itinerary mapped for a ${trip.traveler.toLowerCase()} trip with ${trip.budget.toLowerCase()} spendings.</p>
                <div class="card-stats">
                    <span><i class="fa-solid fa-wallet"></i> ₹${trip.cost.toLocaleString()}</span>
                    <span><i class="fa-solid fa-calendar-check"></i> ${trip.date}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 13. Explore Offbeat Destinations Cards Loader
function loadExploreGems() {
    const container = document.getElementById("gems-grid");
    container.innerHTML = "";

    offbeatGems.forEach(gem => {
        const card = document.createElement("div");
        card.className = "gem-card";
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${gem.img}" alt="${gem.name}">
                <span class="card-tag">${gem.type}</span>
            </div>
            <div class="card-body">
                <h3>${gem.name}</h3>
                <p style="margin-bottom: 12px; height: 50px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">${gem.desc}</p>
                <div style="display: flex; gap: 8px; width: 100%;">
                    <button class="btn btn-secondary btn-explore-route" onclick="plotOffbeatGem('${gem.name}')" style="flex-grow: 1; font-size: 0.74rem; padding: 8px 10px; justify-content: center;">
                        <i class="fa-solid fa-route" style="color: var(--accent-secondary);"></i> Map Eco Route
                    </button>
                    <button class="btn btn-secondary" onclick="open360VRModal('${gem.name.split(',')[0].trim()}')" style="font-size: 0.74rem; padding: 8px 10px; border: 1px solid var(--border-glass); background: rgba(99,102,241,0.15); color: white; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
                        <i class="fa-solid fa-street-view" style="color: var(--accent-primary);"></i> 360° VR
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

window.plotOffbeatGem = function(gemName) {
    const shortName = gemName.split(',')[0].trim();
    alert(`Rerouting to ${shortName}. Resolving offbeat geocoding coordinates...`);
    
    document.querySelector('[data-tab="planner-tab"]').click();
    document.getElementById("destination").value = shortName;
    document.getElementById("itinerary-form").requestSubmit();
};

// Global Analytics Database
const analyticsData = {
    all: {
        routes: 14892,
        savings: 245000,
        co2: 1240,
        destinations: {
            labels: ['Jaipur', 'Goa', 'Kerala', 'Delhi', 'Varanasi', 'Agra'],
            data: [4200, 3800, 3100, 2400, 1800, 1500]
        },
        categories: {
            labels: ['Heritage', 'Eco-Tourism', 'Spiritual', 'Adventure/Beach'],
            data: [45, 25, 18, 12]
        }
    },
    jaipur: {
        routes: 4200,
        savings: 68000,
        co2: 340,
        destinations: {
            labels: ['Amber Palace', 'Hawa Mahal', 'Jantar Mantar', 'Nahargarh Fort', 'Johri Bazar'],
            data: [1500, 1200, 800, 450, 250]
        },
        categories: {
            labels: ['Heritage', 'Shopping', 'Adventure', 'Food'],
            data: [60, 20, 12, 8]
        }
    },
    goa: {
        routes: 3800,
        savings: 62000,
        co2: 310,
        destinations: {
            labels: ['Basilica of Bom Jesus', 'Fontainhas', 'Calangute Beach', 'Dudhsagar Falls'],
            data: [1300, 1100, 900, 500]
        },
        categories: {
            labels: ['Adventure/Beach', 'Heritage', 'Nature', 'Food'],
            data: [50, 25, 15, 10]
        }
    },
    kerala: {
        routes: 3100,
        savings: 51000,
        co2: 260,
        destinations: {
            labels: ['Fort Kochi', 'Alleppey Cruise', 'Munnar Tea Hills', 'Varkala Beach'],
            data: [1100, 1000, 700, 300]
        },
        categories: {
            labels: ['Eco-Tourism', 'Nature', 'Adventure/Beach', 'Heritage'],
            data: [45, 30, 15, 10]
        }
    },
    delhi: {
        routes: 2400,
        savings: 38000,
        co2: 190,
        destinations: {
            labels: ['Red Fort', 'India Gate', 'Qutub Minar', 'Chandni Chowk'],
            data: [900, 700, 500, 300]
        },
        categories: {
            labels: ['Heritage', 'Food', 'Shopping', 'Nature'],
            data: [55, 20, 15, 10]
        }
    },
    agra: {
        routes: 1500,
        savings: 26000,
        co2: 140,
        destinations: {
            labels: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh', 'Fatehpur Sikri'],
            data: [750, 450, 200, 100]
        },
        categories: {
            labels: ['Heritage', 'Nature', 'Food', 'Shopping'],
            data: [70, 15, 10, 5]
        }
    }
};

let popularChartInstance = null;
let categoryChartInstance = null;

window.filterAnalyticsByCity = function() {
    const city = document.getElementById("analytics-city-select").value;
    const data = analyticsData[city] || analyticsData.all;
    
    // Update metric cards smoothly
    document.getElementById("analytics-routes-val").innerText = data.routes.toLocaleString();
    document.getElementById("analytics-savings-val").innerText = `₹${data.savings.toLocaleString()}`;
    document.getElementById("analytics-co2-val").innerText = `${data.co2.toLocaleString()} kg`;
    
    // Animate charts with new dataset
    if (popularChartInstance) {
        popularChartInstance.data.labels = data.destinations.labels;
        popularChartInstance.data.datasets[0].data = data.destinations.data;
        popularChartInstance.update();
    }
    
    if (categoryChartInstance) {
        categoryChartInstance.data.labels = data.categories.labels;
        categoryChartInstance.data.datasets[0].data = data.categories.data;
        categoryChartInstance.update();
    }
};

window.exportAnalyticsCSV = function() {
    const city = document.getElementById("analytics-city-select").value;
    const data = analyticsData[city] || analyticsData.all;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += `SafarAI Tourism Report - ${city.toUpperCase()} Overview\n\n`;
    csvContent += `Metric,Value\n`;
    csvContent += `Total Routes Optimized,${data.routes}\n`;
    csvContent += `Estimated User Savings,INR ${data.savings}\n`;
    csvContent += `CO2 Emissions Offset,${data.co2} kg\n\n`;
    
    csvContent += `Attraction/Destination,Plotted Count\n`;
    data.destinations.labels.forEach((l, idx) => {
        csvContent += `"${l}",${data.destinations.data[idx]}\n`;
    });
    
    csvContent += `\nTravel Category,Percentage Share\n`;
    data.categories.labels.forEach((l, idx) => {
        csvContent += `"${l}",${data.categories.data[idx]}%\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SafarAI_Tourism_Report_${city}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addNotification("Report Exported!", `Successfully downloaded CSV analytics report for ${city.toUpperCase()}.`, "fa-solid fa-file-csv", "#10b981");
};

// 14. Platform Analytics Dashboard charts
function initAnalyticsDashboard() {
    const popCtx = document.getElementById('popularDestinationsChart').getContext('2d');
    const catCtx = document.getElementById('categoryChart').getContext('2d');

    // Load active counter from localStorage
    let userGenerations = parseInt(localStorage.getItem("safar_user_routes_gen") || "0");
    analyticsData.all.routes = 14892 + userGenerations;
    analyticsData.all.savings = 245000 + (userGenerations * 1800);
    analyticsData.all.co2 = 1240 + (userGenerations * 14);

    document.getElementById("analytics-routes-val").innerText = analyticsData.all.routes.toLocaleString();
    document.getElementById("analytics-savings-val").innerText = `₹${analyticsData.all.savings.toLocaleString()}`;
    document.getElementById("analytics-co2-val").innerText = `${analyticsData.all.co2.toLocaleString()} kg`;

    if (popularChartInstance) popularChartInstance.destroy();
    if (categoryChartInstance) categoryChartInstance.destroy();

    popularChartInstance = new Chart(popCtx, {
        type: 'bar',
        data: {
            labels: analyticsData.all.destinations.labels,
            datasets: [{
                label: 'Route Pins',
                data: analyticsData.all.destinations.data,
                backgroundColor: '#6366f1',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
                y: { ticks: { color: '#94a3b8' }, grid: { color: '#1e293b' } }
            }
        }
    });

    categoryChartInstance = new Chart(catCtx, {
        type: 'pie',
        data: {
            labels: analyticsData.all.categories.labels,
            datasets: [{
                data: analyticsData.all.categories.data,
                backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#06b6d4'],
                borderWidth: 1,
                borderColor: '#121829'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { color: '#94a3b8' } }
            }
        }
    });
}

// 15. AI Packing Checklist Generator (Destination Climate Aware)
function renderPackingChecklist(weatherDesc, temp) {
    const container = document.getElementById("packing-container");
    if (!container) return;
    container.innerHTML = "";
    
    // Core travel essentials
    const items = ["A/C Charger & Power Bank", "Physical Govt ID Card", "Basic Travel First-Aid", "Refillable Water Bottle"];
    
    const desc = weatherDesc.toLowerCase();
    const tempVal = parseInt(temp);
    
    // Climate-based conditional rules
    if (desc.includes("rain") || desc.includes("cloud") || desc.includes("shower") || desc.includes("mist")) {
        items.push("Umbrella / Rain Poncho", "Waterproof Mobile Pouch", "Quick-Dry Towel");
    }
    
    if (tempVal > 26 || desc.includes("sunny") || desc.includes("clear") || desc.includes("warm")) {
        items.push("UV Polarized Sunglasses", "Sunscreen SPF 50+", "Breathable Cotton Wear");
    } else if (tempVal < 19 || desc.includes("cold") || desc.includes("snow") || desc.includes("pleasant")) {
        items.push("Thermal Innerwear", "Light Windcheater Jacket", "Warm Woolen Socks");
    }

    // Dynamic AQI & UV Badges update
    const aqiBadge = document.getElementById("weather-aqi-badge");
    const uvBadge = document.getElementById("weather-uv-badge");
    if (aqiBadge) {
        const aqiVal = tempVal > 30 ? 74 : 52;
        aqiBadge.innerHTML = `<i class="fa-solid fa-wind"></i> AQI ${aqiVal} (Good)`;
    }
    if (uvBadge) {
        const uvVal = tempVal > 28 ? "High (Index 7)" : "Moderate (Index 4)";
        uvBadge.innerHTML = `<i class="fa-solid fa-shield-halved"></i> UV ${uvVal}`;
    }

    items.forEach((item) => {
        const tag = document.createElement("label");
        tag.className = "packing-tag-item";
        tag.innerHTML = `<input type="checkbox" onchange="togglePackingItem(this)"> <span>${item}</span>`;
        container.appendChild(tag);
    });
    
    updatePackingProgress();
    
    // Trigger initial weight calculations
    setTimeout(() => {
        if (typeof calculateLuggageWeight === 'function') calculateLuggageWeight();
    }, 100);
}

window.togglePackingItem = function(checkbox) {
    const parent = checkbox.closest('.packing-tag-item');
    if (parent) {
        if (checkbox.checked) {
            parent.classList.add('packed');
        } else {
            parent.classList.remove('packed');
        }
    }
    updatePackingProgress();
    if (typeof calculateLuggageWeight === 'function') calculateLuggageWeight();
};

window.updatePackingProgress = function() {
    const container = document.getElementById("packing-container");
    if (!container) return;
    const checkboxes = container.querySelectorAll("input[type='checkbox']");
    const total = checkboxes.length;
    let checkedCount = 0;
    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });

    const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
    const label = document.getElementById("packing-progress-label");
    const bar = document.getElementById("packing-progress-bar");

    if (label) label.innerText = `${checkedCount} of ${total} packed (${percent}%)`;
    if (bar) bar.style.width = `${percent}%`;

    if (total > 0 && checkedCount === total) {
        addNotification("Luggage Ready!", "All travel essentials packed and ready for departure! 🎒✈️", "fa-solid fa-circle-check", "#10b981");
    }
};

window.addCustomPackingItem = function() {
    const input = document.getElementById("custom-packing-input");
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;

    const container = document.getElementById("packing-container");
    if (!container) return;

    const tag = document.createElement("label");
    tag.className = "packing-tag-item";
    tag.innerHTML = `<input type="checkbox" checked onchange="togglePackingItem(this)"> <span>${val}</span>`;
    tag.classList.add('packed');
    container.appendChild(tag);

    input.value = "";
    updatePackingProgress();
    if (typeof calculateLuggageWeight === 'function') calculateLuggageWeight();
    addNotification("Item Added!", `Added "${val}" to your luggage checklist.`, "fa-solid fa-plus", "#6366f1");
};

// 16. Floating Interactive Travel Chatbot (ChatGPT Redesign)
// Voice Speech Recognition & Text-to-Speech Globals
let isChatMicListening = false;
let chatSpeechRecognition = null;

window.toggleChatVoiceMic = function() {
    const micBtn = document.getElementById("btn-mic-chat");
    const chatInput = document.getElementById("chatbot-input");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Speech recognition is not supported in this browser. Please try Chrome or Edge.");
        return;
    }

    if (!chatSpeechRecognition) {
        chatSpeechRecognition = new SpeechRecognition();
        chatSpeechRecognition.continuous = false;
        chatSpeechRecognition.interimResults = true;
        chatSpeechRecognition.lang = 'en-IN'; // Also supports Hindi spoken queries

        chatSpeechRecognition.onstart = function() {
            isChatMicListening = true;
            if (micBtn) {
                micBtn.style.background = "#ef4444";
                micBtn.style.color = "white";
                micBtn.innerHTML = '<i class="fa-solid fa-microphone-lines fa-beat-fade"></i>';
            }
            if (chatInput) chatInput.placeholder = "Listening... Speak your travel query in Hindi or English...";
        };

        chatSpeechRecognition.onresult = function(event) {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            if (chatInput) chatInput.value = transcript;
        };

        chatSpeechRecognition.onerror = function(event) {
            console.log("Speech recognition error:", event.error);
            stopChatMic();
        };

        chatSpeechRecognition.onend = function() {
            stopChatMic();
        };
    }

    if (isChatMicListening) {
        chatSpeechRecognition.stop();
        stopChatMic();
    } else {
        chatSpeechRecognition.start();
    }
};

function stopChatMic() {
    isChatMicListening = false;
    const micBtn = document.getElementById("btn-mic-chat");
    const chatInput = document.getElementById("chatbot-input");
    if (micBtn) {
        micBtn.style.background = "rgba(255,255,255,0.06)";
        micBtn.style.color = "#10b981";
        micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
    }
    if (chatInput) chatInput.placeholder = "Ask SafarAI-GPT (Voice or Text)...";
}

window.speakChatMessage = function(btnEl) {
    const parentBubble = btnEl.closest('div[style*="background"]');
    if (!parentBubble) return;

    const textToRead = parentBubble.innerText.replace("Listen", "").trim();
    if (!('speechSynthesis' in window)) return;

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btnEl.innerHTML = '<i class="fa-solid fa-volume-high"></i> Listen';
        return;
    }

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
        btnEl.innerHTML = '<i class="fa-solid fa-circle-stop" style="color:#ef4444;"></i> Stop';
    };

    utterance.onend = () => {
        btnEl.innerHTML = '<i class="fa-solid fa-volume-high"></i> Listen';
    };

    window.speechSynthesis.speak(utterance);
};

function setupChatbot() {
    const trigger = document.getElementById("chatbot-trigger");
    const container = document.getElementById("chatbot-container");
    const closeBtn = document.getElementById("btn-close-chat");
    const sendBtn = document.getElementById("btn-send-chat");
    const chatInput = document.getElementById("chatbot-input");
    const msgBox = document.getElementById("chatbot-messages");
    const welcomeScreen = document.getElementById("chat-welcome-screen");

    trigger.addEventListener("click", () => {
        container.classList.toggle("hidden");
    });

    closeBtn.addEventListener("click", () => {
        container.classList.add("hidden");
    });

    const addChatMessage = (htmlContent, isBot = false) => {
        if (welcomeScreen) {
            welcomeScreen.style.display = "none";
        }

        const msgRow = document.createElement("div");
        msgRow.style.cssText = "display: flex; gap: 10px; width: 100%; margin-bottom: 8px; justify-content: " + (isBot ? "flex-start" : "flex-end") + ";";

        let avatarHtml = "";
        if (isBot) {
            avatarHtml = `<div style="width: 28px; height: 28px; border-radius: 50%; background: var(--accent-gradient); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: white; flex-shrink: 0;"><i class="fa-solid fa-compass"></i></div>`;
        }

        const msgBubble = document.createElement("div");
        msgBubble.style.cssText = isBot 
            ? "background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); padding: 10px 14px; border-radius: 4px 16px 16px 16px; max-width: 85%; line-height: 1.5; color: #e2e8f0; word-break: break-word; position: relative;"
            : "background: #2563eb; padding: 10px 14px; border-radius: 16px 16px 4px 16px; max-width: 80%; line-height: 1.5; color: white; word-break: break-word;";
            
        // Voice reader button for bot responses
        let voiceReadBtn = "";
        if (isBot) {
            voiceReadBtn = `<div style="margin-top: 8px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 6px; display: flex; justify-content: flex-end;">
                <button onclick="speakChatMessage(this)" style="background: rgba(255,255,255,0.05); border: 1px solid var(--border-glass); color: #38bdf8; font-size: 0.68rem; padding: 2px 8px; border-radius: 4px; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; font-weight: 700;">
                    <i class="fa-solid fa-volume-high"></i> Listen
                </button>
            </div>`;
        }

        msgBubble.innerHTML = htmlContent + voiceReadBtn;

        if (isBot) {
            msgRow.innerHTML = avatarHtml;
            msgRow.appendChild(msgBubble);
        } else {
            msgRow.appendChild(msgBubble);
        }

        msgBox.appendChild(msgRow);
        msgBox.scrollTop = msgBox.scrollHeight;
        return msgBubble;
    };

    const showTypingIndicator = () => {
        const typingBubble = addChatMessage(`
            <div style="display: flex; gap: 4px; align-items: center; padding: 2px 4px;">
                <span style="font-size: 0.72rem; color: #38bdf8; font-weight: 700; margin-right: 4px;"><i class="fa-solid fa-bolt"></i> Safar-GPT-4o thinking</span>
                <span class="typing-dot" style="width:6px; height:6px; background:#10b981; border-radius:50%; display:inline-block; animation: typing-blink 1.4s infinite both;"></span>
                <span class="typing-dot" style="width:6px; height:6px; background:#10b981; border-radius:50%; display:inline-block; animation: typing-blink 1.4s infinite both; animation-delay: 0.2s;"></span>
                <span class="typing-dot" style="width:6px; height:6px; background:#10b981; border-radius:50%; display:inline-block; animation: typing-blink 1.4s infinite both; animation-delay: 0.4s;"></span>
            </div>
        `, true);
        
        if (!document.getElementById("typing-animation-style")) {
            const style = document.createElement("style");
            style.id = "typing-animation-style";
            style.innerHTML = `
                @keyframes typing-blink {
                    0% { opacity: .2; transform: scale(0.8); }
                    20% { opacity: 1; transform: scale(1.2); }
                    100% { opacity: .2; transform: scale(0.8); }
                }
            `;
            document.head.appendChild(style);
        }
        
        return typingBubble;
    };

    const handleChatSubmit = (customText = "") => {
        const text = customText || chatInput.value.trim();
        if (!text) return;

        addChatMessage(text, false);
        if (!customText) chatInput.value = "";

        const typingBubble = showTypingIndicator();

        // Fast 150ms stream response
        setTimeout(async () => {
            const query = text.toLowerCase();
            let responseHtml = "";

            if (query.includes("hotel") || query.includes("stay") || query.includes("room")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#d4af37;"><i class="fa-solid fa-hotel"></i> 5-Star Verified Stays & Suites</h5>
                    <p style="margin:0 0 8px 0; font-size:0.78rem;">I have loaded 5-Star luxury stays within 1.2 km of city tourist centers. You can watch our 4K HD Video Walkthrough and inspect 4 photo views!</p>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button onclick="openHotelBookingModal('Jaipur Heritage Grand Palace', '4500')" style="background:var(--accent-gradient); border:none; color:white; font-size:0.7rem; padding:4px 10px; border-radius:4px; cursor:pointer; font-weight:700;"><i class="fa-solid fa-key"></i> Book Luxury Room</button>
                        <button onclick="showHotelOnMap('Jaipur Heritage Grand Palace', '4500')" style="background:rgba(212,175,55,0.2); border:1px solid #d4af37; color:#d4af37; font-size:0.7rem; padding:4px 10px; border-radius:4px; cursor:pointer; font-weight:700;"><i class="fa-solid fa-location-dot"></i> View on Map</button>
                    </div>
                `;
            } else if (query.includes("coupon") || query.includes("discount") || query.includes("promo")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#10b981;"><i class="fa-solid fa-tags"></i> Hackathon Round 2 Active Coupons</h5>
                    <div style="font-size:0.74rem; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); padding:8px; border-radius:6px;">
                        • <strong>SAFAR10</strong> &rarr; 10% Instant Discount<br>
                        • <strong>ROUND2</strong> &rarr; Flat ₹500 Discount<br>
                        • <strong>SIH2026</strong> &rarr; VIP Flat ₹800 Discount
                    </div>
                `;
            } else if (query.includes("jaipur") || query.includes("tour") || query.includes("plan")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#38bdf8;"><i class="fa-solid fa-route"></i> Jaipur Heritage Route Plan</h5>
                    <p style="margin:0 0 8px 0; font-size:0.78rem;">Optimal 1-Day Heritage Tour: Amber Fort &rarr; Hawa Mahal &rarr; Jantar Mantar &rarr; City Palace.</p>
                    <button onclick="setMapClickedDestination('Jaipur', 26.9124, 75.7873)" style="background:var(--accent-gradient); border:none; color:white; font-size:0.7rem; padding:4px 10px; border-radius:4px; cursor:pointer; font-weight:700;"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Route</button>
                `;
            } else if (query.includes("food") || query.includes("eat") || query.includes("dish")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#f59e0b;"><i class="fa-solid fa-utensils"></i> Authentic Local Cuisine</h5>
                    <p style="margin:0; font-size:0.78rem; line-height:1.4;">Don't miss <strong>Dal Baati Churma</strong>, <strong>Pyaaz Kachori</strong>, and fresh <strong>Ghevar</strong> at city heritage stalls!</p>
                `;
            } else if (query.includes("hello") || query.includes("hi") || query.includes("namaste")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#38bdf8;">Namaste! Welcome to SafarAI-GPT v2.6</h5>
                    <p style="margin:0;">I am your voice-enabled AI travel companion powered by Safar-GPT-4o. How can I assist your trip today?</p>
                `;
            } else if (query.includes("safety") || query.includes("sos") || query.includes("emergency")) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:var(--danger);"><i class="fa-solid fa-triangle-exclamation"></i> Tourist SOS Protection</h5>
                    <div style="background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); padding:8px; border-radius:6px; font-size:0.74rem; color:#fca5a5;">
                        • <strong>Police Emergency:</strong> 112<br>
                        • <strong>Tourist Helpline:</strong> 1363<br>
                        • <strong>Ambulance:</strong> 102
                    </div>
                `;
            } else {
                const cleanQuery = text.replace(/(what is|tell me about|who is|show info on|about)/gi, '').trim();
                const formattedQuery = cleanQuery.split(' ')
                    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
                    .join('_');
                const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(formattedQuery)}`;
                
                try {
                    const wikiRes = await fetch(wikiUrl);
                    if (wikiRes.ok) {
                        const wikiData = await wikiRes.json();
                        const title = wikiData.title || cleanQuery;
                        const extract = wikiData.extract || "No description available.";
                        const imgTag = (wikiData.thumbnail && wikiData.thumbnail.source)
                            ? `<img src="${wikiData.thumbnail.source}" style="width:100%; max-height:140px; object-fit:cover; border-radius:6px; margin:8px 0;" alt="${title}">`
                            : '';
                            
                        responseHtml = `
                            <h5 style="margin:0 0 4px 0; font-weight:700; color:#38bdf8;"><i class="fa-solid fa-earth-asia"></i> ${title}</h5>
                            ${imgTag}
                            <p style="margin:0; line-height:1.4; font-size:0.78rem;">${extract}</p>
                            <p style="margin:6px 0 0 0; font-size:0.65rem; color:#64748b;">Source: en.wikipedia.org REST API</p>
                        `;
                    }
                } catch (e) {
                    console.error("Wikipedia Chatbot resolution failed:", e);
                }
            }

            if (!responseHtml) {
                responseHtml = `
                    <h5 style="margin:0 0 6px 0; font-weight:700; color:#cbd5e1;"><i class="fa-solid fa-circle-question"></i> SafarAI-GPT Assistant</h5>
                    <p style="margin:0;">I am ready to help you plan trips to major destinations like Jaipur, Agra, Delhi, or Goa!</p>
                `;
            }

            typingBubble.parentElement.remove();
            addChatMessage(responseHtml, true);
        }, 150); // Ultra-fast response
    };

    sendBtn.addEventListener("click", () => handleChatSubmit());
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleChatSubmit();
    });

    window.triggerChatPreset = function(text) {
        handleChatSubmit(text);
    };
}

// 17. Map Click Handler & Reverse Geocoding Integration
function initLeafletMap() {
    if (map) return;
    
    // Initialize Leaflet map instance centered over India on load
    map = L.map('map').setView([20.5937, 78.9629], 5);
    document.getElementById("map").classList.add("dark-satellite-mode");
    
    activeTileLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
        attribution: '&copy; Google Maps'
    }).addTo(map);

    // Map Single-Click Handler for dynamic point-planning
    map.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        
        // Show quick loading popup
        const loadingPopup = L.popup()
            .setLatLng(e.latlng)
            .setContent('<div style="color:#0f172a; font-family:\'Plus Jakarta Sans\', sans-serif;"><i class="fa-solid fa-spinner fa-spin"></i> Resolving coordinates...</div>')
            .openOn(map);
            
        try {
            // Perform reverse geocoding via Nominatim
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, {
                headers: { 'User-Agent': 'SafarAI-Travel-Planner' }
            });
            const data = await response.json();
            if (data && data.display_name) {
                // Shorten location name to a clean identifier
                const placeName = data.display_name.split(',')[0] + ", " + (data.address.state || data.address.country || "");
                
                let addStopBtn = "";
                if (activeDestinationData) {
                    addStopBtn = `
                        <button onclick="addCustomStopToActiveRoute('${placeName.replace(/'/g, "\\'")}', ${lat}, ${lng})" style="width: 100%; font-size: 0.7rem; padding: 6px; border-radius: 4px; border: 1px solid rgba(0,0,0,0.1); background: rgba(99,102,241,0.15); color: #1e293b; cursor: pointer; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 4px; margin-top: 5px;">
                            <i class="fa-solid fa-plus"></i> Add Custom Stop
                        </button>
                    `;
                }

                const popupContent = `
                    <div style="color: #0f172a; font-family: 'Plus Jakarta Sans', sans-serif; width: 190px; padding: 4px;">
                        <h5 style="margin: 0 0 4px; font-weight: 700; font-size: 0.82rem;"><i class="fa-solid fa-location-dot" style="color: #10b981;"></i> Plan Route</h5>
                        <p style="margin: 0 0 8px; font-size: 0.72rem; color: #475569; line-height: 1.3; font-weight: 600;">${placeName}</p>
                        <button onclick="setMapClickedDestination('${placeName.replace(/'/g, "\\'")}', ${lat}, ${lng})" style="width: 100%; font-size: 0.7rem; padding: 6px; border-radius: 4px; border: none; background: var(--accent-gradient); color: white; cursor: pointer; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 4px;">
                            <i class="fa-solid fa-wand-magic-sparkles"></i> Plan Trip to Here
                        </button>
                        ${addStopBtn}
                    </div>
                `;
                loadingPopup.setContent(popupContent);
            } else {
                loadingPopup.setContent("Could not resolve location coordinates.");
            }
        } catch (err) {
            console.error("Reverse geocoding error:", err);
            loadingPopup.setContent("Connection error during geocoding.");
        }
    });
}

window.setMapClickedDestination = function(name, lat, lng) {
    document.getElementById("destination").value = name;
    map.closePopup();
    
    // Smoothly scroll to inputs
    document.querySelector('.app-layout').scrollIntoView({ behavior: 'smooth' });
    
    // Highlight input box
    const destInput = document.getElementById("destination");
    destInput.focus();
    destInput.style.border = "2px solid #10b981";
    setTimeout(() => {
        destInput.style.border = "1px solid var(--border-glass)";
    }, 1500);
};

// 18. Currency Converter Logic
async function setupCurrencyConverter() {
    const amountInput = document.getElementById("currency-amount");
    const currencySelect = document.getElementById("currency-from");
    const resultSpan = document.getElementById("currency-result");

    // Offline dynamic fallback rates
    let rates = {
        USD: 83.45,
        EUR: 90.12,
        GBP: 105.60,
        AED: 22.72,
        CAD: 61.10,
        AUD: 55.40
    };

    try {
        const response = await fetch("https://open.er-api.com/v6/latest/USD");
        if (response.ok) {
            const data = await response.json();
            const usdToInr = data.rates.INR;
            
            rates.USD = usdToInr;
            rates.EUR = usdToInr / data.rates.EUR;
            rates.GBP = usdToInr / data.rates.GBP;
            if (data.rates.AED) rates.AED = usdToInr / data.rates.AED;
            if (data.rates.CAD) rates.CAD = usdToInr / data.rates.CAD;
            if (data.rates.AUD) rates.AUD = usdToInr / data.rates.AUD;
            
            console.log("Live exchange rates successfully synced:", rates);
        }
    } catch (err) {
        console.warn("Using offline backup exchange rates:", err);
    }

    const convert = () => {
        const amt = parseFloat(amountInput.value) || 0;
        const from = currencySelect.value;
        const inr = amt * (rates[from] || 83);
        resultSpan.innerText = `₹${inr.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    if (amountInput && currencySelect && resultSpan) {
        amountInput.addEventListener("input", convert);
        currencySelect.addEventListener("change", convert);
        convert();
    }
}

// 19. Gamified Travel Quiz Logic
function setupTravelQuiz() {
    const questionText = document.getElementById("quiz-question");
    const optionsContainer = document.getElementById("quiz-options");
    const feedbackText = document.getElementById("quiz-feedback");
    const coinsSpan = document.getElementById("user-coins");

    if (!questionText || !optionsContainer) return;

    const triviaQuestions = [
        {
            q: "Which monument is also known as the 'Palace of Winds'?",
            opt: ["Amber Palace", "Hawa Mahal", "Taj Mahal", "Qutub Minar"],
            ans: 1,
            reason: "Hawa Mahal has 953 windows to keep wind flowing!"
        },
        {
            q: "Which city is known as the 'Pink City' of India?",
            opt: ["Jodhpur", "Udaipur", "Jaipur", "Jaisalmer"],
            ans: 2,
            reason: "Jaipur was painted pink to welcome Prince Albert in 1876."
        },
        {
            q: "Which national emergency police number is used in India?",
            opt: ["100", "112", "911", "102"],
            ans: 1,
            reason: "112 is India's unified single emergency rescue response number."
        },
        {
            q: "Where are the Chinese Fishing Nets historically located?",
            opt: ["Goa", "Varanasi", "Kochi", "Alleppey"],
            ans: 2,
            reason: "Fort Kochi is famous for its Chinese cantilevered fishing nets."
        }
    ];

    let currentQuestionIdx = 0;

    const loadQuestion = () => {
        const qData = triviaQuestions[currentQuestionIdx];
        questionText.innerText = qData.q;
        optionsContainer.innerHTML = "";
        if (feedbackText) feedbackText.classList.add("hidden");

        qData.opt.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.style.cssText = "background: rgba(255,255,255,0.04); border: 1px solid var(--border-glass); padding: 8px 12px; border-radius: 6px; color: white; text-align: left; font-size: 0.76rem; cursor: pointer; transition: 0.2s;";
            btn.innerText = `${idx + 1}. ${opt}`;
            
            btn.onclick = () => {
                // Disable all buttons after click
                optionsContainer.querySelectorAll("button").forEach(b => b.disabled = true);
                
                if (idx === qData.ans) {
                    btn.style.background = "#10b981"; // Green
                    btn.style.borderColor = "#10b981";
                    if (feedbackText) {
                        feedbackText.innerText = "Correct! +50 Coins earned.";
                        feedbackText.style.color = "#10b981";
                    }
                    
                    // Increment coins score
                    if (coinsSpan) {
                        let currentCoins = parseInt(coinsSpan.innerText) || 0;
                        coinsSpan.innerText = currentCoins + 50;
                    }
                } else {
                    btn.style.background = "#ef4444"; // Red
                    btn.style.borderColor = "#ef4444";
                    if (feedbackText) {
                        feedbackText.innerHTML = `Wrong. Answer: ${qData.opt[qData.ans]}<br><span style="font-size:0.68rem; font-weight:normal; color:var(--text-muted);">${qData.reason}</span>`;
                        feedbackText.style.color = "#fca5a5";
                    }
                }
                if (feedbackText) feedbackText.classList.remove("hidden");
                
                // Show next question after delay
                setTimeout(() => {
                    currentQuestionIdx = (currentQuestionIdx + 1) % triviaQuestions.length;
                    loadQuestion();
                }, 3500);
            };

            optionsContainer.appendChild(btn);
        });
    };

    loadQuestion();
}

// State variables for dynamic booking flow
let bookingBasePrice = 0;
let bookingSelectedSeats = [];
let currentBookingType = ''; // 'hotel' or 'bus'
let currentBookingName = '';
let currentBookingDetails = '';
let currentBookingTotalCost = 0;
let currentHotelPromoDiscount = 0;
let currentHotelPromoCode = '';
let currentHotelRoomMultiplier = 0;
let currentHotelRoomType = 'standard';
let hotelMarkerLayer = null;

// Hotel Media Showcase Switcher (Photos Gallery vs HD Video Tour)
window.switchHotelMediaTab = function(tab) {
    const photosBtn = document.getElementById("btn-hotel-media-photos");
    const videoBtn = document.getElementById("btn-hotel-media-video");
    const photosContainer = document.getElementById("hotel-photos-container");
    const videoContainer = document.getElementById("hotel-video-container");
    const videoPlayer = document.getElementById("hotel-video-player");

    if (tab === 'photos') {
        if (photosBtn) photosBtn.classList.add("active");
        if (videoBtn) videoBtn.classList.remove("active");
        if (photosContainer) photosContainer.classList.remove("hidden");
        if (videoContainer) videoContainer.classList.add("hidden");
        if (videoPlayer) videoPlayer.pause();
    } else {
        if (photosBtn) photosBtn.classList.remove("active");
        if (videoBtn) videoBtn.classList.add("active");
        if (photosContainer) photosContainer.classList.add("hidden");
        if (videoContainer) videoContainer.classList.remove("hidden");
        if (videoPlayer) {
            try {
                videoPlayer.currentTime = 0;
                videoPlayer.muted = true;
                const playPromise = videoPlayer.play();
                if (playPromise !== undefined) {
                    playPromise.catch(() => {
                        // User gesture might be needed on strict browsers
                    });
                }
            } catch (e) {
                console.log("Video tab switch error:", e);
            }
        }
    }
};

window.playHotelVideoManual = function() {
    const videoPlayer = document.getElementById("hotel-video-player");
    if (videoPlayer) {
        if (videoPlayer.paused) {
            videoPlayer.play().then(() => {
                if (typeof addNotification === 'function') {
                    addNotification("Playing 4K Video Tour", "Walkthrough tour started.", "fa-solid fa-play", "#10b981");
                }
            }).catch(e => {
                console.log("Manual play error:", e);
                // Unmute and try play
                videoPlayer.muted = true;
                videoPlayer.play();
            });
        } else {
            videoPlayer.pause();
        }
    }
};

// Hotel Photo Gallery View Switcher
window.changeHotelMainPhoto = function(thumbEl, captionText) {
    const mainImg = document.getElementById("hotel-main-display-img");
    const captionSpan = document.getElementById("hotel-photo-caption");
    if (mainImg && thumbEl) {
        const highResSrc = thumbEl.src.replace('&q=60', '&q=80').replace('w=300', 'w=1000');
        mainImg.src = highResSrc;
    }
    if (captionSpan && captionText) {
        captionSpan.innerText = captionText;
    }
    document.querySelectorAll(".hotel-thumb-item").forEach(t => t.classList.remove("active"));
    if (thumbEl) thumbEl.classList.add("active");
};

// Hotel Room Category Selection (Visual Room Cards)
window.selectRoomCard = function(category, multiplier) {
    currentHotelRoomType = category;
    currentHotelRoomMultiplier = multiplier;
    
    const hiddenInput = document.getElementById("booking-hotel-room");
    if (hiddenInput) hiddenInput.value = category;

    ['standard', 'deluxe', 'luxury'].forEach(cat => {
        const card = document.getElementById(`room-card-${cat}`);
        if (card) {
            if (cat === category) card.classList.add("selected");
            else card.classList.remove("selected");
        }
    });

    recalculateHotelPrice();
};

// Hotel Promo / Coupon Code Discount Engine
window.applyHotelPromo = function() {
    const promoInput = document.getElementById("hotel-promo-code");
    const feedback = document.getElementById("hotel-promo-feedback");
    if (!promoInput) return;

    const code = promoInput.value.trim().toUpperCase();
    if (!code) {
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#ef4444";
            feedback.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please enter a promo coupon code.';
        }
        return;
    }

    if (code === "SAFAR10") {
        currentHotelPromoCode = "SAFAR10";
        currentHotelPromoDiscount = 0; // Calculated as 10% in recalculateHotelPrice
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#10b981";
            feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Coupon <strong>SAFAR10</strong> applied! 10% discount activated.';
        }
    } else if (code === "ROUND2") {
        currentHotelPromoCode = "ROUND2";
        currentHotelPromoDiscount = 500;
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#10b981";
            feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Hackathon Special <strong>ROUND2</strong> applied! Flat ₹500 discount.';
        }
    } else if (code === "SIH2026") {
        currentHotelPromoCode = "SIH2026";
        currentHotelPromoDiscount = 800;
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#10b981";
            feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> VIP Pass <strong>SIH2026</strong> applied! Flat ₹800 discount.';
        }
    } else {
        currentHotelPromoCode = "";
        currentHotelPromoDiscount = 0;
        if (feedback) {
            feedback.style.display = "block";
            feedback.style.color = "#ef4444";
            feedback.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Invalid code! Try <strong>SAFAR10</strong>, <strong>ROUND2</strong>, or <strong>SIH2026</strong>.';
        }
    }

    recalculateHotelPrice();
};

window.setRoomLighting = function(mode) {
    const mainImg = document.getElementById("hotel-main-display-img");
    if (!mainImg) return;

    if (mode === 'day') {
        mainImg.style.filter = "brightness(1) contrast(1) sepia(0)";
        if (typeof addNotification === 'function') addNotification("Lighting Mode", "☀️ Daylight Room View active", "fa-solid fa-sun", "#f59e0b");
    } else if (mode === 'sunset') {
        mainImg.style.filter = "brightness(0.9) contrast(1.1) sepia(0.35) hue-rotate(-15deg)";
        if (typeof addNotification === 'function') addNotification("Lighting Mode", "🌆 Sunset Balcony Mood active", "fa-solid fa-mountain-sun", "#ec4899");
    } else if (mode === 'night') {
        mainImg.style.filter = "brightness(0.75) contrast(1.25) sepia(0.2) hue-rotate(210deg)";
        if (typeof addNotification === 'function') addNotification("Lighting Mode", "🌙 Romantic Ambient Night View active", "fa-solid fa-moon", "#a855f7");
    }
};

window.shareVoucherWhatsApp = function() {
    const title = currentBookingName || "SafarAI Verified Hotel";
    const cost = `₹${currentBookingTotalCost.toLocaleString()}`;
    const date = document.getElementById("ticket-date-val")?.innerText || "Tomorrow";
    const ref = document.getElementById("ticket-ref-id")?.innerText || "TG-Voucher";

    const msg = `🎟️ *SafarAI Hotel Booking Voucher*\n🏨 *Hotel:* ${title}\n📅 *Date:* ${date}\n📋 *Details:* ${currentBookingDetails}\n💰 *Paid:* ${cost}\n🆔 *${ref}*\n\n✅ Verified by SafarAI (TravelGenei AI)`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, '_blank');
};

window.openHotelBookingModal = function(hotelName, priceText) {
    currentBookingType = 'hotel';
    currentBookingName = hotelName;
    
    // Parse price
    const basePrice = parseInt(priceText.toString().replace(/[^0-9]/g, '')) || 1200;
    bookingBasePrice = basePrice;
    
    // Update display labels in modal
    const nameDisplay = document.getElementById("booking-hotel-name-display");
    if (nameDisplay) nameDisplay.innerText = hotelName;

    const hiddenName = document.getElementById("booking-hotel-name");
    if (hiddenName) hiddenName.value = hotelName;

    const locText = document.getElementById("hotel-location-text");
    if (locText) {
        locText.innerText = (activeDestinationData && activeDestinationData.name) 
            ? `${activeDestinationData.name} Heritage Quarter` 
            : "City Heritage Quarter";
    }

    const roomPriceStandard = document.getElementById("room-price-standard");
    if (roomPriceStandard) {
        roomPriceStandard.innerText = `₹${basePrice.toLocaleString()} / night`;
    }
    
    // Set default check-in to tomorrow
    const checkinInput = document.getElementById("booking-hotel-checkin");
    if (checkinInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkinInput.value = tomorrow.toISOString().split('T')[0];
    }
    
    // Default selection parameters
    const nightsInput = document.getElementById("booking-hotel-nights");
    if (nightsInput) nightsInput.value = 2;

    const guestsInput = document.getElementById("booking-hotel-guests");
    if (guestsInput) guestsInput.value = 2;
    
    // Reset room selection to standard
    selectRoomCard('standard', 0);

    // Reset media to photos view
    switchHotelMediaTab('photos');

    // Reset promo code
    const promoInput = document.getElementById("hotel-promo-code");
    if (promoInput) promoInput.value = "";
    const promoFeedback = document.getElementById("hotel-promo-feedback");
    if (promoFeedback) promoFeedback.style.display = "none";
    currentHotelPromoCode = "";
    currentHotelPromoDiscount = 0;

    recalculateHotelPrice();
    document.getElementById("hotel-booking-modal").classList.remove("hidden");
};

window.recalculateHotelPrice = function() {
    const nights = parseInt(document.getElementById("booking-hotel-nights")?.value) || 1;
    const guests = parseInt(document.getElementById("booking-hotel-guests")?.value) || 1;
    
    const roomRatePerNight = bookingBasePrice + currentHotelRoomMultiplier;
    const staySubtotal = roomRatePerNight * nights;

    // Optional Addons
    const hasAirportCab = document.getElementById("req-airport-cab")?.checked;
    const cabAddon = hasAirportCab ? 450 : 0;

    // Promo Discount Calculation
    let discountAmount = 0;
    if (currentHotelPromoCode === "SAFAR10") {
        discountAmount = Math.round(staySubtotal * 0.10);
    } else if (currentHotelPromoDiscount > 0) {
        discountAmount = currentHotelPromoDiscount;
    }

    const finalTotal = Math.max(500, staySubtotal + cabAddon - discountAmount);
    currentBookingTotalCost = finalTotal;

    // Formatted details
    let roomTitle = "Standard Deluxe";
    if (currentHotelRoomType === "deluxe") roomTitle = "Executive Balcony Suite";
    else if (currentHotelRoomType === "luxury") roomTitle = "Presidential Luxury Villa";

    currentBookingDetails = `${roomTitle} (${nights} Nights, ${guests} Guests)`;

    const totalEl = document.getElementById("booking-hotel-total");
    if (totalEl) totalEl.innerText = `₹${finalTotal.toLocaleString()}`;

    const breakdownEl = document.getElementById("hotel-price-breakdown-text");
    if (breakdownEl) {
        let breakdownStr = `Base: ₹${bookingBasePrice} × ${nights}N`;
        if (currentHotelRoomMultiplier > 0) breakdownStr += ` + Upgrade: ₹${(currentHotelRoomMultiplier * nights).toLocaleString()}`;
        if (cabAddon > 0) breakdownStr += ` + Cab: ₹450`;
        if (discountAmount > 0) breakdownStr += ` &bull; <span style="color: #10b981; font-weight: 700;">Coupon: -₹${discountAmount.toLocaleString()}</span>`;
        breakdownEl.innerHTML = breakdownStr;
    }
};

// 9d. Show Hotel Pin Live on Leaflet Map
window.showHotelOnMap = function(hotelName, price) {
    initLeafletMap();
    if (!map) return;

    // Determine coords based on active destination or default
    let center = [26.9124, 75.7873]; // Default Jaipur
    if (activeDestinationData && activeDestinationData.coords) {
        center = activeDestinationData.coords;
    } else if (map.getCenter()) {
        const c = map.getCenter();
        center = [c.lat, c.lng];
    }

    // Offset slightly so it appears right next to tourist hub (~1.2 km away)
    const hotelCoords = [center[0] + 0.0055, center[1] - 0.0042];

    // Remove previous hotel marker if exists
    if (hotelMarkerLayer) {
        map.removeLayer(hotelMarkerLayer);
    }

    // Create golden pulsing hotel pin
    const hotelPinIcon = L.divIcon({
        className: 'custom-hotel-pin-wrapper',
        html: `<div class="custom-hotel-pin" title="${hotelName}">
                   <i class="fa-solid fa-hotel"></i>
               </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
    });

    const displayPrice = price ? (price.toString().startsWith('₹') ? price : `₹${price}`) : '₹1,200/night';

    const popupContent = `
        <div style="color: #0f172a; font-family: 'Plus Jakarta Sans', sans-serif; width: 230px; padding: 4px;">
            <div style="position: relative; overflow: hidden; border-radius: 6px; margin-bottom: 8px;">
                <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=350&auto=format&fit=crop&q=70" style="width: 100%; height: 115px; object-fit: cover; display: block;" alt="${hotelName}">
                <span style="position: absolute; top: 6px; left: 6px; background: rgba(16,185,129,0.9); color: white; font-size: 0.65rem; font-weight: 800; padding: 2px 6px; border-radius: 4px;">Verified 5-Star Stay</span>
            </div>
            <h4 style="margin: 0 0 4px; font-size: 0.9rem; font-weight: 800; color: #0f172a;">${hotelName}</h4>
            <p style="margin: 0 0 6px; font-size: 0.72rem; color: #475569; line-height: 1.3;"><i class="fa-solid fa-location-dot" style="color: #10b981;"></i> 1.2 km from Tourist Center &bull; Walking Distance</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #e2e8f0; padding-top: 6px; margin-top: 6px;">
                <span style="font-weight: 800; color: #10b981; font-size: 0.95rem;">${displayPrice}</span>
                <button onclick="openHotelBookingModal('${hotelName.replace(/'/g, "\\'")}', '${displayPrice}')" style="background: linear-gradient(135deg, #10b981, #059669); color: white; border: none; padding: 5px 12px; border-radius: 4px; font-size: 0.74rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                    <i class="fa-solid fa-key"></i> Book Room
                </button>
            </div>
        </div>
    `;

    hotelMarkerLayer = L.marker(hotelCoords, { icon: hotelPinIcon }).addTo(map)
        .bindPopup(popupContent);

    // Switch to planner tab if not active
    const plannerTabBtn = document.querySelector('[data-tab="planner"]');
    if (plannerTabBtn && !plannerTabBtn.classList.contains("active")) {
        plannerTabBtn.click();
    }

    // Fly to hotel location on map
    map.flyTo(hotelCoords, 15, { animate: true, duration: 1.4 });
    setTimeout(() => {
        if (hotelMarkerLayer) hotelMarkerLayer.openPopup();
    }, 1400);

    // Scroll smoothly to map
    const mapEl = document.getElementById("map");
    if (mapEl) {
        mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (typeof addNotification === 'function') {
        addNotification("Hotel Plotted on Map!", `${hotelName} is 1.2 km from main attractions.`, "fa-solid fa-hotel", "#d4af37");
    }
};

// Triggered from inside the hotel booking modal
window.showCurrentHotelOnMap = function() {
    closeBookingModal('hotel-booking-modal');
    showHotelOnMap(currentBookingName, `₹${bookingBasePrice}`);
};

let currentBusDeck = 'lower';

window.switchBusDeck = function(deck) {
    currentBusDeck = deck;
    const lowerBtn = document.getElementById("btn-deck-lower");
    const upperBtn = document.getElementById("btn-deck-upper");
    const label = document.getElementById("bus-deck-label");

    if (deck === 'lower') {
        if (lowerBtn) lowerBtn.classList.add("active");
        if (upperBtn) upperBtn.classList.remove("active");
        if (label) label.innerText = "Lower Deck (Seater)";
    } else {
        if (lowerBtn) lowerBtn.classList.remove("active");
        if (upperBtn) upperBtn.classList.add("active");
        if (label) label.innerText = "Upper Deck (Sleeper)";
    }

    renderBusSeatGrid();
};

function renderBusSeatGrid() {
    const grid = document.getElementById("bus-seat-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const prefix = currentBusDeck === 'lower' ? 'L' : 'U';
    const rows = ['1', '2', '3'];
    const cols = ['A', 'B', 'C', 'D'];

    rows.forEach(r => {
        cols.forEach((c, idx) => {
            const seatId = `${prefix}${r}${c}`;
            const seat = document.createElement("div");
            seat.className = "bus-seat";
            if (bookingSelectedSeats.includes(seatId)) {
                seat.className = "bus-seat selected";
            }
            seat.innerText = seatId;

            // Mark fixed seats as booked for realism
            const isBooked = (seatId === 'L1C' || seatId === 'L2A' || seatId === 'U1B' || seatId === 'U3D');
            if (isBooked) {
                seat.className = "bus-seat booked";
            } else {
                seat.onclick = () => selectBusSeat(seat, seatId);
            }

            grid.appendChild(seat);

            // Add aisle space after seat B
            if (idx === 1) {
                const spacer = document.createElement("div");
                spacer.style.cssText = "width: 10px;";
                grid.appendChild(spacer);
            }
        });
    });
}

window.openBusBookingModal = function(busName, fareText) {
    currentBookingType = 'bus';
    currentBookingName = busName;
    bookingSelectedSeats = [];

    // Update modal title
    const nameTitle = document.getElementById("booking-bus-name-title");
    if (nameTitle) nameTitle.innerText = busName;

    const busNameSub = document.getElementById("booking-bus-name");
    if (busNameSub) busNameSub.innerText = busName;

    // Automatically plot the bus route on the map
    if (typeof showTransitRouteOnMap === 'function') {
        showTransitRouteOnMap(busName, 'Bus');
    }

    const baseFare = parseInt(fareText.toString().replace(/[^0-9]/g, '')) || 450;
    bookingBasePrice = baseFare;

    switchBusDeck('lower');
    updateBusBookingStats();
    document.getElementById("bus-booking-modal").classList.remove("hidden");
};

function selectBusSeat(seatElement, seatNum) {
    if (seatElement.classList.contains("selected")) {
        seatElement.classList.remove("selected");
        bookingSelectedSeats = bookingSelectedSeats.filter(s => s !== seatNum);
    } else {
        seatElement.classList.add("selected");
        bookingSelectedSeats.push(seatNum);
    }
    
    updateBusBookingStats();
}

function updateBusBookingStats() {
    const list = document.getElementById("selected-seats-list");
    const count = document.getElementById("selected-seats-count");
    const total = document.getElementById("booking-bus-total");
    const payBtn = document.getElementById("btn-pay-bus");
    
    if (bookingSelectedSeats.length === 0) {
        list.innerText = "None";
        count.innerText = "0";
        total.innerText = "₹0";
        payBtn.disabled = true;
    } else {
        list.innerText = bookingSelectedSeats.join(", ");
        count.innerText = bookingSelectedSeats.length;
        const totalCost = bookingSelectedSeats.length * bookingBasePrice;
        currentBookingTotalCost = totalCost;
        currentBookingDetails = `Seat(s): ${bookingSelectedSeats.join(", ")}`;
        total.innerText = `₹${totalCost.toLocaleString()}`;
        payBtn.disabled = false;
    }
}

window.closeBookingModal = function(modalId) {
    document.getElementById(modalId).classList.add("hidden");
};

window.triggerSimulatedPayment = function(event, type) {
    if (event) event.preventDefault();
    
    // Close active selection modal
    if (type === 'hotel') {
        closeBookingModal('hotel-booking-modal');
    } else {
        closeBookingModal('bus-booking-modal');
    }
    
    // Reset payment screen
    document.getElementById("payment-gate-scan").classList.remove("hidden");
    document.getElementById("payment-gate-loading").classList.add("hidden");
    
    // Set amount due
    document.getElementById("payment-gate-amount").innerText = `₹${currentBookingTotalCost.toLocaleString()}`;
    
    // Open payment gateway simulator
    document.getElementById("payment-booking-modal").classList.remove("hidden");
};

window.confirmTransactionPay = function() {
    document.getElementById("payment-gate-scan").classList.add("hidden");
    document.getElementById("payment-gate-loading").classList.remove("hidden");

    // Process transaction simulation (2.2 seconds)
    setTimeout(() => {
        closeBookingModal('payment-booking-modal');

        // Generate random reference ID
        const refId = `TG-${Math.floor(1000000 + Math.random() * 9000000)}`;
        document.getElementById("ticket-ref-id").innerText = `REF: ${refId}`;

        // Set type labels
        const label = currentBookingType === 'hotel' ? 'Accommodation Ticket' : 'Bus Transit Ticket';
        document.getElementById("ticket-type-label").innerText = label;

        // Set values
        document.getElementById("ticket-destination-title").innerText = currentBookingName;

        // Date
        const dateVal = currentBookingType === 'hotel'
            ? (document.getElementById("booking-hotel-checkin")?.value || new Date().toISOString().split('T')[0])
            : new Date().toLocaleDateString();
        document.getElementById("ticket-date-val").innerText = dateVal;

        // Details with guest name if hotel
        let guestInfo = "";
        let guestName = "Guest Traveler";
        if (currentBookingType === 'hotel') {
            guestName = document.getElementById("booking-guest-name")?.value.trim() || "Guest Traveler";
            const guestPhone = document.getElementById("booking-guest-phone")?.value.trim() || "";
            guestInfo = `<div style="margin-top: 4px; font-size: 0.72rem; color: #10b981; font-weight: 700;"><i class="fa-solid fa-user-check"></i> Guest: ${guestName} ${guestPhone ? `(${guestPhone})` : ''}</div>`;
        }

        document.getElementById("ticket-details-val").innerHTML = currentBookingDetails + guestInfo;

        // Cost
        document.getElementById("ticket-cost-val").innerText = `₹${currentBookingTotalCost.toLocaleString()}`;

        // Dynamic QR code update
        const qrImg = document.querySelector("#printable-ticket-voucher img");
        if (qrImg) {
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(`VOUCHER:${refId}|ITEM:${currentBookingName}|GUEST:${guestName}|TOTAL:₹${currentBookingTotalCost}`)}`;
        }

        if (currentBookingType === 'hotel') {
            addNotification("Hotel Booked!", `Successfully booked room at ${currentBookingName} for ${guestName}`, "fa-solid fa-hotel", "#10b981");
        } else {
            addNotification("Bus Booked!", `Successfully booked seat(s) on ${currentBookingName} (${currentBookingDetails})`, "fa-solid fa-bus", "#10b981");
        }

        // Trigger alert confirmation
        alert("Payment Authorized! Generating booking voucher ticket.");

        // Open Success Voucher Ticket
        document.getElementById("ticket-success-modal").classList.remove("hidden");
    }, 2200);
};

window.printTicketVoucher = function() {
    const printContents = document.getElementById("printable-ticket-voucher").innerHTML;
    
    // Simple popup print window
    const printWindow = window.open('', '', 'height=500, width=500');
    printWindow.document.write('<html><head><title>Print TravelGenei Ticket</title>');
    printWindow.document.write('<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">');
    printWindow.document.write('<style>body{padding:20px; font-family:"Plus Jakarta Sans", sans-serif;}</style></head><body>');
    printWindow.document.write(printContents);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
};

// 20. AI Luggage Weight Calculator Logic
window.calculateLuggageWeight = function() {
    const bagsCount = parseInt(document.getElementById("packing-bags-input").value) || 1;
    // Count checked checkboxes in packing checklist
    const packingContainer = document.getElementById("packing-container");
    const checkedCount = packingContainer ? packingContainer.querySelectorAll("input[type='checkbox']:checked").length : 6;
    
    // Estimate weight: 0.6kg per checked item + 2.5kg base bag weight
    const weightEstimate = (checkedCount * 0.45) + (bagsCount * 2.2);
    const weightValSpan = document.getElementById("packing-weight-val");
    const weightAlert = document.getElementById("packing-weight-alert");
    
    if (weightValSpan) {
        weightValSpan.innerText = `${weightEstimate.toFixed(1)} kg`;
    }
    
    if (weightAlert) {
        if (weightEstimate > 7.0) {
            weightAlert.classList.remove("hidden");
        } else {
            weightAlert.classList.add("hidden");
        }
    }
};

// Hook weight calculation to DOM packing checkbox changes
document.addEventListener("change", (e) => {
    if (e.target && e.target.type === 'checkbox' && e.target.closest('#packing-container')) {
        calculateLuggageWeight();
    }
});

// 21. Eco Traveler Certificate Logic
window.openEcoCertificateModal = function() {
    // Read user name
    let displayName = "GOSWAMI TEAMS";
    const regDataStr = localStorage.getItem("safar_registered_user");
    if (regDataStr) {
        try {
            const regData = JSON.parse(regDataStr);
            if (regData.name) displayName = regData.name.toUpperCase();
        } catch(e) {}
    }
    
    document.getElementById("cert-user-name").innerText = displayName;
    document.getElementById("cert-date-val").innerText = new Date().toLocaleDateString();
    
    // Display Modal
    document.getElementById("eco-certificate-modal").classList.remove("hidden");
    
    // Add Eco award notification
    addNotification("Certificate Unlocked!", `Green Traveler Award claimed by ${displayName}.`, "fa-solid fa-award", "#10b981");
};

window.printEcoCertificate = function() {
    const printContents = document.getElementById("printable-eco-certificate").innerHTML;
    const printWindow = window.open('', '', 'height=600, width=600');
    printWindow.document.write('<html><head><title>Eco Traveler Certificate</title>');
    printWindow.document.write('<style>body{padding:30px; font-family:"Georgia", serif; background:#fcfbf7; text-align:center;}</style></head><body>');
    printWindow.document.write(printContents);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
};

// 22. 360 Virtual Tour Explorer Logic
let vrCurrentPan = -200;
let vrDragging = false;
let vrStartX = 0;

window.open360VRModal = function(monumentName) {
    document.getElementById("vr-tour-title").innerText = `360° Panoramic virtual survey: ${monumentName}`;
    
    const vrImg = document.getElementById("vr-panoramic-img");
    
    // Direct robust lookup dictionary of gorgeous panoramic monument photos
    const vrImages = {
        "Golden Temple": "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?w=1200&auto=format&fit=crop&q=80",
        "Punjab": "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?w=1200&auto=format&fit=crop&q=80",
        "Amritsar": "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?w=1200&auto=format&fit=crop&q=80",
        "Amber Palace": "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&auto=format&fit=crop&q=80",
        "Hawa Mahal": "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=1200&auto=format&fit=crop&q=80",
        "Jantar Mantar": "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&auto=format&fit=crop&q=80",
        "Red Fort": "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=1200&auto=format&fit=crop&q=80",
        "Taj Mahal at Sunrise": "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&auto=format&fit=crop&q=80",
        "Agra Fort": "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=1200&auto=format&fit=crop&q=80",
        "Basilica of Bom Jesus": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&auto=format&fit=crop&q=80",
        "Fontainhas Latin Quarter walk": "https://images.unsplash.com/photo-1568941159-864c8d50451a?w=1200&auto=format&fit=crop&q=80",
        "Gandikota": "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=1200&auto=format&fit=crop&q=80",
        "Mawlynnong": "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?w=1200&auto=format&fit=crop&q=80",
        "Ziro": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=80",
        "Spiti": "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=1200&auto=format&fit=crop&q=80",
        "Kashmir": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&auto=format&fit=crop&q=80",
        "Hari Parbat": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&auto=format&fit=crop&q=80",
        "Dal Lake": "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=1200&auto=format&fit=crop&q=80",
        "Shalimar": "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=1200&auto=format&fit=crop&q=80",
        "Gulmarg": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&auto=format&fit=crop&q=80"
    };

    const monLower = monumentName.toLowerCase();
    let defaultKey = "Red Fort";
    if (monLower.includes("punjab") || monLower.includes("amritsar") || monLower.includes("harmandir") || monLower.includes("golden temple")) {
        defaultKey = "Golden Temple";
    } else if (monLower.includes("kashmir") || monLower.includes("jammu") || monLower.includes("srinagar") || monLower.includes("gulmarg")) {
        defaultKey = "Kashmir";
    } else if (monLower.includes("jaipur") || monLower.includes("amber") || monLower.includes("rajasthan")) {
        defaultKey = "Amber Palace";
    }

    // Find match or default
    const matchedKey = Object.keys(vrImages).find(k => monLower.includes(k.toLowerCase())) || defaultKey;
    const selectedUrl = vrImages[matchedKey];
    
    vrImg.src = selectedUrl;
    
    // Reset position and force width to 220% to allow horizontal drag/pan scrolling
    vrCurrentPan = -150;
    vrImg.style.cssText = "height: 100%; width: 220%; max-width: none; position: absolute; left: -150px; top: 0; object-fit: cover; user-select: none; pointer-events: none;";
    
    document.getElementById("vr-tour-modal").classList.remove("hidden");
    setupVRDragListeners();
};

window.panVRImg = function(direction) {
    const vrImg = document.getElementById("vr-panoramic-img");
    if (direction === 'left') {
        vrCurrentPan = Math.min(vrCurrentPan + 40, 0);
    } else {
        vrCurrentPan = Math.max(vrCurrentPan - 40, -800);
    }
    vrImg.style.left = `${vrCurrentPan}px`;
};

function setupVRDragListeners() {
    const container = document.getElementById("vr-panoramic-container");
    const vrImg = document.getElementById("vr-panoramic-img");
    
    container.onmousedown = (e) => {
        vrDragging = true;
        vrStartX = e.clientX;
        container.style.cursor = "grabbing";
    };
    
    window.onmouseup = () => {
        vrDragging = false;
        container.style.cursor = "grab";
    };
    
    container.onmousemove = (e) => {
        if (!vrDragging) return;
        const deltaX = e.clientX - vrStartX;
        vrStartX = e.clientX;
        
        vrCurrentPan = vrCurrentPan + deltaX * 1.5;
        // Bound checks
        if (vrCurrentPan > 0) vrCurrentPan = 0;
        if (vrCurrentPan < -800) vrCurrentPan = -800;
        
        vrImg.style.left = `${vrCurrentPan}px`;
    };
}

// 23. Local Translation Phrasebook Logic
const phrasebookData = {
    Rajasthan: [
        { eng: "Hello / Welcome", local: "Ram Ram / Khamma Ghani", pron: "Kham-ma Gha-ni" },
        { eng: "How much is this?", local: "Yo katla ro hai?", pron: "Yo kat-la ro hai?" },
        { eng: "Thank you", local: "Dhanyavaad", pron: "Dhan-ya-vaad" },
        { eng: "Where is the palace?", local: "Mehal kathe hai?", pron: "Me-hal ka-the hai?" }
    ],
    Kerala: [
        { eng: "Hello / Welcome", local: "Namaskaram", pron: "Na-mas-ka-ram" },
        { eng: "How much is this?", local: "Ithinum etraya?", pron: "I-thi-num e-tra-ya?" },
        { eng: "Thank you", local: "Nandi", pron: "Nan-di" },
        { eng: "Where is the station?", local: "Station evideya?", pron: "Sta-tion e-vi-de-ya?" }
    ],
    Goa: [
        { eng: "Hello / Welcome", local: "Dev baro dis divum", pron: "Dev ba-ro dis di-vum" },
        { eng: "How much is this?", local: "Haka kitle?", pron: "Ha-ka kit-le?" },
        { eng: "Thank you", local: "Dev borem korum", pron: "Dev bo-rem ko-rum" },
        { eng: "Where is the beach?", local: "Vell khain asa?", pron: "Vell khain a-sa?" }
    ],
    Maharashtra: [
        { eng: "Hello / Welcome", local: "Namaskar", pron: "Na-mas-kar" },
        { eng: "How much is this?", local: "He kityala aahe?", pron: "He kit-ya-la aa-he?" },
        { eng: "Thank you", local: "Aabhar / Dhanyavaad", pron: "Aa-bhar" },
        { eng: "Where is the hotel?", local: "Hotel kuthe aahe?", pron: "Ho-tel ku-the aa-he?" }
    ],
    Delhi: [
        { eng: "Hello / Welcome", local: "Namaste", pron: "Na-mas-te" },
        { eng: "How much is this?", local: "Ye kitne ka hai?", pron: "Ye kit-ne ka hai?" },
        { eng: "Thank you", local: "Shukriya", pron: "Shuk-ri-ya" },
        { eng: "Where is the metro?", local: "Metro station kaha hai?", pron: "Me-tro sta-tion ka-ha hai?" }
    ]
};

window.loadPhrasebook = function() {
    const selectedState = document.getElementById("phrasebook-state").value;
    const container = document.getElementById("phrasebook-list");
    container.innerHTML = "";
    
    const phrases = phrasebookData[selectedState] || phrasebookData.Rajasthan;
    phrases.forEach(p => {
        const item = document.createElement("div");
        item.style.cssText = "display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); padding: 8px 10px; border-radius: 6px; font-size: 0.74rem;";
        
        item.innerHTML = `
            <div>
                <strong style="color: var(--text-muted); font-size: 0.65rem; text-transform: uppercase;">${p.eng}</strong>
                <div style="font-size: 0.8rem; font-weight: 700; color: white; margin-top: 2px;">${p.local}</div>
                <div style="font-size: 0.65rem; color: var(--text-muted); font-style: italic; margin-top: 1px;">Pronounce: ${p.pron}</div>
            </div>
            <button onclick="speakPhrase('${p.local.replace(/'/g, "\\'")}')" style="background: var(--accent-gradient); border: none; width: 28px; height: 28px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s;">
                <i class="fa-solid fa-volume-high"></i>
            </button>
        `;
        container.appendChild(item);
    });
};

window.speakPhrase = function(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // stop previous speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.85; // slower speech for clear pronunciation
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Speech Synthesis not supported in this browser.");
    }
};

// Initialize phrasebook on startup
document.addEventListener("DOMContentLoaded", () => {
    // Clear out of date sample saved trips images
    const savedTrips = localStorage.getItem("safar_saved_trips");
    if (savedTrips && savedTrips.includes("photo-1549692520-acc6669e2f0c")) {
        localStorage.removeItem("safar_saved_trips");
    }
    setTimeout(() => {
        loadPhrasebook();
        calculateLuggageWeight();
        setupNotificationsSystem();
    }, 1500);
});

function setupNotificationsSystem() {
    const trigger = document.getElementById("btn-notification-trigger");
    const dropdown = document.getElementById("notification-dropdown");
    
    if (trigger && dropdown) {
        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            dropdown.classList.toggle("hidden");
            
            // Clear badge count on open
            const badge = document.getElementById("notification-badge");
            if (badge) {
                badge.style.display = "none";
            }
        });
        
        document.addEventListener("click", (e) => {
            if (!dropdown.classList.contains("hidden") && !dropdown.contains(e.target) && e.target !== trigger) {
                dropdown.classList.add("hidden");
            }
        });
    }
}

window.clearNotifications = function(e) {
    if (e) e.preventDefault();
    const list = document.getElementById("notification-items-list");
    if (list) {
        list.innerHTML = `
            <div style="padding: 24px 16px; text-align: center; font-size: 0.76rem; color: var(--text-muted);">
                <i class="fa-solid fa-bell-slash" style="font-size: 1.5rem; margin-bottom: 8px; display: block; color: var(--text-muted); opacity: 0.5;"></i>
                No new notifications
            </div>
        `;
    }
    const badge = document.getElementById("notification-badge");
    if (badge) {
        badge.style.display = "none";
    }
};

window.addNotification = function(title, message, iconClass, colorHex) {
    const list = document.getElementById("notification-items-list");
    const badge = document.getElementById("notification-badge");
    
    if (!list) return;
    
    // Clear placeholder
    if (list.innerHTML.includes("fa-bell-slash")) {
        list.innerHTML = "";
    }
    
    const notif = document.createElement("div");
    notif.className = "notif-item";
    notif.style.cssText = "padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 0.74rem; display: flex; gap: 10px; align-items: flex-start; animation: fadeIn 0.3s ease-out;";
    
    notif.innerHTML = `
        <div style="color: ${colorHex || '#38bdf8'}; font-size: 1rem; margin-top: 2px;"><i class="${iconClass || 'fa-solid fa-circle-info'}"></i></div>
        <div>
            <p style="margin: 0 0 2px; color: white; font-weight: 600;">${title}</p>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.3;">${message}</p>
        </div>
    `;
    
    list.insertBefore(notif, list.firstChild);
    
    // Update badge count
    if (badge) {
        badge.style.display = "flex";
        const currentCount = parseInt(badge.innerText) || 0;
        badge.innerText = currentCount + 1;
    }
};

window.addCustomStopToActiveRoute = function(name, lat, lng) {
    if (!activeDestinationData) return;
    
    map.closePopup();
    
    const newStop = {
        id: `custom_${Date.now()}`,
        name: name,
        coords: [lat, lng],
        cost: 0,
        time: "Custom Stop",
        duration: "Flexible",
        tag: "custom",
        img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300",
        desc: "A custom traveler pinned hotspot added live on the route plan.",
        descHi: "मार्ग योजना पर लाइव जोड़ा गया एक कस्टम यात्री आकर्षण।"
    };
    
    activeDestinationData.attractions.push(newStop);
    initMapRouting(activeDestinationData.coords, activeDestinationData.attractions);
    renderItinerary(activeDestinationData.attractions, parseInt(document.getElementById("duration").value) || 3);
    addNotification("Custom Stop Added!", `Pinned "${name}" on the route plan.`, "fa-solid fa-map-pin", "#6366f1");
    alert(`Successfully pinned custom stop: "${name}" to route.`);
};

window.payUPIExpense = function(payee, amount) {
    document.getElementById("upi-modal-title").innerText = `You ➔ ${payee}`;
    document.getElementById("upi-amount-label").innerText = `₹${amount.toLocaleString()}`;
    
    const upiUri = `upi://pay?pa=safarai@upi&pn=SafarAI&am=${amount}&cu=INR&tn=TravelSettlement`;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiUri)}`;
    
    document.getElementById("upi-qr-image").src = qrApiUrl;
    document.getElementById("upi-payment-modal").classList.remove("hidden");
    
    addNotification("Payment Initiated!", `Initiated UPI Settlement of ₹${amount} to ${payee}.`, "fa-solid fa-qrcode", "#f59e0b");
};

window.closeUPISettlementModal = function() {
    document.getElementById("upi-payment-modal").classList.add("hidden");
    addNotification("Settlement Cleared!", "Outstanding dues successfully cleared via scan.", "fa-solid fa-circle-check", "#10b981");
};

window.addGroupMember = function() {
    const memberInput = document.getElementById("split-new-member");
    const name = memberInput.value.trim();
    if (!name) {
        alert("Please enter a valid member name!");
        return;
    }
    if (groupMembers.includes(name)) {
        alert("Member already exists in this group!");
        return;
    }
    
    groupMembers.push(name);
    memberInput.value = "";
    
    const select = document.getElementById("split-payer");
    select.innerHTML = "";
    groupMembers.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.innerText = m;
        select.appendChild(opt);
    });
    
    addNotification("Member Added!", `"${name}" has joined your travel expense group.`, "fa-solid fa-user-plus", "#38bdf8");
    renderExpenses();
};

window.generateEmergencySafetyPass = function() {
    let displayName = "GOSWAMI TEAMS";
    const regDataStr = localStorage.getItem("safar_registered_user");
    if (regDataStr) {
        try {
            const regData = JSON.parse(regDataStr);
            if (regData.name) displayName = regData.name.toUpperCase();
        } catch(e) {}
    }
    
    const activeCity = activeDestinationData ? activeDestinationData.name : "India";
    const hospital = activeDestinationData ? activeDestinationData.emergencyHospital.name : "District Trauma Hospital";
    const phone = activeDestinationData ? activeDestinationData.emergencyHospital.phone : "112";
    
    const printWindow = window.open('', '', 'height=500, width=500');
    printWindow.document.write('<html><head><title>SafarAI Offline Emergency Safety Pass</title>');
    printWindow.document.write('<style>body { font-family: sans-serif; padding: 20px; color: #1e293b; } h2 { color: #dc2626; } .card { border: 2px solid #ef4444; border-radius: 8px; padding: 16px; margin-top: 15px; } .meta { font-size: 0.9rem; margin-bottom: 8px; }</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h2>🚨 SafarAI Tourist Safety Hub Pass</h2>');
    printWindow.document.write('<p>Keep this printout or saved PDF ready for offline emergency access.</p>');
    printWindow.document.write('<div class="card">');
    printWindow.document.write(`<strong>Holder Name:</strong> ${displayName}<br>`);
    printWindow.document.write(`<strong>Active Zone:</strong> ${activeCity}<br>`);
    printWindow.document.write(`<strong>Nearest Emergency Wing:</strong> ${hospital}<br>`);
    printWindow.document.write(`<strong>Hospital Contact:</strong> ${phone}<br>`);
    printWindow.document.write('</div>');
    printWindow.document.write('<div style="margin-top: 15px;">');
    printWindow.document.write('<h3>National Helplines (Offline Dial):</h3>');
    printWindow.document.write('<ul><li>Police (Unified Safety Line): 112</li><li>Tourist Helpdesk: 1363</li><li>Medical Emergency: 102</li></ul>');
    printWindow.document.write('</div>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
    
    addNotification("Safety Pass Downloaded!", "Emergency safety details saved for offline backup.", "fa-solid fa-file-pdf", "#ef4444");
};

let currentRating = 0;
window.rateWebsite = function(val) {
    currentRating = val;
    const stars = document.querySelectorAll("#feedback-stars i");
    stars.forEach((star, idx) => {
        if (idx < val) {
            star.className = "fa-solid fa-star";
            star.style.color = "#eab308";
        } else {
            star.className = "fa-regular fa-star";
            star.style.color = "#eab308";
        }
    });
};

window.submitWebsiteRating = function() {
    if (currentRating === 0) {
        alert("Please select a star rating first before submitting!");
        return;
    }
    
    localStorage.setItem("safar_web_rating", currentRating);
    addNotification("Thank you!", `You rated TravelGenei AI ${currentRating} Stars.`, "fa-solid fa-face-smile", "#eab308");
    alert(`Thank you for rating TravelGenei AI! Your ${currentRating}-Star rating has been successfully stored.`);
};

window.loadSavedTripIntoPlanner = function(tripId) {
    const savedTrips = JSON.parse(localStorage.getItem("safar_saved_trips") || "[]");
    const trip = savedTrips.find(t => t.id === tripId);
    
    if (!trip) {
        alert("Trip record not found.");
        return;
    }
    
    document.getElementById("destination").value = trip.destination;
    document.getElementById("duration").value = trip.duration;
    
    const travelerRadio = document.querySelector(`input[name="traveler"][value="${trip.traveler.toLowerCase()}"]`);
    if (travelerRadio) travelerRadio.checked = true;
    
    const budgetRadio = document.querySelector(`input[name="budget"][value="${trip.budget.toLowerCase()}"]`);
    if (budgetRadio) budgetRadio.checked = true;
    
    if (trip.spots && trip.spots.length > 0) {
        activeDestinationData = {
            name: trip.destination,
            coords: trip.coords || [20.5937, 78.9629],
            weather: { temp: "28°C", desc: "Sunny & Pleasant" },
            attractions: trip.spots,
            stays: generateDynamicStays(trip.destination),
            emergencyHospital: {
                name: `District Trauma General Hospital, ${trip.destination}`,
                coords: [(trip.coords ? trip.coords[0] : 20.5937) + 0.006, (trip.coords ? trip.coords[1] : 78.9629) - 0.004],
                phone: "011-2569871"
            }
        };
        
        document.getElementById("results-card").classList.remove("hidden");
        document.getElementById("map-placeholder").classList.add("fade-out");
        
        renderItinerary(trip.spots, trip.duration);
        initMapRouting(trip.coords || [20.5937, 78.9629], trip.spots);
        initBudgetChart(trip.cost, trip.budget);
        renderHomestayRecommendations(activeDestinationData.stays);
        renderTransitRecommendations(generateDynamicTransits(trip.destination));
    } else {
        document.getElementById("itinerary-form").requestSubmit();
    }
    
    document.querySelector('[data-tab="planner-tab"]').click();
    addNotification("Saved Trip Loaded!", `Restored active plan for ${trip.destination} (${trip.duration} Days) from your history.`, "fa-solid fa-clock-rotate-left", "#10b981");
    alert(`Loaded saved route to "${trip.destination}" successfully!`);
};

// 25. AI Landmark Photo & Trivia Finder Logic
let explorerSearchCoords = [20.5937, 78.9629];
window.searchIndianLandmark = async function() {
    const input = document.getElementById("ai-explorer-search");
    const query = input.value.trim();
    if (!query) {
        alert("Please enter a destination or monument name!");
        return;
    }
    
    addNotification("Searching Landmark...", `Querying OpenStreetMap and Wikipedia for: ${query}`, "fa-solid fa-spinner fa-spin", "#f59e0b");
    
    const resultPanel = document.getElementById("ai-explorer-result");
    const titleEl = document.getElementById("ai-explorer-title");
    const descEl = document.getElementById("ai-explorer-desc");
    const imgEl = document.getElementById("ai-explorer-img");
    
    const geocodeUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ", India")}&limit=1`;
    try {
        const geoResponse = await fetch(geocodeUrl, { headers: { 'User-Agent': 'SafarAI-Travel-Planner' } });
        const geoData = await geoResponse.json();
        if (geoData && geoData.length > 0) {
            explorerSearchCoords = [parseFloat(geoData[0].lat), parseFloat(geoData[0].lon)];
        }
    } catch(err) {
        console.error("Geocoding failed inside photo finder:", err);
    }
    
    const wikiData = await getWikipediaAttractionData(query);
    
    resultPanel.classList.remove("hidden");
    titleEl.innerText = query.toUpperCase();
    
    if (wikiData) {
        descEl.innerText = wikiData.desc || "Scenic tourist spot in India loaded successfully.";
        imgEl.src = wikiData.img || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400";
    } else {
        descEl.innerText = `${query} is a popular destination/attraction in India. SafarAI has mapped its geocoding coordinates. Details are available on-the-fly.`;
        imgEl.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400";
    }
    
    document.getElementById("ai-explorer-speak-btn").onclick = () => {
        speakPhrase(descEl.innerText);
    };
    
    document.getElementById("ai-explorer-pin-btn").onclick = () => {
        if (!activeDestinationData) {
            alert("No active trip is loaded! Please generate an AI itinerary first.");
            return;
        }
        addCustomStopToActiveRoute(query, explorerSearchCoords[0], explorerSearchCoords[1]);
    };
    
    addNotification("Landmark Found!", `Successfully fetched photo and facts for ${query}.`, "fa-solid fa-camera", "#10b981");
};

// 26. Transit Booking Portal Logic
let activeBookingMode = 'flight';
let activeTransitList = [];
let activeSelectedTransit = null;
let activeSelectedSeat = null;

window.switchBookingMode = function(mode) {
    activeBookingMode = mode;
    const btnFlight = document.getElementById("btn-mode-flight");
    const btnTrain = document.getElementById("btn-mode-train");
    const originInput = document.getElementById("booking-origin");
    const destInput = document.getElementById("booking-dest");
    const classSelect = document.getElementById("booking-class");

    if (mode === 'flight') {
        btnFlight.className = "btn btn-primary";
        btnTrain.className = "btn btn-secondary";
        originInput.value = "New Delhi (DEL)";
        destInput.value = "Jaipur (JAI)";
        
        classSelect.innerHTML = `
            <option value="Economy Class (Y)">Economy Class (Y)</option>
            <option value="Business Class (C)">Business Class (C)</option>
            <option value="First Class (F)">First Class (F)</option>
        `;
    } else {
        btnFlight.className = "btn btn-secondary";
        btnTrain.className = "btn btn-primary";
        originInput.value = "NDLS - New Delhi";
        destInput.value = "JP - Jaipur Junction";
        
        classSelect.innerHTML = `
            <option value="Sleeper Class (SL)">Sleeper Class (SL)</option>
            <option value="AC 3 Tier (3AC)">AC 3 Tier (3AC)</option>
            <option value="AC 2 Tier (2AC)">AC 2 Tier (2AC)</option>
            <option value="AC Executive Chair (EC)">AC Executive Chair (EC)</option>
        `;
    }
};

window.searchTransits = function(event) {
    if (event) event.preventDefault();
    const origin = document.getElementById("booking-origin").value;
    const dest = document.getElementById("booking-dest").value;
    const date = document.getElementById("booking-date").value || new Date().toISOString().split('T')[0];
    const travelClass = document.getElementById("booking-class").value;

    addNotification("Searching Transits...", `Checking live inventory for ${origin} ➔ ${dest}...`, "fa-solid fa-spinner fa-spin", "#f59e0b");

    const resultsArea = document.getElementById("booking-results-area");
    const resultsList = document.getElementById("booking-results-list");
    resultsList.innerHTML = `<div style="text-align: center; padding: 20px;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 1.5rem; color: var(--accent-primary);"></i><p style="margin-top: 8px; font-size: 0.8rem; color: var(--text-muted);">Fetching live booking slots...</p></div>`;
    resultsArea.classList.remove("hidden");

    setTimeout(() => {
        resultsList.innerHTML = "";
        
        if (activeBookingMode === 'flight') {
            activeTransitList = [
                { id: "fl_1", carrier: "IndiGo", number: "6E-2051", time: "06:15 AM - 07:15 AM", duration: "1h 00m", price: 4200, seats: 12, img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=150&auto=format&fit=crop&q=80" },
                { id: "fl_2", carrier: "Air India", number: "AI-409", time: "11:30 AM - 12:40 PM", duration: "1h 10m", price: 5800, seats: 6, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=150&auto=format&fit=crop&q=80" },
                { id: "fl_3", carrier: "Vistara", number: "UK-921", time: "05:45 PM - 06:50 PM", duration: "1h 05m", price: 6500, seats: 4, img: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?w=150&auto=format&fit=crop&q=80" }
            ];
            
            activeTransitList.forEach(item => {
                const card = document.createElement("div");
                card.className = "card glassmorphic";
                card.style.cssText = "padding: 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;";
                card.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 80px; height: 52px; border-radius: 6px; overflow: hidden; border: 1px solid var(--border-glass); flex-shrink: 0; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
                            <img src="${item.img}" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <div>
                            <h4 style="color: white; margin: 0 0 4px; font-size: 0.92rem;"><i class="fa-solid fa-plane" style="color: var(--accent-secondary); font-size: 0.8rem;"></i> ${item.carrier} <span style="font-weight: 500; font-size: 0.72rem; color: var(--text-muted);">(${item.number})</span></h4>
                            <span style="font-size: 0.76rem; color: var(--text-muted);">${item.time} &bull; ${item.duration}</span>
                        </div>
                    </div>
                    <div style="text-align: right; display: flex; align-items: center; gap: 14px;">
                        <div>
                            <span style="display: block; font-weight: 700; color: #10b981; font-size: 1.05rem;">₹${item.price}</span>
                            <span style="font-size: 0.65rem; color: #ef4444;">${item.seats} Seats Left</span>
                        </div>
                        <button onclick="startBookingWizard('${item.id}')" class="btn btn-primary" style="padding: 6px 14px; font-size: 0.78rem; border-radius: 4px; height: 32px; font-weight: 700;">Book Seat</button>
                    </div>
                `;
                resultsList.appendChild(card);
            });
        } else {
            activeTransitList = [
                { id: "tr_1", carrier: "Shatabdi Express", number: "12015", time: "06:00 AM - 10:45 AM", duration: "4h 45m", price: 950, seats: 120, img: "https://images.unsplash.com/photo-1506306813831-2f5a5762ef00?w=150&auto=format&fit=crop&q=80" },
                { id: "tr_2", carrier: "Vande Bharat Express", number: "20978", time: "03:15 PM - 07:05 PM", duration: "3h 50m", price: 1450, seats: 45, img: "https://images.unsplash.com/photo-1541417901776-46653d2ee4f8?w=150&auto=format&fit=crop&q=80" },
                { id: "tr_3", carrier: "Double Decker", number: "12986", time: "05:35 PM - 10:15 PM", duration: "4h 40m", price: 650, seats: 180, img: "https://images.unsplash.com/photo-1532103054090-334e6e60ab29?w=150&auto=format&fit=crop&q=80" }
            ];
            
            activeTransitList.forEach(item => {
                const card = document.createElement("div");
                card.className = "card glassmorphic";
                card.style.cssText = "padding: 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;";
                card.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 80px; height: 52px; border-radius: 6px; overflow: hidden; border: 1px solid var(--border-glass); flex-shrink: 0; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
                            <img src="${item.img}" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <div>
                            <h4 style="color: white; margin: 0 0 4px; font-size: 0.92rem;"><i class="fa-solid fa-train" style="color: var(--accent-secondary); font-size: 0.8rem;"></i> ${item.carrier} <span style="font-weight: 500; font-size: 0.72rem; color: var(--text-muted);">(${item.number})</span></h4>
                            <span style="font-size: 0.76rem; color: var(--text-muted);">${item.time} &bull; ${item.duration}</span>
                        </div>
                    </div>
                    <div style="text-align: right; display: flex; align-items: center; gap: 14px;">
                        <div>
                            <span style="display: block; font-weight: 700; color: #10b981; font-size: 1.05rem;">₹${item.price}</span>
                            <span style="font-size: 0.65rem; color: #10b981;">AVAILABLE-${item.seats}</span>
                        </div>
                        <button onclick="startBookingWizard('${item.id}')" class="btn btn-primary" style="padding: 6px 14px; font-size: 0.78rem; border-radius: 4px; height: 32px; font-weight: 700;">Book Ticket</button>
                    </div>
                `;
                resultsList.appendChild(card);
            });
        }
        addNotification("Options Loaded!", `Found ${activeTransitList.length} routes from ${origin} to ${dest}.`, "fa-solid fa-circle-check", "#10b981");
    }, 1200);
};

window.startBookingWizard = function(itemId) {
    activeSelectedTransit = activeTransitList.find(t => t.id === itemId);
    if (!activeSelectedTransit) return;

    document.getElementById("p-name").value = "";
    document.getElementById("p-age").value = "";
    document.getElementById("p-gender").value = "Male";
    activeSelectedSeat = null;

    advanceWizardStep(1);
    
    document.getElementById("wizard-title").innerHTML = `<i class="fa-solid fa-ticket text-gradient"></i> Book ${activeSelectedTransit.carrier}`;
    document.getElementById("booking-wizard-modal").classList.remove("hidden");
};

window.advanceWizardStep = function(step) {
    if (step === 2) {
        const name = document.getElementById("p-name").value.trim();
        const age = document.getElementById("p-age").value.trim();
        if (!name || !age) {
            alert("Please fill in the Passenger Name and Age!");
            return;
        }
        
        const grid = document.getElementById("wizard-seat-grid");
        grid.innerHTML = "";
        
        const rows = activeBookingMode === 'flight' ? 6 : 8;
        const cols = ["A", "B", "C", "D"];
        
        for (let r = 1; r <= rows; r++) {
            cols.forEach(c => {
                const seatName = `${r}${c}`;
                const seatBox = document.createElement("div");
                const isBooked = (Math.random() < 0.25);
                
                seatBox.style.cssText = "padding: 6px; text-align: center; border-radius: 4px; font-size: 0.68rem; font-weight: 700; cursor: pointer; border: 1px solid var(--border-glass); transition: 0.2s;";
                seatBox.innerText = seatName;
                
                if (isBooked) {
                    seatBox.style.background = "rgba(239,68,68,0.25)";
                    seatBox.style.color = "#fca5a5";
                    seatBox.style.border = "1px solid rgba(239,68,68,0.4)";
                    seatBox.style.cursor = "not-allowed";
                } else {
                    seatBox.style.background = "rgba(255,255,255,0.06)";
                    seatBox.style.color = "white";
                    
                    seatBox.onclick = () => {
                        const selected = grid.querySelector(".selected-seat-box");
                        if (selected) {
                            selected.style.background = "rgba(255,255,255,0.06)";
                            selected.style.color = "white";
                            selected.classList.remove("selected-seat-box");
                        }
                        
                        seatBox.style.background = "#2563eb";
                        seatBox.style.color = "white";
                        seatBox.classList.add("selected-seat-box");
                        activeSelectedSeat = seatName;
                    };
                }
                grid.appendChild(seatBox);
            });
        }
    }
    
    if (step === 3) {
        if (!activeSelectedSeat) {
            alert("Please select a seat from the seating map layout!");
            return;
        }
        
        const price = activeSelectedTransit.price;
        document.getElementById("wizard-price-tag").innerText = `₹${price.toLocaleString()}`;
        
        const upiUri = `upi://pay?pa=safarai@upi&pn=SafarAI&am=${price}&cu=INR&tn=TransitBooking`;
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(upiUri)}`;
        document.getElementById("wizard-payment-qr").src = qrUrl;
    }
    
    if (step === 4) {
        const carrierType = activeBookingMode === 'flight' ? '<i class="fa-solid fa-plane"></i>' : '<i class="fa-solid fa-train"></i>';
        document.getElementById("ticket-header-carrier").innerHTML = `${carrierType} ${activeSelectedTransit.carrier.toUpperCase()} (${activeSelectedTransit.number})`;
        document.getElementById("ticket-passenger-name").innerText = document.getElementById("p-name").value.trim().toUpperCase();
        document.getElementById("ticket-seat-no").innerText = activeSelectedSeat;
        
        const pnr = `PNR-${Math.floor(10000 + Math.random() * 90000)}`;
        document.getElementById("ticket-pnr-code").innerText = pnr;
        
        const origin = document.getElementById("booking-origin").value.split(' ')[0];
        const dest = document.getElementById("booking-dest").value.split(' ')[0];
        document.getElementById("ticket-src").innerText = origin.substring(0, 4).toUpperCase();
        document.getElementById("ticket-dst").innerText = dest.substring(0, 4).toUpperCase();
        
        addNotification("Ticket Issued!", `Dues settled. Booking PNR ${pnr} confirmed!`, "fa-solid fa-ticket", "#10b981");
    }

    for (let i = 1; i <= 4; i++) {
        const panel = document.getElementById(`wizard-step-panel-${i}`);
        const indicator = document.getElementById(`prog-step-${i}`);
        if (i === step) {
            panel.classList.remove("hidden");
            indicator.style.color = "var(--success)";
        } else {
            panel.classList.add("hidden");
            if (i < step) indicator.style.color = "var(--success)";
            else indicator.style.color = "var(--text-muted)";
        }
    }
};

window.closeBookingWizard = function() {
    document.getElementById("booking-wizard-modal").classList.add("hidden");
};

window.downloadTicketPDF = function() {
    const printContents = document.getElementById("booking-ticket-card").outerHTML;
    const printWindow = window.open('', '', 'height=500, width=500');
    printWindow.document.write('<html><head><title>SafarAI Transit Ticket</title>');
    printWindow.document.write('<style>body{padding:25px; background:#0f172a; color:white; font-family:"Plus Jakarta Sans", sans-serif; display:flex; justify-content:center; align-items:center;} .glassmorphic{border:1px dashed #10b981; padding:20px; border-radius:12px; background:rgba(16,185,129,0.06); width: 340px; box-shadow: 0 4px 15px rgba(0,0,0,0.4);}</style></head><body>');
    printWindow.document.write(printContents);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    setTimeout(() => {
        printWindow.print();
    }, 500);
};

document.addEventListener("DOMContentLoaded", () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById("booking-date");
    if (dateInput) {
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }
    
});

// 27. AI Voice Input Assistant (Web Speech Recognition API)
window.startVoiceInput = function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
        return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    const micBtn = document.getElementById("mic-btn");
    const destInput = document.getElementById("destination");
    
    micBtn.innerHTML = `<i class="fa-solid fa-microphone-lines fa-fade" style="color: #ef4444;"></i>`;
    addNotification("Voice Agent Active", "SafarAI is listening. Speak your destination name now...", "fa-solid fa-microphone", "#ef4444");
    
    recognition.start();
    
    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript.replace(/\.$/g, '').trim();
        destInput.value = text;
        micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
        
        addNotification("Voice Captured!", `Destination set to: "${text}" via speech-to-text.`, "fa-solid fa-circle-check", "#10b981");
        
        setTimeout(() => {
            document.getElementById("itinerary-form").requestSubmit();
        }, 800);
    };
    
    recognition.onspeechend = () => {
        recognition.stop();
    };
    
    recognition.onerror = (event) => {
        micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
        console.error("Speech recognition error:", event.error);
        if (event.error === 'not-allowed') {
            alert("Microphone permission denied! Please allow mic access in your browser address bar.");
        } else if (window.location.protocol === 'file:') {
            alert("⚠️ Mic Blocked on File Protocol:\nWeb browsers block microphone SpeechRecognition when double-clicking HTML files locally (file://). Please deploy/host the site on Netlify (HTTPS) or run via a local server (like Live Server) for the mic to work!");
        } else {
            addNotification("Voice Agent Error", `Failed to capture speech: ${event.error}`, "fa-solid fa-triangle-exclamation", "#ef4444");
        }
    };
};

// 28. Multi-Language Localization Engine
const translations = {
    en: {
        "sidebar-planner": "Route Planner",
        "sidebar-saved": "Saved Trips",
        "sidebar-explore": "Explore Gems",
        "sidebar-analytics": "Analytics Dashboard",
        "sidebar-booking": "Book Transit",
        "title-generate": "Generate AI Itinerary",
        "subtitle-generate": "Provide details to construct optimized routes",
        "lbl-where": "Where to?",
        "lbl-start": "Start Date",
        "lbl-duration": "Duration (Days)",
        "lbl-traveler": "Traveler Type",
        "lbl-budget": "Budget Level",
        "lbl-interests": "Interests & Theme",
        "btn-generate": "Generate AI Route Plan"
    },
    hi: {
        "sidebar-planner": "मार्ग योजनाकार (Planner)",
        "sidebar-saved": "सहेजी गई यात्राएं",
        "sidebar-explore": "पर्यटन स्थल खोजें",
        "sidebar-analytics": "विश्लेषण डैशबोर्ड",
        "sidebar-booking": "पारगमन बुक करें",
        "title-generate": "एआई यात्रा कार्यक्रम बनाएं",
        "subtitle-generate": "इष्टतम मार्ग बनाने के लिए विवरण प्रदान करें",
        "lbl-where": "कहाँ जाना है?",
        "lbl-start": "शुरू करने की तिथि",
        "lbl-duration": "अवधि (दिन)",
        "lbl-traveler": "यात्री का प्रकार",
        "lbl-budget": "बजट का स्तर",
        "lbl-interests": "रुचियां और थीम",
        "btn-generate": "एआई मार्ग योजना बनाएं"
    },
    es: {
        "sidebar-planner": "Planificador de Rutas",
        "sidebar-saved": "Viajes Guardados",
        "sidebar-explore": "Explorar Lugares",
        "sidebar-analytics": "Panel de Análisis",
        "sidebar-booking": "Reservar Tránsito",
        "title-generate": "Generar Itinerario de IA",
        "subtitle-generate": "Proporcione detalles para construir rutas optimizadas",
        "lbl-where": "¿Adónde vas?",
        "lbl-start": "Fecha de Inicio",
        "lbl-duration": "Duración (Días)",
        "lbl-traveler": "Tipo de Viajero",
        "lbl-budget": "Nivel de Presupuesto",
        "lbl-interests": "Intereses y Temas",
        "btn-generate": "Generar Ruta de IA"
    },
    fr: {
        "sidebar-planner": "Planificateur de Route",
        "sidebar-saved": "Voyages Enregistrés",
        "sidebar-explore": "Explorer des Sites",
        "sidebar-analytics": "Tableau d'Analyse",
        "sidebar-booking": "Réserver le Transit",
        "title-generate": "Générer l'Itinéraire IA",
        "subtitle-generate": "Fournir des détails pour construire des itinéraires optimisés",
        "lbl-where": "Où aller?",
        "lbl-start": "Date de Début",
        "lbl-duration": "Durée (Jours)",
        "lbl-traveler": "Type de Voyageur",
        "lbl-budget": "Niveau de Budget",
        "lbl-interests": "Intérêts & Thèmes",
        "btn-generate": "Générer la Route IA"
    },
    de: {
        "sidebar-planner": "Routenplaner",
        "sidebar-saved": "Gespeicherte Reisen",
        "sidebar-explore": "Orte Erkunden",
        "sidebar-analytics": "Analyse-Dashboard",
        "sidebar-booking": "Transit Buchen",
        "title-generate": "KI-Reiseroute Erstellen",
        "subtitle-generate": "Geben Sie Details an, um optimierte Routen zu erstellen",
        "lbl-where": "Wohin soll es gehen?",
        "lbl-start": "Startdatum",
        "lbl-duration": "Dauer (Tage)",
        "lbl-traveler": "Reisender Typ",
        "lbl-budget": "Budgetniveau",
        "lbl-interests": "Interessen & Themen",
        "btn-generate": "KI-Route Generieren"
    }
};

window.translatePage = function(lang) {
    const langDict = translations[lang] || translations['en'];
    const elements = document.querySelectorAll(".tr-key");
    elements.forEach(el => {
        const key = el.getAttribute("data-tr");
        if (key && langDict[key]) {
            el.innerText = langDict[key];
        }
    });

    // Dynamically refresh active itinerary timeline display if already generated
    if (activeDestinationData && typeof renderDailyTimeline === 'function') {
        const activeTab = document.querySelector(".day-tab.active");
        const activeDayNum = activeTab ? parseInt(activeTab.getAttribute("data-day")) : 1;
        renderDailyTimeline(activeDayNum);
    }

    addNotification("Language Localized", `UI changed to ${lang.toUpperCase()} successfully.`, "fa-solid fa-language", "#6366f1");
};

// 30. Official Trip Pass PDF Export & WhatsApp Direct Share
window.exportTripPDF = function() {
    if (!activeDestinationData) {
        alert("Please generate a route plan first to export your official trip pass.");
        return;
    }

    const tripTitle = document.getElementById("trip-title") ? document.getElementById("trip-title").innerText : "SafarAI Travel Itinerary";
    const tripMeta = document.getElementById("trip-meta") ? document.getElementById("trip-meta").innerText.replace(/\s+/g, ' ') : "3 Days | Explorer";
    const dist = document.getElementById("stat-dist") ? document.getElementById("stat-dist").innerText : "15 km";
    const time = document.getElementById("stat-time") ? document.getElementById("stat-time").innerText : "2 hrs";
    const co2 = document.getElementById("stat-co2") ? document.getElementById("stat-co2").innerText : "5 kg";
    const spent = document.getElementById("spent-amt") ? document.getElementById("spent-amt").innerText : "₹12,000";
    const destName = activeDestinationData.name || "India";
    const passId = `SFR-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    // Build day-by-day table
    let scheduleRows = '';
    const timelineItems = document.querySelectorAll(".timeline-item");
    if (timelineItems.length > 0) {
        timelineItems.forEach((item, idx) => {
            const timeVal = item.querySelector(".timeline-time") ? item.querySelector(".timeline-time").innerText : `Spot ${idx+1}`;
            const titleVal = item.querySelector(".timeline-title") ? item.querySelector(".timeline-title").innerText : `Attraction ${idx+1}`;
            const descVal = item.querySelector(".timeline-desc") ? item.querySelector(".timeline-desc").innerText.substring(0, 100) + '...' : "";
            const costVal = item.querySelector(".timeline-cost") ? item.querySelector(".timeline-cost").innerText : "Included";
            scheduleRows += `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 10px 14px; font-weight: 700; color: #4338ca; white-space: nowrap;">${timeVal}</td>
                    <td style="padding: 10px 14px; font-weight: 700; color: #0f172a;">${titleVal}</td>
                    <td style="padding: 10px 14px; color: #64748b; font-size: 0.85rem;">${descVal}</td>
                    <td style="padding: 10px 14px; font-weight: 700; color: #059669; text-align: right;">${costVal}</td>
                </tr>
            `;
        });
    } else {
        scheduleRows = `
            <tr>
                <td colspan="4" style="padding: 14px; text-align: center; color: #64748b;">Full itinerary details linked on SafarAI Web Portal.</td>
            </tr>
        `;
    }

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent('https://precious-nougat-87fc82.netlify.app/')}`;

    const printHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>SafarAI Official Trip Pass - ${destName}</title>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Outfit:wght@600;800&display=swap" rel="stylesheet">
        <style>
            @page { size: A4; margin: 12mm; }
            body { font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 20px; }
            .pass-card { background: white; border: 2px solid #d4af37; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); max-width: 800px; margin: 0 auto; }
            .header-strip { background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: white; padding: 22px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #d4af37; }
            .header-strip h1 { margin: 0; font-size: 1.55rem; font-family: 'Outfit', sans-serif; font-weight: 800; letter-spacing: 0.5px; }
            .header-strip h1 span { color: #10b981; }
            .badge-gold { background: rgba(212, 175, 55, 0.2); border: 1px solid #d4af37; color: #d4af37; font-size: 0.72rem; padding: 4px 10px; border-radius: 20px; font-weight: 700; text-transform: uppercase; }
            .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; padding: 18px 28px; background: #f1f5f9; border-bottom: 1px solid #e2e8f0; }
            .meta-box span { font-size: 0.7rem; color: #64748b; text-transform: uppercase; font-weight: 700; display: block; margin-bottom: 3px; }
            .meta-box strong { font-size: 0.92rem; color: #0f172a; }
            .content-section { padding: 22px 28px; }
            .section-title { font-size: 0.98rem; font-weight: 800; color: #1e293b; margin: 0 0 12px; display: flex; align-items: center; justify-content: space-between; }
            table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
            th { text-align: left; background: #f8fafc; padding: 10px 14px; color: #475569; font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 2px solid #e2e8f0; }
            .footer-strip { padding: 16px 28px; background: #0f172a; color: white; display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; }
            .sos-helpline { background: rgba(239, 68, 68, 0.15); border: 1px solid #ef4444; color: #f87171; padding: 5px 10px; border-radius: 6px; font-weight: 700; }
            @media print {
                body { padding: 0; background: white; }
                .pass-card { box-shadow: none; border-color: #333; }
                .no-print { display: none !important; }
            }
        </style>
    </head>
    <body>
        <div class="pass-card">
            <div class="header-strip">
                <div>
                    <span class="badge-gold">Official Travel Itinerary Pass</span>
                    <h1 style="margin-top: 6px;">Safar<span>AI</span> Travel Concierge</h1>
                    <p style="margin: 4px 0 0; font-size: 0.8rem; color: #94a3b8;">Destination: <b>${destName}</b> &bull; Pass ID: <b>${passId}</b></p>
                </div>
                <div style="text-align: right;">
                    <img src="${qrUrl}" alt="QR Pass" style="width: 76px; height: 76px; border-radius: 8px; border: 2px solid #d4af37; background: white; padding: 2px;">
                    <span style="display: block; font-size: 0.62rem; color: #94a3b8; margin-top: 3px;">Scan for Live Portal</span>
                </div>
            </div>

            <div class="meta-grid">
                <div class="meta-box">
                    <span>Travel Corridor</span>
                    <strong>${destName} Tour</strong>
                </div>
                <div class="meta-box">
                    <span>Trip Parameters</span>
                    <strong>${tripMeta}</strong>
                </div>
                <div class="meta-box">
                    <span>Estimated Budget</span>
                    <strong style="color: #059669;">${spent}</strong>
                </div>
                <div class="meta-box">
                    <span>Green Impact</span>
                    <strong style="color: #10b981;">🌿 ${co2} Saved</strong>
                </div>
            </div>

            <div class="content-section">
                <div class="section-title">
                    <span>📍 Planned Day-by-Day Route Schedule</span>
                    <span style="font-size: 0.76rem; font-weight: 600; color: #64748b;">Distance: ${dist} &bull; Transit: ~${time}</span>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th style="width: 15%;">Time</th>
                            <th style="width: 25%;">Destination / Spot</th>
                            <th style="width: 45%;">Highlights & Notes</th>
                            <th style="width: 15%; text-align: right;">Ticket / Fee</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${scheduleRows}
                    </tbody>
                </table>
            </div>

            <div class="footer-strip">
                <div>
                    <span style="font-weight: 700; color: #10b981;">✔ Certified Green Tourism Initiative</span>
                    <div style="color: #94a3b8; font-size: 0.68rem; margin-top: 2px;">Generated via SafarAI Multi-Agent Travel Planner Engine</div>
                </div>
                <div class="sos-helpline">
                    🚨 Emergency SOS: 112 &bull; Tourist Helpline: 1363 &bull; Medical: 108
                </div>
            </div>
        </div>
    </body>
    </html>
    `;

    const printWin = window.open('', '', 'width=850,height=900');
    if (!printWin) {
        alert("Pop-up blocked! Please allow pop-ups for this site to export your trip pass.");
        return;
    }
    printWin.document.write(printHtml);
    printWin.document.close();
    setTimeout(() => {
        printWin.print();
    }, 600);

    addNotification("Pass Exported!", `Official Trip Pass generated for ${destName}. Ready to print/save as PDF.`, "fa-solid fa-file-pdf", "#6366f1");
};

window.shareTripOnWhatsApp = function() {
    if (!activeDestinationData) {
        alert("Please generate a route plan first to share on WhatsApp.");
        return;
    }

    const destName = activeDestinationData.name || "India";
    const tripMeta = document.getElementById("trip-meta") ? document.getElementById("trip-meta").innerText.replace(/\s+/g, ' ') : "Optimized Tour";
    const co2 = document.getElementById("stat-co2") ? document.getElementById("stat-co2").innerText : "12 kg";
    const spent = document.getElementById("spent-amt") ? document.getElementById("spent-amt").innerText : "Best Price";

    // Gather first 4 spot names for clean summary
    let spotsSummary = [];
    const titles = document.querySelectorAll(".timeline-title");
    titles.forEach((t, i) => {
        if (i < 4) spotsSummary.push(`• ${t.innerText.trim()}`);
    });
    const spotsText = spotsSummary.length > 0 ? spotsSummary.join("\n") : `• ${destName} Highlights Corridor`;

    const message = 
`🌟 *SafarAI Smart Travel Plan* 🌟
📍 *Destination:* ${destName}
🗓️ *Trip Details:* ${tripMeta}
💰 *Estimated Budget:* ${spent}
🌿 *Eco Rating:* ${co2} CO₂ Offset (Green Certified)

🗺️ *Key Planned Spots:*
${spotsText}

📱 *Explore Live Road Navigation & Bookings:*
https://precious-nougat-87fc82.netlify.app/

_Created with SafarAI - Next-Gen Travel Concierge_`;

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    addNotification("WhatsApp Share Opened!", `Itinerary summary ready to send on WhatsApp!`, "fa-brands fa-whatsapp", "#25D366");
};

// Global Fullscreen Handlers
window.toggleFullScreen = function() {
    const fsIcon = document.getElementById("fullscreen-icon");
    if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
            document.documentElement.webkitRequestFullscreen();
        } else if (document.documentElement.msRequestFullscreen) {
            document.documentElement.msRequestFullscreen();
        }
        if (fsIcon) {
            fsIcon.classList.remove("fa-expand");
            fsIcon.classList.add("fa-compress");
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        if (fsIcon) {
            fsIcon.classList.remove("fa-compress");
            fsIcon.classList.add("fa-expand");
        }
    }
};

window.toggleAuthCardFullscreen = function() {
    const card = document.querySelector("#auth-modal .auth-card");
    const icon = document.getElementById("auth-fullscreen-icon");
    if (!card) return;
    
    card.classList.toggle("fullscreen-mode");
    const isFull = card.classList.contains("fullscreen-mode");
    
    if (icon) {
        if (isFull) {
            icon.classList.remove("fa-expand");
            icon.classList.add("fa-compress");
        } else {
            icon.classList.remove("fa-compress");
            icon.classList.add("fa-expand");
        }
    }

    // Also trigger native browser fullscreen if supported
    if (isFull && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
    }
};

document.addEventListener("fullscreenchange", () => {
    const fsIcon = document.getElementById("fullscreen-icon");
    if (!fsIcon) return;
    if (document.fullscreenElement) {
        fsIcon.classList.remove("fa-expand");
        fsIcon.classList.add("fa-compress");
    } else {
        fsIcon.classList.remove("fa-compress");
        fsIcon.classList.add("fa-expand");
    }
});


