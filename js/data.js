const tripData = {
    spring: {
        startDate: "2026-03-25",
        themeColor: "#ffb7b2",
        itinerary: [
            { day: 1, title: "Land in Osaka", description: "Arrive (likely KIX airport), train to Namba area. Evening: Dotonbori food crawl (Takoyaki, Okonomiyaki).", highlight: "Dotonbori Food Crawl" },
            { day: 2, title: "Osaka Highlights", description: "Morning: Osaka Castle Park (Prime Sakura spot). Afternoon: Namba Yasaka Shrine (Lion Head) & Shinsekai area. Evening: Umeda Sky Building for sunset.", highlight: "Osaka Castle Sakura" },
            { day: 3, title: "Journey to Koyasan", description: "Train/Cable car to Mount Koya. Check into Temple Lodging (Shukubo). Visit Okunoin Cemetery. Dinner: Shojin Ryori (Buddhist vegetarian meal).", highlight: "Temple Stay" },
            { day: 4, title: "Nara Day Trip", description: "Morning prayers. Travel to Nara. Nara Park (Bow to deer), Todaiji Temple (Giant Buddha), Isuien Garden. Evening: Train to Kyoto.", highlight: "Nara Deer Park" },
            { day: 5, title: "Kyoto (Arashiyama)", description: "Morning: Arashiyama Bamboo Grove & Tenryu-ji Temple. Afternoon: Togetsukyo Bridge & Monkey Park. Evening: Pontocho Alley.", highlight: "Bamboo Grove" },
            { day: 6, title: "Kyoto (Icons)", description: "Morning: Fushimi Inari Shrine (7 AM start). Afternoon: Kiyomizu-dera & Sannenzaka historic streets. Evening: Gion district.", highlight: "Fushimi Inari Torii Gates" },
            { day: 7, title: "Kyoto (Path of Philosophy)", description: "Morning: Philosopher’s Path (Best Sakura walk). Afternoon: Nanzen-ji & Ginkaku-ji. Dinner: Ramen or Kichi Kichi Omurice.", highlight: "Philosopher’s Path" },
            { day: 8, title: "Kanazawa", description: "Travel: Thunderbird Express to Kanazawa. Afternoon: Kenrokuen Garden. Evening: Higashi Chaya District. Eat Gold Leaf Ice Cream.", highlight: "Kenrokuen Garden" },
            { day: 9, title: "Kanazawa to Takayama", description: "Morning: Omicho Market. 21st Century Art Museum. Travel to Takayama (Japanese Alps). Dinner: Hida Beef BBQ.", highlight: "Hida Beef" },
            { day: 10, title: "Takayama", description: "Morning: Miyagawa Morning Market & Old Town. Afternoon: Hida Folk Village. Relax: Onsen bath at Ryokan.", highlight: "Old Town & Onsen" },
            { day: 11, title: "To Tokyo", description: "Shinkansen to Tokyo. View Mt. Fuji. Evening: Shinjuku (Godzilla head, Omoide Yokocho).", highlight: "Shinjuku Neon" },
            { day: 12, title: "Tokyo (Youth & Tradition)", description: "Morning: Meiji Shrine & Yoyogi Park. Afternoon: Harajuku & Shibuya Crossing. Evening: Shibuya Sky at sunset.", highlight: "Shibuya Crossing" },
            { day: 13, title: "Tokyo (Tech & Art)", description: "Morning: Akihabara. Afternoon: TeamLab Borderless. Evening: Farewell dinner in Ginza or Roppongi.", highlight: "TeamLab Borderless" },
            { day: 14, title: "Departure", description: "Last minute shopping (Don Quijote). Narita Express to Airport. Fly home.", highlight: "Homebound" }
        ],
        costs: [
            { category: "Flights (Est.)", daily: false, amount: 1200, note: "Round trip from US (Peak)" },
            { category: "JR Pass (14 Days)", daily: false, amount: 550, note: "Ordinary Car (~¥80,000)" },
            { category: "Hotels (13 Nights)", daily: true, amount: 3250, note: "Avg $250/night (Sakura Premium)" },
            { category: "Food & Drink", daily: true, amount: 840, note: "$60/day avg" },
            { category: "Activities", daily: true, amount: 400, note: "TeamLab, Temples, SkyTree" },
            { category: "Sim Card / Wifi", daily: false, amount: 50, note: "Pocket Wifi Rental" },
            { category: "Shopping", daily: false, amount: 500, note: "Souvenirs & Snacks" },
            { category: "Special Meal", daily: false, amount: 150, note: "Kobe Beef Dinner" }
        ]
    },
    autumn: {
        startDate: "2026-11-16",
        themeColor: "#d64111",
        itinerary: [
            { day: 1, title: "Land in Osaka", description: "Arrive (likely KIX airport). Travel to Minoo Park for famous waterfall & Maple Leaf Tempura. Evening: Dotonbori.", highlight: "Minoo Park Maples" },
            { day: 2, title: "Osaka Highlights", description: "Full day exploring Minoo Park autumn colors or Osaka Castle. Evening: Shinsekai area.", highlight: "Maple Leaf Tempura" },
            { day: 3, title: "Journey to Koyasan", description: "Train to Mount Koya. It will be freezing—wear layers! Atmospheric ancient graves in mist. Dinner: Shojin Ryori.", highlight: "Freezing Mount Koya" },
            { day: 4, title: "Nara Day Trip", description: "Morning prayers. Travel to Nara. Nara Park deer & Todaiji Temple. Crisp autumn air. Evening: Train to Kyoto.", highlight: "Nara in Autumn" },
            { day: 5, title: "Kyoto (Scenic Railway)", description: "Take the Sagano Scenic Railway (Romantic Train) through the ravine to see maples. Arashiyama area.", highlight: "Sagano Romantic Train" },
            { day: 6, title: "Kyoto (Illuminations)", description: "Morning: Fushimi Inari. Night: Visit Eikando Zenrin-ji for spectacular night illuminations of red maples.", highlight: "Eikando Illuminations" },
            { day: 7, title: "Kyoto (Classic Fall)", description: "Visit Kiyomizu-dera for autumn views. Evening: Gion district.", highlight: "Kiyomizu-dera" },
            { day: 8, title: "Kanazawa (Crab Season)", description: "Travel to Kanazawa. Kenrokuen Garden (Yukitsuri ropes on trees). Dinner: Kobako Crab (Female Snow Crab) - Seasonal Special!", highlight: "Snow Crab Feast" },
            { day: 9, title: "Kanazawa to Takayama", description: "Omicho Market. Travel to Takayama. Expect freezing temps/early snow. Warm up with local Sake Tasting.", highlight: "Sake & Snow" },
            { day: 10, title: "Takayama", description: "Miyagawa Morning Market. Hida Folk Village (Thatch roofs with frost). Relax in a hot Onsen.", highlight: "Hida Folk Village" },
            { day: 11, title: "To Tokyo", description: "Shinkansen to Tokyo. View Mt. Fuji (clearer in winter). Walk Icho Namiki (Ginkgo Avenue) - Golden yellow tunnel.", highlight: "Ginkgo Avenue" },
            { day: 12, title: "Tokyo (Autumn Lights)", description: "Visit Rikugien Garden for famous evening autumn light-up. Shibuya Crossing.", highlight: "Rikugien Light-up" },
            { day: 13, title: "Tokyo (Tech & Art)", description: "Akihabara & TeamLab Borderless. Farewell dinner.", highlight: "TeamLab Borderless" },
            { day: 14, title: "Departure", description: "Last minute shopping. Narita Express to Airport. Fly home.", highlight: "Homebound" }
        ],
        costs: [
            { category: "Flights (Est.)", daily: false, amount: 1100, note: "Round trip (Slightly cheaper)" },
            { category: "JR Pass (14 Days)", daily: false, amount: 550, note: "Ordinary Car (~¥80,000)" },
            { category: "Hotels (13 Nights)", daily: true, amount: 2600, note: "Avg $200/night (Off-peak relative to Sakura)" },
            { category: "Food & Drink", daily: true, amount: 840, note: "$60/day avg" },
            { category: "Activities", daily: true, amount: 400, note: "Temples, Gardens, Towers" },
            { category: "Sim Card / Wifi", daily: false, amount: 50, note: "Pocket Wifi Rental" },
            { category: "Shopping", daily: false, amount: 500, note: "Souvenirs & Snacks" },
            { category: "Special Meal", daily: false, amount: 100, note: "Snow Crab Dinner" }
        ]
    }
};
