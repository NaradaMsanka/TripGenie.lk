export interface Venue {
  id: string;
  name: string;
  category: string;
  destination: string;
  rating: number;
  description: string;
  image: string;
  isPromoted?: boolean;
}

export const venues: Venue[] = [
  {
    id: "1",
    name: "Empire Cafe",
    category: "Cafes",
    destination: "Kandy",
    rating: 4.5,
    description: "A charming colonial-era cafe serving authentic Sri Lankan tea and pastries",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    isPromoted: true
  },
  {
    id: "2",
    name: "Temple of the Tooth",
    category: "Temples",
    destination: "Kandy",
    rating: 5.0,
    description: "Sacred Buddhist temple housing the relic of the tooth of Buddha",
    image: "https://lakshmisharath.com/wp-content/uploads/2022/09/Kandy-toothrelictemple-dawn-1024x768.jpg"
  },
  {
    id: "3",
    name: "Royal Botanical Gardens",
    category: "Parks",
    destination: "Kandy",
    rating: 4.8,
    description: "Stunning 147-acre garden featuring over 4000 species of plants",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80"
  },
  {
    id: "4",
    name: "The White House Hotel",
    category: "Hotels",
    destination: "Kandy",
    rating: 4.6,
    description: "Boutique hotel with panoramic views of Kandy city and surrounding mountains",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
  },
  {
    id: "5",
    name: "Kandy Lake Club",
    category: "Restaurants",
    destination: "Kandy",
    rating: 4.4,
    description: "Lakeside restaurant offering local and international cuisine",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
  },
  {
    id: "6",
    name: "Helga's Folly",
    category: "Hotels",
    destination: "Kandy",
    rating: 4.3,
    description: "Eccentric boutique hotel with artistic interiors and stunning views",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
  },
  {
    id: "7",
    name: "Kandy View Point",
    category: "Parks",
    destination: "Kandy",
    rating: 4.5,
    description: "Panoramic viewpoint offering breathtaking views of Kandy city and hills",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    id: "8",
    name: "Devon Restaurant",
    category: "Restaurants",
    destination: "Kandy",
    rating: 4.2,
    description: "Traditional Sri Lankan restaurant known for authentic rice and curry",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
  },
  {
    id: "9",
    name: "Cafe Divine",
    category: "Cafes",
    destination: "Kandy",
    rating: 4.4,
    description: "Cozy cafe with homemade cakes and specialty coffee",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
  },
  {
    id: "10",
    name: "Bahiravokanda Vihara Buddha",
    category: "Temples",
    destination: "Kandy",
    rating: 4.7,
    description: "Giant Buddha statue with spectacular views over Kandy city",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
  },
  {
    id: "11",
    name: "Galle Face Green",
    category: "Parks",
    destination: "Colombo",
    rating: 4.3,
    description: "Historic ocean-side urban park perfect for evening strolls and street food",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
  },
  {
    id: "12",
    name: "Ministry of Crab",
    category: "Restaurants",
    destination: "Colombo",
    rating: 4.9,
    description: "World-renowned restaurant specializing in Sri Lankan lagoon crabs",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
  },
  {
    id: "13",
    name: "Gangaramaya Temple",
    category: "Temples",
    destination: "Colombo",
    rating: 4.6,
    description: "Important Buddhist temple with stunning architecture and museum",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=800&q=80"
  },
  {
    id: "14",
    name: "Barefoot Cafe",
    category: "Cafes",
    destination: "Colombo",
    rating: 4.5,
    description: "Trendy garden cafe serving healthy organic food and fresh juices",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80"
  },
  {
    id: "15",
    name: "Shangri-La Hotel",
    category: "Hotels",
    destination: "Colombo",
    rating: 4.8,
    description: "Luxury beachfront hotel with world-class amenities",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80"
  },
  {
    id: "16",
    name: "Viharamahadevi Park",
    category: "Parks",
    destination: "Colombo",
    rating: 4.4,
    description: "Colombo's largest public park with beautiful trees and walking paths",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80"
  },
  {
    id: "17",
    name: "The Gallery Cafe",
    category: "Cafes",
    destination: "Colombo",
    rating: 4.6,
    description: "Elegant cafe in a converted warehouse with art gallery",
    image: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=800&q=80"
  },
  {
    id: "18",
    name: "Cinnamon Grand Hotel",
    category: "Hotels",
    destination: "Colombo",
    rating: 4.7,
    description: "Luxurious five-star hotel in the heart of Colombo",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"
  },
  {
    id: "19",
    name: "Paradise Road",
    category: "Restaurants",
    destination: "Colombo",
    rating: 4.5,
    description: "Contemporary restaurant with fusion cuisine and stylish ambiance",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
  },
  {
    id: "20",
    name: "Seema Malaka Temple",
    category: "Temples",
    destination: "Colombo",
    rating: 4.5,
    description: "Floating Buddhist temple on Beira Lake with serene atmosphere",
    image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=800&q=80"
  },
  {
    id: "21",
    name: "Nuga Gama",
    category: "Restaurants",
    destination: "Colombo",
    rating: 4.3,
    description: "Traditional village-style restaurant with authentic Sri Lankan cuisine",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"
  },
  {
    id: "22",
    name: "Mount Lavinia Hotel",
    category: "Hotels",
    destination: "Colombo",
    rating: 4.6,
    description: "Historic beachfront hotel with colonial charm",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
  },
  {
    id: "23",
    name: "Dutch Hospital Shopping Precinct",
    category: "Parks",
    destination: "Colombo",
    rating: 4.2,
    description: "Historic colonial building converted to dining and shopping area",
    image: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=800&q=80"
  },
  {
    id: "24",
    name: "Mirissa Beach",
    category: "Parks",
    destination: "Mirissa",
    rating: 4.9,
    description: "Pristine beach perfect for whale watching and surfing",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
  },
  {
    id: "25",
    name: "Zephyr Restaurant",
    category: "Restaurants",
    destination: "Mirissa",
    rating: 4.7,
    description: "Beachfront restaurant with fresh seafood and sunset views",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80"
  },
  {
    id: "26",
    name: "Mirissa Hills",
    category: "Hotels",
    destination: "Mirissa",
    rating: 4.6,
    description: "Hillside resort with panoramic ocean views",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
  },
  {
    id: "27",
    name: "Dewmini Roti Shop",
    category: "Cafes",
    destination: "Mirissa",
    rating: 4.8,
    description: "Local favorite for fresh roti and traditional breakfast",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80"
  },
  {
    id: "28",
    name: "Secret Beach",
    category: "Parks",
    destination: "Mirissa",
    rating: 4.7,
    description: "Hidden cove with crystal clear waters and palm trees",
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80"
  },
  {
    id: "29",
    name: "Paradise Beach Club",
    category: "Restaurants",
    destination: "Mirissa",
    rating: 4.4,
    description: "Beachside bar and restaurant with live music",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
  },
  {
    id: "30",
    name: "Sigiriya Rock Fortress",
    category: "Temples",
    destination: "Sigiriya",
    rating: 5.0,
    description: "Ancient rock fortress and UNESCO World Heritage site",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800&q=80"
  },
  {
    id: "31",
    name: "Jetwing Vil Uyana",
    category: "Hotels",
    destination: "Sigiriya",
    rating: 4.8,
    description: "Eco-luxury resort nestled in wetlands near Sigiriya",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&q=80"
  },
  {
    id: "32",
    name: "Sigiriya Village Restaurant",
    category: "Restaurants",
    destination: "Sigiriya",
    rating: 4.3,
    description: "Traditional buffet restaurant with cultural dance performances",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
  },
  {
    id: "33",
    name: "Pidurangala Rock",
    category: "Parks",
    destination: "Sigiriya",
    rating: 4.7,
    description: "Ancient rock temple with stunning views of Sigiriya Rock",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    id: "34",
    name: "Dambulla Cave Temple",
    category: "Temples",
    destination: "Sigiriya",
    rating: 4.8,
    description: "Ancient cave temple complex with Buddha statues and murals",
    image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80"
  },
  {
    id: "35",
    name: "Minneriya National Park",
    category: "Parks",
    destination: "Sigiriya",
    rating: 4.9,
    description: "Wildlife park famous for elephant gathering safaris",
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80"
  },
  {
    id: "36",
    name: "Aliya Resort",
    category: "Hotels",
    destination: "Sigiriya",
    rating: 4.5,
    description: "Comfortable hotel with views of Sigiriya Rock",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80"
  },
  {
    id: "37",
    name: "Gamagedara Village Food",
    category: "Restaurants",
    destination: "Sigiriya",
    rating: 4.6,
    description: "Authentic village-style dining experience with cooking demos",
    image: "https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=800&q=80"
  },
  {
    id: "38",
    name: "The Coffee Bean",
    category: "Cafes",
    destination: "Sigiriya",
    rating: 4.2,
    description: "Small cafe serving fresh coffee and light snacks",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
  },
  {
    id: "39",
    name: "Galle Fort",
    category: "Temples",
    destination: "Galle",
    rating: 4.9,
    description: "Historic Dutch colonial fort and UNESCO World Heritage site",
    image: "https://images.unsplash.com/photo-1568617568683-1e9f17609f39?w=800&q=80"
  },
  {
    id: "40",
    name: "Unawatuna Beach",
    category: "Parks",
    destination: "Galle",
    rating: 4.6,
    description: "Beautiful crescent bay ideal for swimming and snorkeling",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    id: "41",
    name: "Amangalla Hotel",
    category: "Hotels",
    destination: "Galle",
    rating: 4.9,
    description: "Luxury heritage hotel within Galle Fort",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80"
  },
  {
    id: "42",
    name: "A Minute by Tuk Tuk",
    category: "Restaurants",
    destination: "Galle",
    rating: 4.7,
    description: "Charming restaurant in Galle Fort with fusion cuisine",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
  },
  {
    id: "43",
    name: "Poonie's Kitchen",
    category: "Cafes",
    destination: "Galle",
    rating: 4.5,
    description: "Popular cafe known for breakfast and baked goods",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80"
  },
  {
    id: "44",
    name: "Japanese Peace Pagoda",
    category: "Temples",
    destination: "Galle",
    rating: 4.4,
    description: "White Buddhist stupa with ocean views",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80"
  },
  {
    id: "45",
    name: "Fort Bazaar",
    category: "Hotels",
    destination: "Galle",
    rating: 4.6,
    description: "Boutique hotel in a restored colonial mansion",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80"
  }
];

export const destinations = ["All", "Kandy", "Colombo", "Mirissa", "Galle"];
export const categories = ["All", "Cafes", "Restaurants", "Hotels", "Parks", "Temples"];