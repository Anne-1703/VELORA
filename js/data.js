/* ==========================================================================
   VELORA — Structured Content Data
   Rooms, Dining, Experiences, Testimonials & Gallery
   ========================================================================== */

window.VELORA_DATA = {
  resort: {
    name: 'VELORA',
    tagline: 'Where Luxury Meets Tranquillity',
    address: '14 Emerald Cove Ridge, North Peninsula, Ubud Coastal Sanctuary',
    phone: '+62 361 555 0194',
    email: 'concierge@veloraresort.com',
    reservationsEmail: 'reservations@veloraresort.com',
    coordinates: '8°30′25″S · 115°15′45″E',
    checkIn: '3:00 PM',
    checkOut: '12:00 PM'
  },

  rooms: [
    {
      id: 'canopy-pool-villa',
      name: 'Canopy Pool Villa',
      category: 'Villas',
      price: 65000,
      size: '135 m²',
      guests: '2 Adults',
      maxAdults: 2,
      maxChildren: 1,
      bed: 'King Canopy Bed',
      view: 'Emerald Rainforest Canopy',
      image: 'images/room-canopy-villa.jpg',
      gallery: [
        'images/room-canopy-villa.jpg',
        'images/gallery-bathtub.jpg',
        'images/about-resort.jpg'
      ],
      shortDesc: 'Suspended amid ancient tropical trees with a heated stone plunge pool and hand-crafted teak terrace.',
      fullDesc: 'Elevated gently above the reserve floor, the Canopy Pool Villa blurs the boundary between architectural stillness and untouched rainforest. Floor-to-ceiling sliding glass opens onto a private heated infinity plunge pool, outdoor rain shower, and shaded daybed built for unhurried afternoons.',
      tags: ['Private Plunge Pool', 'Rainforest Deck', 'Butler Service'],
      amenities: [
        'Heated private stone plunge pool (8m)',
        'Outdoor botanical rain shower & soaking tub',
        'Dedicated 24-hour villa host',
        'Artisan espresso & ceremonial tea bar',
        'Daily floating or terrace breakfast',
        'Organic Egyptian cotton linens (600TC)',
        'High-speed fiber Wi-Fi & Bang & Olufsen audio',
        'Complimentary sunset aperitif ritual'
      ]
    },
    {
      id: 'oceanfront-cliff-suite',
      name: 'Oceanfront Cliff Suite',
      category: 'Suites',
      price: 78000,
      size: '118 m²',
      guests: '2–3 Guests',
      maxAdults: 3,
      maxChildren: 1,
      bed: 'Four-Poster King Bed',
      view: 'Unobstructed Turquoise Sea',
      image: 'images/room-ocean-suite.jpg',
      gallery: [
        'images/room-ocean-suite.jpg',
        'images/exp-sunset.jpg',
        'images/gallery-bathtub.jpg'
      ],
      shortDesc: 'Perched on limestone cliffs with sweeping sea horizons, sheer ivory drapes, and a sunset stone veranda.',
      fullDesc: 'Awaken to salt-laced breezes and uninterrupted coastal horizons. The Oceanfront Cliff Suite pairs travertine stone floors and hand-rubbed walnut millwork with a sweeping private terrace framed for golden hour dining above the cove.',
      tags: ['Panoramic Ocean View', 'Sunset Terrace', 'Free Breakfast'],
      amenities: [
        'Private cliff-edge terrace with loungers',
        'Four-poster king bed with sheer linen canopy',
        'Deep marble soaking tub overlooking the bay',
        'Curated champagne & coastal wine cellar',
        'Priority seating at AURELIA Coastal Pavilion',
        'Twice-daily housekeeping & turndown ritual',
        'Complimentary private beach cove access',
        'Bespoke pillow & aromatherapy menu'
      ]
    },
    {
      id: 'garden-courtyard-residence',
      name: 'Garden Courtyard Residence',
      category: 'Residences',
      price: 58000,
      size: '148 m²',
      guests: '2–4 Guests',
      maxAdults: 3,
      maxChildren: 2,
      bed: 'King + Daybed Lounge',
      view: 'Private Lotus Courtyard',
      image: 'images/room-garden-residence.jpg',
      gallery: [
        'images/room-garden-residence.jpg',
        'images/gallery-walkway.jpg',
        'images/about-resort.jpg'
      ],
      shortDesc: 'A walled botanical haven featuring a tranquil lotus pond, generous living parlor, and private shaded pergola.',
      fullDesc: 'Designed for serene longer stays, the Garden Courtyard Residence encloses its own living sanctuary within natural limestone walls. Stepping stones cross a quiet lotus pond leading from your bedroom pavilion to a shaded dining pergola.',
      tags: ['Private Garden', 'Lotus Pond', 'Family Friendly'],
      amenities: [
        'Private walled botanical garden & lotus pond',
        'Separate sitting parlor with dining pergola',
        'Indoor & outdoor double rain showers',
        'In-residence wellness & yoga mat kit',
        'Complimentary pressing of 4 garments daily',
        'Kids botanical discovery welcome pack',
        'Direct quiet path to Velora Spa Sanctuary',
        'Artisanal minibar replenished daily'
      ]
    },
    {
      id: 'presidential-lagoon-villa',
      name: 'Presidential Lagoon Villa',
      category: 'Villas',
      price: 155000,
      size: '310 m²',
      guests: '4–6 Guests',
      maxAdults: 4,
      maxChildren: 2,
      bed: 'Two Master King Suites',
      view: 'Private Lagoon & Coast',
      image: 'images/room-presidential-villa.jpg',
      gallery: [
        'images/room-presidential-villa.jpg',
        'images/hero-resort.jpg',
        'images/dining-private.jpg'
      ],
      shortDesc: 'Our flagship two-bedroom estate with an expansive lantern-lit infinity pool, private chef pantry, and lagoon jetty.',
      fullDesc: 'Velora’s crowning sanctuary commands the quietest bend of the emerald lagoon. Two full master suites flank a soaring timber living pavilion, opening onto a 16-meter infinity pool, private wine room, and dedicated butler and chef service.',
      tags: ['16m Infinity Pool', 'Private Chef Access', 'Airport Limousine'],
      amenities: [
        '16-meter private heated infinity pool',
        'Complimentary round-trip chauffeur airport transfer',
        'Dedicated head butler & on-call private chef',
        'Private lagoon deck & evening fire bowl',
        'En-suite spa treatment pavilion',
        'Two king master suites with dressing salons',
        'Complimentary private sunset catamaran sail',
        'Full vintage champagne bar selection'
      ]
    },
    {
      id: 'forest-reserve-pavilion',
      name: 'Forest Reserve Pavilion',
      category: 'Pavilions',
      price: 48500,
      size: '96 m²',
      guests: '2 Adults',
      maxAdults: 2,
      maxChildren: 0,
      bed: 'King Platform Bed',
      view: 'Misty Woodland Ridge',
      image: 'images/room-forest-pavilion.jpg',
      gallery: [
        'images/room-forest-pavilion.jpg',
        'images/gallery-bathtub.jpg',
        'images/exp-yoga.jpg'
      ],
      shortDesc: 'An intimate glass-walled hideaway tailored for quiet contemplation, forest bathing, and deep restoration.',
      fullDesc: 'Tucked along the upper misty ridge of our 12-acre nature reserve, the Forest Reserve Pavilion welcomes couples and solo travellers seeking profound stillness. Wake to birdsong framed by uninterrupted corner glass overlooking virgin emerald canopy.',
      tags: ['Wellness Retreat', 'Forest Bathing', 'Morning Yoga'],
      amenities: [
        'Corner floor-to-ceiling woodland glass walls',
        'Private cantilevered timber viewing deck',
        'Deep soaking tub with herbal bath infusions',
        'Daily sunrise yoga class at the Teak Shala',
        'One 60-minute Velora signature massage per stay',
        'Complimentary acoustic guitar & curated library',
        'Organic locally roasted coffee service',
        'Evening botanical herbal turndown elixir'
      ]
    },
    {
      id: 'penthouse-sky-suite',
      name: 'Penthouse Sky Suite',
      category: 'Suites',
      price: 112000,
      size: '215 m²',
      guests: '2–4 Guests',
      maxAdults: 4,
      maxChildren: 1,
      bed: 'King Master + Salon',
      view: '360° Ocean Sunset Panorama',
      image: 'images/room-penthouse-suite.jpg',
      gallery: [
        'images/room-penthouse-suite.jpg',
        'images/dining-lounge.jpg',
        'images/exp-sunset.jpg'
      ],
      shortDesc: 'An elevated architectural king suite defined by serene ivory linens, sculpted ambient lighting, and timeless tailored comfort.',
      fullDesc: 'Occupying the crowning level of the main pavilion, the Penthouse Sky Suite pairs crisp minimalist restraint with deep restorative quiet. Plush upholstered paneling, warm brass bedside lamps, and bespoke evening turndown service make it an effortless coastal retreat.',
      tags: ['Elevated Suite', 'Ambient Lighting', 'Private Check-In'],
      amenities: [
        'Wraparound sunset terrace with private dining lounge',
        'Bespoke champagne-marble private bar counter',
        'In-suite private arrival & express check-in',
        'Deep forest-green velvet media & reading salon',
        'Complimentary laundry & evening pressing service',
        'Dedicated sommelier cellar pairing consultation',
        'Private chauffeured village excursion',
        'Late guaranteed checkout until 3:00 PM'
      ]
    }
  ],

  dining: [
    {
      id: 'veranda-terrace',
      name: 'The Veranda Terrace',
      kicker: 'Signature Fine Dining',
      hours: '6:00 PM – 10:30 PM',
      cuisine: 'Contemporary Botanical Gastronomy',
      image: 'images/dining-terrace.jpg',
      description: 'An open-timber pavilion floating over the valley, serving a seasonal seven-course tasting menu sculpted from heirloom estate produce and line-caught seafood.'
    },
    {
      id: 'aurelia-coastal',
      name: 'AURELIA Coastal Pavilion',
      kicker: 'Oceanfront Seafood Grill',
      hours: '12:00 PM – 9:30 PM',
      cuisine: 'Wood-Fired Coastal & Mediterranean',
      image: 'images/dining-coastal.jpg',
      description: 'Balanced lightly above twilight waters, Aurelia celebrates day-boat snapper, charred citrus, and crisp mineral whites in an unhurried sea-breeze setting.'
    },
    {
      id: 'emerald-lounge',
      name: 'The Emerald Lounge',
      kicker: 'Champagne & Botanical Bar',
      hours: '3:00 PM – Midnight',
      cuisine: 'Vintage Champagnes & Craft Aperitifs',
      image: 'images/dining-lounge.jpg',
      description: 'Framed in dark green marble and softly backlit brass, our intimate salon hosts rare grower champagnes, smoked botanical cocktails, and evening acoustic sets.'
    },
    {
      id: 'private-dining',
      name: 'Private Starlight Dining',
      kicker: 'Bespoke Table for Two',
      hours: 'By Private Reservation',
      cuisine: 'Tailored Chef Tasting Menu',
      image: 'images/dining-private.jpg',
      description: 'Dine beneath towering palms beside our lantern-lit reflecting court or secluded cliff ledge with a dedicated chef, sommelier, and personalised menu.'
    }
  ],

  experiences: [
    {
      id: 'spa',
      title: 'Velora Spa Sanctuary',
      meta: 'Holistic Wellness · 9:00 AM – 8:00 PM',
      icon: 'fa-spa',
      image: 'images/exp-spa.jpg',
      description: 'Restore balance with warm volcanic stone therapies, floral soaking baths carved from river granite, and bespoke botanical oil rituals in private garden suites.'
    },
    {
      id: 'pool',
      title: 'Horizon Infinity Pool',
      meta: 'Leisure · Dawn to Starlight',
      icon: 'fa-water-ladder',
      image: 'images/exp-pool.jpg',
      description: 'Float silently along 42 meters of dark basalt water merging with emerald hills and ocean horizon, attended by linen cabanas and chilled herbal towels.'
    },
    {
      id: 'yoga',
      title: 'Sunrise Yoga & Breathwork',
      meta: 'Mindfulness · Daily at 6:30 AM',
      icon: 'fa-leaf',
      image: 'images/exp-yoga.jpg',
      description: 'Greet morning mist inside our elevated teakwood shala overlooking the reserve. Guided Hatha, restorative Yin, and sound-bath meditation for every level.'
    },
    {
      id: 'adventure',
      title: 'Private Yacht & Coastal Excursions',
      meta: 'Curated Adventure · Half & Full Day',
      icon: 'fa-compass',
      image: 'images/exp-adventure.jpg',
      description: 'Charter Velora’s handcrafted timber yacht across hidden emerald coves, snorkel untouched coral gardens, or hike guided highland waterfall trails at sunrise.'
    },
    {
      id: 'sunset',
      title: 'Golden Hour Firepit Ritual',
      meta: 'Evenings · 5:30 PM – 7:30 PM',
      icon: 'fa-champagne-glasses',
      image: 'images/exp-sunset.jpg',
      description: 'As amber dusk softens the sea, gather by the stone hearth for chilled champagne, artisanal canapés, and live acoustic strings under open coastal skies.'
    },
    {
      id: 'morning-table',
      title: 'Garden Harvest & Culinary Table',
      meta: 'Culture · Tue, Thu & Sat',
      icon: 'fa-utensils',
      image: 'images/dining-dish-2.jpg',
      description: 'Walk our organic spice and citrus terraces with Chef Matteo before crafting seasonal coastal dishes in a relaxed open-air morning masterclass.'
    }
  ],

  testimonials: [
    {
      name: 'Camille Laurent',
      origin: 'Paris, France · Oceanfront Cliff Suite',
      quote: 'Velora feels less like a resort and more like stepping inside a serene private painting. Every lantern at dusk, every quiet morning swim, was orchestrally calm.',
      avatar: 'images/guest-1.jpg',
      rating: 5
    },
    {
      name: 'Jonathan Mercer',
      origin: 'London, United Kingdom · Presidential Lagoon Villa',
      quote: 'We have travelled extensively across Asia and the Mediterranean, yet the warmth and intuitive grace of Velora’s team—paired with extraordinary architecture—stands alone.',
      avatar: 'images/guest-2.jpg',
      rating: 5
    },
    {
      name: 'Clara Lindholm',
      origin: 'Stockholm, Sweden · Canopy Pool Villa',
      quote: 'From sunrise breathwork above the misty canopy to the seven-course tasting menu at The Veranda, we left feeling restored in a way holidays rarely achieve.',
      avatar: 'images/guest-3.jpg',
      rating: 5
    }
  ],

  gallery: [
    {
      src: 'images/hero-resort.jpg',
      title: 'Golden Hour Infinity Horizon',
      category: 'Architecture',
      ratio: 'ratio-wide'
    },
    {
      src: 'images/room-canopy-villa.jpg',
      title: 'Canopy Pool Villa Sanctuary',
      category: 'Villas',
      ratio: ''
    },
    {
      src: 'images/exp-spa.jpg',
      title: 'River Stone Botanical Bath',
      category: 'Wellness',
      ratio: 'ratio-tall'
    },
    {
      src: 'images/dining-terrace.jpg',
      title: 'Twilight at The Veranda',
      category: 'Dining',
      ratio: ''
    },
    {
      src: 'images/room-ocean-suite.jpg',
      title: 'Oceanfront Cliff Suite Morning',
      category: 'Villas',
      ratio: ''
    },
    {
      src: 'images/about-aerial.jpg',
      title: 'Emerald Ridge Reserve Aerial',
      category: 'Architecture',
      ratio: 'ratio-wide'
    },
    {
      src: 'images/gallery-bathtub.jpg',
      title: 'Canopy View Marble Soaking Tub',
      category: 'Wellness',
      ratio: ''
    },
    {
      src: 'images/dining-lounge.jpg',
      title: 'The Emerald Champagne Bar',
      category: 'Dining',
      ratio: ''
    },
    {
      src: 'images/gallery-walkway.jpg',
      title: 'Emerald Palm Oasis',
      category: 'Architecture',
      ratio: 'ratio-tall'
    },
    {
      src: 'images/exp-adventure.jpg',
      title: 'Private Yacht Cove Discovery',
      category: 'Experiences',
      ratio: ''
    },
    {
      src: 'images/dining-dish-1.jpg',
      title: 'Candlelit Chef Tasting Plate',
      category: 'Dining',
      ratio: ''
    },
    {
      src: 'images/exp-yoga.jpg',
      title: 'Misty Morning Teakwood Shala',
      category: 'Wellness',
      ratio: ''
    },
    {
      src: 'images/room-presidential-villa.jpg',
      title: 'Presidential Lagoon Villa Dusk',
      category: 'Villas',
      ratio: ''
    },
    {
      src: 'images/exp-sunset.jpg',
      title: 'Coastal Firepit Champagne Hour',
      category: 'Experiences',
      ratio: ''
    },
    {
      src: 'images/about-lobby.jpg',
      title: 'Open-Air Travertine Arrival Court',
      category: 'Architecture',
      ratio: ''
    },
    {
      src: 'images/dining-private.jpg',
      title: 'Starlight Dinner by the Pool',
      category: 'Dining',
      ratio: ''
    }
  ]
};
