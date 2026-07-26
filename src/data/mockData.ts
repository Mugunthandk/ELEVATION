import { Product, Hotspot } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  // ==========================================
  // DRESSES CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'd1',
    name: 'Emerald Velvet Off-Shoulder Gala Gown',
    brand: 'Oscar de la Renta',
    category: 'dresses',
    price: 3850,
    originalPrice: 4200,
    description: 'Regal off-the-shoulder evening gown crafted from deep emerald Italian silk-velvet with an internal boned bodice and sweeping train.',
    details: [
      '100% Italian Silk Velvet',
      'Internal corset with boned structure for sculpted waist',
      'Concealed back zip with hand-covered velvet buttons',
      'Made in New York Atelier'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 38,
    season: ['autumn', 'winter'],
    isNewDrop: true,
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Evening Gown', 'Velvet', 'Corset', 'Gala', 'Women'],
    fitType: 'Corset Gala Silhouette',
    variants: [
      { id: 'd1-v1', name: 'Emerald Velvet', colorHex: '#064e3b', inStock: true },
      { id: 'd1-v2', name: 'Obsidian Velvet', colorHex: '#09090b', inStock: true }
    ]
  },
  {
    id: 'd2',
    name: 'Pleated Metallic Silk Column Dress',
    brand: 'ELEVATION Couture',
    category: 'dresses',
    price: 2100,
    description: 'Effortless knife-pleated metallic lamé column dress with halter neck and subtle back drop feature.',
    details: [
      'Micro-pleated metallic silk lamé',
      'Concealed neck clasp and side zip',
      'Fluid floor-length silhouette',
      'Dry clean only'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 15,
    season: ['summer', 'spring'],
    tags: ['Metallic', 'Column Dress', 'Pleated', 'Runway']
  },
  {
    id: 'd3',
    name: 'Midnight Silk Satin Bias-Cut Slip Dress',
    brand: 'Yves Saint Laurent Atelier',
    category: 'dresses',
    price: 2800,
    description: 'Seductive midnight-blue heavy silk satin slip dress with fluid bias cut, delicate lace-trimmed neckline, and low cowl back.',
    details: [
      '100% Mulberry Heavy Silk Satin',
      'Hand-stitched Chantilly French lace along neckline',
      'Fluid liquid drape bias cut',
      'Crafted in Paris'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 44,
    season: ['spring', 'summer'],
    isNewDrop: true,
    tags: ['Dress', 'Silk Dress', 'Slip Dress', 'Cocktail'],
    fitType: 'Fluid Bias Fit'
  },
  {
    id: 'd4',
    name: 'Gold Metallic Fil-Coupé Layered Ballgown',
    brand: 'Zuhair Murad Haute Couture',
    category: 'dresses',
    price: 8200,
    originalPrice: 9000,
    description: 'Showstopping haute couture ballgown featuring gold fil-coupé metallic Jacquard, voluminous tiered organza skirt, and crystal belt.',
    details: [
      'Gold Silk Organza Fil-Coupé Jacquard',
      'Hand-embroidered metallic threadwork and crystal belt',
      'Multi-layer tulle crinoline underskirt',
      'Haute Couture tailor-made in Beirut'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 22,
    season: ['autumn', 'winter'],
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Ballgown', 'Couture', 'Gold Gown', 'Runway'],
    fitType: 'Voluminous Couture Ballgown'
  },
  {
    id: 'd5',
    name: 'Architectural Sculpted Crepe Midi Column Dress',
    brand: 'Alexander McQueen',
    category: 'dresses',
    price: 3400,
    description: 'Minimalist yet commanding column midi dress in structured wool-crepe with exaggerated pagoda shoulders and slit hemline.',
    details: [
      '100% Wool Crepe with Silk Satin lining',
      'Architectural shoulder pads and sharp square neckline',
      'High thigh split for graceful stride',
      'Made in Italy'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 19,
    season: ['autumn', 'spring'],
    isNewDrop: true,
    tags: ['Midi Dress', 'Column Dress', 'Tailored', 'Crepe'],
    fitType: 'Sculpted Column Fit'
  },
  {
    id: 'd6',
    name: 'Scarlet Silk Backless Mermaid Runway Dress',
    brand: 'Valentino Garavani',
    category: 'dresses',
    price: 5600,
    description: 'Captivating crimson silk Cady dress with dramatic backless halter drop, fitted mermaid hip, and cascading flared floor skirt.',
    details: [
      'Signature Valentino Scarlet Red Silk Cady',
      'Plunging halter neck with crystal nape fastening',
      'Mermaid flare skirt with horsehair hem',
      'Crafted in Rome Atelier'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 35,
    season: ['spring', 'summer'],
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Red Dress', 'Mermaid Dress', 'Valentino Red', 'Backless'],
    fitType: 'Mermaid Hourglass Fit'
  },

  // ==========================================
  // ELECTRONICS CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'e1',
    name: 'Neural Spatial Audio Cinema Pod',
    brand: 'Acoustic Cybernetics',
    category: 'electronics',
    price: 1850,
    originalPrice: 2100,
    description: 'Anodized aluminum acoustic orb speaker with tri-amplified drivers, spatial room calibration, and ambient optical lightring.',
    details: [
      '360-degree spatial soundscape projection',
      'Lossless Wi-Fi 7 + AirPlay 2 + Spotify Connect',
      'Precision machined solid aluminum sphere',
      'Room-tuning acoustic AI calibration'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 67,
    season: ['cyber', 'winter'],
    isNewDrop: true,
    tags: ['Speaker', 'Spatial Audio', 'High-Fi', 'Wireless'],
    specs: {
      'Power Output': '450 Watts Peak',
      'Frequency': '20Hz - 24,000Hz',
      'Weight': '8.2 kg'
    }
  },
  {
    id: 'e2',
    name: 'Leica Minimalist Monolith Mirrorless Camera',
    brand: 'Leica Optik',
    category: 'electronics',
    price: 6900,
    description: 'Hand-assembled full-frame 60MP mirrorless camera with matte black anodized aluminum body and summicron lens.',
    details: [
      '60.3 Megapixel BSI CMOS Full Frame Sensor',
      'Magnesium and aluminum weather-sealed chassis',
      'Maestro III image processor with AI autofocus',
      'Handcrafted in Wetzlar, Germany'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512790182412-b19e6d61b39a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 31,
    season: ['autumn', 'spring', 'cyber'],
    isLimitedEdition: true,
    tags: ['Camera', 'Photography', 'Full Frame', 'Luxury Tech'],
    specs: {
      'Sensor': '60.3MP Full-Frame CMOS',
      'ISO Range': '50 - 100,000',
      'Video': '8K 30fps / 4K 60fps'
    }
  },
  {
    id: 'e3',
    name: 'Transparent Crystal Vacuum Tube Hi-Fi Amplifier',
    brand: 'McIntosh Audio Atelier',
    category: 'electronics',
    price: 3100,
    description: 'Bespoke vacuum tube stereo amplifier with hand-blown warm glass valves and solid copper heat sinks.',
    details: [
      'Dual 300B triode vacuum tubes with pure Class-A topology',
      'Custom gold-plated terminal connectors',
      'Tempered crystal glass chassis with ambient illumination',
      'Made in Binghamton, USA'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 22,
    season: ['autumn', 'winter'],
    isLimitedEdition: true,
    tags: ['Amplifier', 'Tube Amp', 'Audio', 'Hi-Fi']
  },
  {
    id: 'e4',
    name: 'Quantum Smart OLED Wall Art Display 65"',
    brand: 'Bang & Olufsen Vision',
    category: 'electronics',
    price: 4200,
    description: 'Ultra-thin 4K OLED art TV encased in brushed oak frame with anti-reflective matte coating and integrated motor movement.',
    details: [
      '65-inch Self-Lighting 4K Quantum OLED Panel',
      'Custom Danish Oak frame cover',
      'AirPlay 2, Chromecast, HDMI 2.1 120Hz',
      'Art Mode displays 500+ museum curation masterpieces'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 48,
    season: ['cyber', 'winter'],
    tags: ['Smart TV', 'OLED', 'Art Display', 'Bang & Olufsen']
  },
  {
    id: 'e5',
    name: 'Master & Dynamic Anodized Brass Turntable',
    brand: 'Technics x Master & Dynamic',
    category: 'electronics',
    price: 2400,
    description: 'Direct-drive vinyl record player crafted from heavy brass alloy plate with carbon fiber tone arm and Ortofon Moving Coil cartridge.',
    details: [
      'Heavy resonance-damped brass platter',
      'Direct-drive quartz lock speed control',
      'Ortofon Quintet Black MC cartridge',
      'Crafted in Japan'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 19,
    season: ['autumn', 'spring'],
    tags: ['Turntable', 'Vinyl', 'Audiophile', 'Brass']
  },
  {
    id: 'e6',
    name: 'Audiophile Beryllium Studio Sound Monitors',
    brand: 'Focal Professional',
    category: 'electronics',
    price: 3800,
    description: 'Active 3-way studio monitors with pure Beryllium inverted dome tweeters and flax cone subwoofers in walnut wood cabinet.',
    details: [
      'Pure Beryllium inverted dome tweeter',
      'Flax sandwich cone 6.5" bass driver',
      'Tri-amplified 250W Class-AB internal power',
      'Made in France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 34,
    season: ['cyber', 'winter'],
    tags: ['Monitors', 'Speakers', 'Beryllium', 'Studio']
  },

  // ==========================================
  // KIDS WEAR CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'k1',
    name: 'Little Atelier Organic Cashmere Cardigan',
    brand: 'Bonpoint Paris',
    category: 'kids',
    price: 420,
    description: 'Ultra-soft 100% organic Mongolian cashmere knit cardigan for toddlers with mother-of-pearl buttons.',
    details: [
      '100% Grade-A Mongolian Cashmere',
      'Hypoallergenic, natural thermal regulation',
      'Genuine mother-of-pearl button closure',
      'Comes in a keepsake linen storage pouch'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 28,
    season: ['autumn', 'winter', 'spring'],
    isNewDrop: true,
    tags: ['Childrenswear', 'Cashmere', 'Keepsake', 'Junior']
  },
  {
    id: 'k2',
    name: 'Mini Runway Velvet Bow Dress',
    brand: 'Baby Dior Atelier',
    category: 'kids',
    price: 680,
    description: 'Adorable cotton-velvet party dress with silk organza collar and delicate hand-embroidered floral motif.',
    details: [
      'Soft cotton velvet with smooth silk lining',
      'Back hidden zipper with silk covered buttons',
      'Hand-embroidered organza Peter Pan collar',
      'Made in France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513152697235-fe34c283646a?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 19,
    season: ['winter', 'spring'],
    isLimitedEdition: true,
    tags: ['Kids Dress', 'Velvet', 'Partywear', 'Junior']
  },
  {
    id: 'k3',
    name: 'Handcrafted Solid Oak Heirloom Rocking Horse',
    brand: 'Atelier Enfant',
    category: 'kids',
    price: 850,
    description: 'Artisanal rocking horse hand-carved from FSC-certified European oak with organic saddle leather and natural flax hair.',
    details: [
      '100% Solid European Oak with non-toxic linseed oil finish',
      'Hand-stitched vegetable-tanned saddle leather',
      'Designed as a generational keepsake heirloom',
      'Handcrafted in Bavaria, Germany'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566438480900-0609be27a4be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 12,
    season: ['winter', 'autumn', 'spring'],
    isLimitedEdition: true,
    tags: ['Heirloom', 'Toy', 'Oak', 'Kids Room']
  },
  {
    id: 'k4',
    name: 'Organic Cotton Cable Knit Junior Sweater',
    brand: 'Tartine et Chocolat',
    category: 'kids',
    price: 320,
    description: 'Cozy cable-knit sweater in GOTS-certified organic cotton with raglan sleeves and natural wood buttons.',
    details: [
      '100% GOTS Certified Organic Cotton',
      'Super-soft pre-washed yarn prevents itching',
      'Wood button shoulder detail for easy dressing',
      'Machine washable gently'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 22,
    season: ['autumn', 'winter'],
    tags: ['Knitwear', 'Organic', 'Childrenswear']
  },
  {
    id: 'k5',
    name: 'Junior Linen Sailor Suit with Pearl Buttons',
    brand: 'Il Gufo Atelier',
    category: 'kids',
    price: 510,
    description: 'Classic two-piece linen suit for young boys with contrast navy sailor trim and horn button fastenings.',
    details: [
      '100% Pure Italian Slub Linen',
      'Elasticated comfortable waistband trousers',
      'Breathable summer event wear',
      'Made in Italy'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513152697235-fe34c283646a?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 16,
    season: ['spring', 'summer'],
    tags: ['Linen', 'Suit', 'Junior Formal']
  },
  {
    id: 'k6',
    name: 'Little Couture Shearling Winter Parka',
    brand: 'Moncler Enfant',
    category: 'kids',
    price: 890,
    description: 'Heavy winter down parka for children with plush shearling-lined detachable hood and waterproof shell.',
    details: [
      '90/10 Goose Down Insulation',
      'Waterproof and wind-proof technical fabric',
      'Genuine shearling removable hood trim',
      'Crafted for alpine cold protection'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 31,
    season: ['winter'],
    isNewDrop: true,
    tags: ['Parka', 'Winterwear', 'Shearling', 'Down Jacket']
  },

  // ==========================================
  // BEAUTY CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'b1',
    name: 'Botanical Cell Nectar Serum',
    brand: 'Aura Botanica',
    category: 'beauty',
    price: 280,
    description: 'Bio-fermented Alpine rose stem cell elixir infused with 24K gold flakes and quad-molecular hyaluronic acid for instant glass-skin radiance.',
    details: [
      'Deeply hydrates up to 72 hours',
      'Stimulates collagen & cellular repair',
      'Non-comedogenic, 100% vegan formula',
      'Dermatologist tested on sensitive skin'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608248597261-833258657640?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 142,
    season: ['spring', 'summer', 'winter'],
    isNewDrop: true,
    tags: ['Serum', 'Anti-Aging', 'Glass Skin', 'Vegan'],
    skinType: ['Dry', 'Normal', 'Combination', 'Sensitive']
  },
  {
    id: 'b2',
    name: 'Luminescent Velvet Silk Lip Elixir',
    brand: 'Lumière Beauté',
    category: 'beauty',
    price: 68,
    description: 'Weightless lip velvet that cushions lips with organic jojoba butter and mineral pigments for a soft-focus cloud finish.',
    details: [
      'Infused with cold-pressed rosehip seed oil',
      'Smooth non-sticky velvet stain',
      'Includes custom weighted rose gold applicator',
      'Refillable glass bullet cartridge'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1631730486784-5456119f69ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.7,
    reviewCount: 89,
    season: ['autumn', 'spring', 'cyber'],
    tags: ['Lipstick', 'Velvet Finish', 'Refillable'],
    shadeHex: '#be123c',
    variants: [
      { id: 'b2-v1', name: 'Crimson Velvet', colorHex: '#be123c', inStock: true },
      { id: 'b2-v2', name: 'Nude Cashmere', colorHex: '#d97706', inStock: true },
      { id: 'b2-v3', name: 'Mauve Sunset', colorHex: '#9d174d', inStock: true }
    ]
  },
  {
    id: 'b3',
    name: '24K Quartz Gua Sha & Facial Sculptor',
    brand: 'Aura Botanica',
    category: 'beauty',
    price: 145,
    description: 'Hand-carved Brazilian rose quartz tool electroplated with 24-karat pure gold edges for thermal lymphatic drainage massage.',
    details: [
      '100% natural grade-A Brazilian Rose Quartz',
      'Promotes microcirculation & jawline contouring',
      'Comes with velvet travel case and cleansing serum',
      'Cold-retention stone tech'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512290900673-70020a16d8a7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 64,
    season: ['spring', 'summer', 'autumn', 'winter'],
    tags: ['Gua Sha', 'Facial Tool', 'Rose Quartz']
  },
  {
    id: 'b4',
    name: 'Midnight Oud & Damask Rose Eau de Parfum',
    brand: 'Maison Francis Kurkdjian',
    category: 'beauty',
    price: 390,
    description: 'Extrait de Parfum blending rare Cambodian agarwood, velvety May rose, and warm amber resin in a hand-blown crystal flacon.',
    details: [
      'Top Notes: Bulgarian Rose, Saffron',
      'Heart Notes: Laos Oud Wood, Violet',
      'Base Notes: Benzoin, Amber, Vanilla',
      'Hand-crafted in Paris'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 52,
    season: ['autumn', 'winter'],
    isLimitedEdition: true,
    tags: ['Perfume', 'Fragrance', 'Oud', 'Couture Beauty']
  },
  {
    id: 'b5',
    name: 'Imperial Caviar Rejuvenating Eye Cream',
    brand: 'La Prairie Atelier',
    category: 'beauty',
    price: 310,
    description: 'Luxury eye balm infused with Swiss black caviar extract and bio-peptide complex to diminish fine lines and lift under-eye contours.',
    details: [
      'Rich Swiss caviar water matrix',
      'Visibly tightens and brightens under-eye area',
      'Comes with silver cooling massage wand',
      'Made in Switzerland'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1608248597261-833258657640?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1608248597261-833258657640?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 41,
    season: ['winter', 'autumn'],
    tags: ['Eye Cream', 'Caviar', 'Anti-Aging', 'Swiss']
  },
  {
    id: 'b6',
    name: 'Rose Quartz Hydro-Infusion Face Mist',
    brand: 'Aura Botanica',
    category: 'beauty',
    price: 95,
    description: 'Energizing micro-mist with organic rose hydrosol, niacinamide, and crushed pearl dust for instantly refreshed, luminous skin.',
    details: [
      '100% Organic Damask Rose Hydrosol',
      'Fine micro-droplet diffuser pump',
      'Sets makeup with dewy glow',
      'Cruelty-free & eco-cert certified'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 38,
    season: ['spring', 'summer'],
    tags: ['Face Mist', 'Rose Water', 'Hydration']
  },

  // ==========================================
  // TECH CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 't1',
    name: 'Obsidian Audio Spatial Headphones Pro',
    brand: 'Acoustic Cybernetics',
    category: 'tech',
    price: 649,
    originalPrice: 720,
    description: 'Closed-back planar magnetic headphones built with milled aerospace titanium, lambskin cushions, and lossy-free ultra-wide wireless DAC.',
    details: [
      'Planar magnetic drivers with 5Hz–50kHz response',
      'Hybrid active noise cancellation with transparency mode',
      'Bluetooth 5.4 + lossless USB-C 32-bit audio interface',
      '45-hour continuous battery life with rapid charging'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 210,
    season: ['cyber', 'autumn', 'winter'],
    isNewDrop: true,
    has3DPreview: true,
    tags: ['Audio', 'Planar Magnetic', 'Titanium', 'Lossless'],
    specs: {
      'Driver Type': '50mm Planar Magnetic',
      'Frequency Response': '5Hz - 50,000Hz',
      'Impedance': '32 Ohms',
      'Connectivity': 'Bluetooth 5.4 / USB-C'
    }
  },
  {
    id: 't2',
    name: 'Cyberpunk Gasket Mechanical Keyboard',
    brand: 'HexKeys Hardware',
    category: 'tech',
    price: 320,
    description: 'Solid CNC anodized aluminum chassis with gasket mount, per-key RGB lighting, hot-swappable tactile switches, and frosted polycarbonate keycaps.',
    details: [
      'FR4 plate with sound dampening silicone foam',
      'Tri-mode wireless (2.4G / Bluetooth / Type-C)',
      'Pre-lubed custom magnetic hall-effect switches',
      'Programmable QMK/VIA key mapping'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 95,
    season: ['cyber', 'winter'],
    tags: ['Keyboard', 'Mechanical', 'RGB', 'Custom'],
    specs: {
      'Layout': '75% Compact Explosive',
      'Case Material': 'CNC 6063 Aluminum',
      'Mount Type': 'Gasket Mount'
    }
  },
  {
    id: 't3',
    name: 'Foldable Holographic Smart Display Hub',
    brand: 'Vortex Visuals',
    category: 'tech',
    price: 1290,
    description: 'Ultra-thin 16-inch 120Hz OLED screen with transparent bezel, touch gesture controls, and integrated neural AI coprocessor.',
    details: [
      '4K OLED touch panel with 100% DCI-P3 color gamut',
      'Magnetic kickstand with multi-angle tilt',
      'Dual Thunderbolt 4 ports with 100W passthrough charging',
      'Under-display spatial camera and micro-speakers'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 41,
    season: ['cyber', 'summer'],
    isLimitedEdition: true,
    tags: ['Display', 'OLED', '4K', 'Futuristic']
  },
  {
    id: 't4',
    name: 'Precision Titanium Wireless Ergonomic Mouse',
    brand: 'Lazer Precision',
    category: 'tech',
    price: 220,
    description: 'Skeletal titanium frame wireless mouse with 30,000 DPI optical sensor and ceramic glide feet for effortless control.',
    details: [
      'Magnesium-titanium alloy skeletal frame (52g weight)',
      'PAW3395 30,000 DPI optical engine',
      'Optical micro-switches rated for 90M clicks',
      '4KHz wireless polling rate USB receiver'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 57,
    season: ['cyber', 'winter'],
    tags: ['Mouse', 'Titanium', 'Ergonomic', 'Wireless']
  },
  {
    id: 't5',
    name: 'Neural AI Smart Watch Band with Sapphire Glass',
    brand: 'Cyber Pulse Labs',
    category: 'tech',
    price: 890,
    description: 'Titanium smart health monitor with sapphire crystal glass, continuous ECG, hydration sensor, and neural biometric tracker.',
    details: [
      'Grade 5 Titanium case with DLC scratch resistance',
      'Continuous ECG, SpO2 & VO2 max telemetry',
      '14-day battery life with solar cell rim',
      'Waterproof up to 100 meters'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 83,
    season: ['cyber', 'spring'],
    isNewDrop: true,
    tags: ['Smart Watch', 'Titanium', 'Biometric', 'Fitness']
  },
  {
    id: 't6',
    name: 'Cybernetic Portable SSD Storage Vault 4TB',
    brand: 'Glyph Vault',
    category: 'tech',
    price: 450,
    description: 'Rugged CNC aluminum enclosure SSD with hardware 256-bit AES encryption and blistering 2800MB/s transfer speeds.',
    details: [
      '4TB NVMe Gen4 SSD internals',
      'IP67 shockproof and waterproof aluminum shell',
      'Biometric fingerprint unlock touch pad',
      'Thunderbolt 4 / USB 4 interface'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 39,
    season: ['cyber', 'autumn'],
    tags: ['SSD', 'Storage', 'Thunderbolt', 'Encrypted']
  },

  // ==========================================
  // LIVING CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'l1',
    name: 'Architectural Curved Bouclé Lounge Chair',
    brand: 'Maison Nordique',
    category: 'living',
    price: 3200,
    originalPrice: 3600,
    description: 'Sculptural reading chair wrapped in Italian heavy bouclé fabric with a hand-carved solid smoked oak internal framework.',
    details: [
      'Textured wool-cotton blend bouclé upholstery',
      'FSC-certified solid oak base frame',
      'High-resilience memory foam core with duck down topper',
      'Custom artisan made to order in Copenhagen'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580481072645-022f9a6d8310?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 28,
    season: ['autumn', 'winter', 'spring'],
    isLimitedEdition: true,
    tags: ['Chair', 'Bouclé', 'Architectural', 'Furniture'],
    specs: {
      'Dimensions': 'W: 92cm x D: 88cm x H: 76cm',
      'Seat Height': '42cm',
      'Upholstery': '80% Wool / 20% Cotton Bouclé'
    },
    variants: [
      { id: 'l1-v1', name: 'Cream Linen', colorHex: '#f5f5dc', inStock: true },
      { id: 'l1-v2', name: 'Terracotta Earth', colorHex: '#c2410c', inStock: true }
    ]
  },
  {
    id: 'l2',
    name: 'Minimalist Travertine Marble Coffee Table',
    brand: 'Atelier Earth',
    category: 'living',
    price: 2150,
    description: 'Monolithic coffee table crafted from single-slab honed Roman travertine marble with natural veining and soft pillared legs.',
    details: [
      'Authentic Roman honed travertine stone',
      'Sealed with stain-resistant matte protective coating',
      'Beveled hand-polished edge detailing',
      'Each piece features unique geological veining'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 33,
    season: ['spring', 'summer', 'autumn'],
    tags: ['Table', 'Travertine', 'Marble', 'Organic']
  },
  {
    id: 'l3',
    name: 'Mushroom Glass Ambient Table Lamp',
    brand: 'Studio Lumin',
    category: 'living',
    price: 490,
    description: 'Hand-blown opal glass lamp producing warm diffusion, controlled via touch capacitive brass dimmer dial.',
    details: [
      'Mouth-blown Venetian opal glass diffuser',
      'Solid brushed brass base with laser emblem',
      'Warm-dim LED filament engine (2200K–2700K)',
      'Touch-sensitive 3-stage step dimmer'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 76,
    season: ['autumn', 'winter'],
    tags: ['Lighting', 'Glass', 'Brass', 'Ambient']
  },
  {
    id: 'l4',
    name: 'Hand-Woven Organic Wool Scandinavian Rug',
    brand: 'Kvadrat Textiles',
    category: 'living',
    price: 1890,
    description: 'Plush high-pile Scandinavian rug hand-knotted from un-dyed New Zealand virgin wool for organic tactile warmth.',
    details: [
      '100% Un-dyed New Zealand Virgin Wool',
      'Hand-knotted by master artisans',
      'Hypoallergenic and naturally dirt resistant',
      'Custom sizing options available'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 42,
    season: ['autumn', 'winter'],
    tags: ['Rug', 'Wool', 'Scandinavian', 'Living']
  },
  {
    id: 'l5',
    name: 'Sculptural Brass Fluted Pedestal Vase',
    brand: 'Menu Copenhagen',
    category: 'living',
    price: 640,
    description: 'Heavy solid brass floor vase with hand-carved fluted vertical grooves that catch ambient light.',
    details: [
      'Solid spun brass with hand-satin patina',
      'Protective clear lacquer coating prevents tarnish',
      'Heavy weighted base for stability',
      'Made in Denmark'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 29,
    season: ['spring', 'summer'],
    tags: ['Vase', 'Brass', 'Sculptural', 'Decor']
  },
  {
    id: 'l6',
    name: 'Artisan Ceramic Hand-Poured Candle Sculpture',
    brand: 'Diptyque Atelier',
    category: 'living',
    price: 210,
    description: 'Triple-wick hand-poured soy wax candle infused with fig wood, cypress, and white cedar inside a terracotta ceramic pot.',
    details: [
      '100% Botanical Soy Wax with cotton wicks',
      'Approx. 120 hours clean burning time',
      'Re-usable handmade terracotta vessel',
      'Poured in Grasse, France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 88,
    season: ['autumn', 'winter'],
    tags: ['Candle', 'Fragrance', 'Ceramic', 'Home']
  },

  // ==========================================
  // FASHION CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'f1',
    name: 'Atelier Double-Breasted Cashmere Trench',
    brand: 'ELEVATION Atelier',
    category: 'fashion',
    price: 2450,
    originalPrice: 2850,
    description: 'Sculptural double-breasted trench coat tailored in 100% Mongolian cashmere with hand-stitched horn buttons and liquid silk lining.',
    details: [
      'Hand-finished lapels with storm flap detail',
      'Removable belt with brushed palladium buckle',
      'Internal smartphone & passport pockets',
      'Dry clean only by leather & couture specialists'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 38,
    season: ['autumn', 'winter'],
    isNewDrop: true,
    isLimitedEdition: true,
    tags: ['Cashmere', 'Outerwear', 'Couture', 'Runway'],
    fitType: 'Structured Oversized',
    variants: [
      { id: 'v1', name: 'Camel Warm', colorHex: '#C19A6B', inStock: true },
      { id: 'v2', name: 'Obsidian Black', colorHex: '#111111', inStock: true }
    ]
  },
  {
    id: 'f2',
    name: 'Cybernetic Techwear Anorak V2',
    brand: 'Neo-Tokyo Lab',
    category: 'fashion',
    price: 890,
    description: 'Waterproof 3-layer Gore-Tex Pro shell with modular magnetic harness pockets, reflective cyber piping, and integrated optical hood.',
    details: [
      '100% waterproof seam-taped membrane',
      'Fidlock magnetic quick-release chest straps',
      'Thermal laser-cut ventilation ports',
      'Thumb-loop articulated storm cuffs'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewCount: 52,
    season: ['cyber', 'autumn', 'winter'],
    isNewDrop: true,
    tags: ['Techwear', 'Gore-Tex', 'Streetwear', 'Limited'],
    fitType: 'Modular Athletic'
  },
  {
    id: 'f3',
    name: 'Savile Row Bespoke Double-Breasted Wool Tuxedo',
    brand: 'Gieves & Hawkes Atelier',
    category: 'fashion',
    price: 3200,
    originalPrice: 3600,
    description: 'Masterfully tailored men’s double-breasted tuxedo in Super 180s Virgin Wool with silk satin peak lapels and horn buttons.',
    details: [
      '100% Super 180s Merino Virgin Wool',
      'Hand-stitched silk satin peak lapels and cummerbund alignment',
      'Floating canvas inner chest piece for custom anatomical drape',
      'Crafted in Savile Row, London'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 42,
    season: ['autumn', 'winter'],
    isNewDrop: true,
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Menswear', 'Men', 'Tuxedo', 'Tailoring', 'Bespoke'],
    fitType: 'Bespoke Slim Fit'
  },
  {
    id: 'f4',
    name: 'Italian Nappa Leather Biker Jacket with Sterling Silver Hardware',
    brand: 'Maison Noir Sartorial',
    category: 'fashion',
    price: 4850,
    description: 'Sculpted men’s lambskin leather jacket with hand-burnished finish, heavy 925 sterling silver zippers, and cupro quilted thermal lining.',
    details: [
      '100% Full-grain Italian Lambskin Nappa',
      'Solid 925 Sterling Silver hand-chased zips and buckle hardware',
      'Anatomically articulated sleeve bellows',
      'Handmade in Florence, Italy'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 31,
    season: ['autumn', 'winter', 'cyber'],
    isNewDrop: true,
    tags: ['Menswear', 'Leather Jacket', 'Biker', 'Florence'],
    fitType: 'Structured Biker Fit'
  },
  {
    id: 'f5',
    name: 'Structured Pearl-Embellished Bouclé Jacket',
    brand: 'Chanel Atelier Paris',
    category: 'fashion',
    price: 6400,
    description: 'Iconic women’s tailored bouclé tweed jacket with hand-strung freshwater pearl trim, braided metallic chain hem, and silk lining.',
    details: [
      'Signature Wool-Silk Bouclé Tweed',
      'Hand-embroidered freshwater pearl trim',
      'Weight-balanced brass chain sewn into interior hem',
      'Crafted in Paris, France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 29,
    season: ['autumn', 'spring'],
    isNewDrop: true,
    tags: ['Bouclé', 'Blazer', 'Jacket', 'Parisian', 'Couture'],
    fitType: 'Structured Atelier Fit'
  },
  {
    id: 'f6',
    name: 'Ethereal Silk Chiffon Pleated Runway Cape Coat',
    brand: 'Elie Saab Haute Couture',
    category: 'fashion',
    price: 5200,
    description: 'Breathtaking floor-length women’s cape jacket in multi-tonal silk chiffon with hand-pleated sunray lapels and Swarovski crystal shoulders.',
    details: [
      '100% Pure Mulberry Silk Chiffon',
      'Hand-sewn Swarovski crystal shoulder attachments',
      'Haute Couture custom crafted in Paris'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 56,
    season: ['spring', 'summer'],
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Cape Coat', 'Couture', 'Silk', 'Runway']
  },

  // ==========================================
  // WATCHES & JEWELRY CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'w1',
    name: 'Chronograph Perpetual Skeleton Titanium',
    brand: 'Vacheron & Horologe',
    category: 'watches',
    price: 48500,
    originalPrice: 52000,
    description: 'Ultra-thin self-winding perpetual calendar chronograph with open-worked skeletonized dial in Grade 5 satin-brushed titanium.',
    details: [
      'In-house automatic caliber with 65-hour power reserve',
      'Moon phase indicator with lapis lazuli disc & gold stars',
      'Water resistant to 50 meters with screw-down sapphire back',
      'Includes titanium bracelet and quick-change alligator strap'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 14,
    season: ['winter', 'autumn', 'cyber'],
    isLimitedEdition: true,
    has3DPreview: true,
    tags: ['Watch', 'Chronograph', 'Titanium', 'Haute Horlogerie']
  },
  {
    id: 'w2',
    name: '2.5ct Emerald Cut Solitaire Diamond Ring',
    brand: 'Maison de l’Étoile',
    category: 'watches',
    price: 34000,
    description: 'Ethically sourced 2.5-carat D-color Flawless emerald cut diamond set in a platinum basket with micro-pave diamond band.',
    details: [
      'GIA certified 2.50ct Emerald Cut Diamond (D Color, FL Clarity)',
      '100% 950 Platinum setting with hidden diamond halo',
      'Accompanied by laser inscription & NFT digital passport',
      'Bespoke ring sizing included'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 9,
    season: ['spring', 'winter'],
    isLimitedEdition: true,
    tags: ['Jewelry', 'Diamond', 'Platinum', 'Couture']
  },
  {
    id: 'w3',
    name: 'Rose Gold Moonphase Tourbillon Masterpiece',
    brand: 'A. Lange & Söhne',
    category: 'watches',
    price: 52000,
    description: '18K Rose Gold manual wind timepiece featuring a flying tourbillon cage at 6 oclock and hand-engraved gold balance cock.',
    details: [
      '18K Rose Gold 40mm polished case',
      'One-minute flying tourbillon with stop-seconds',
      'Hand-stitched brown alligator leather strap',
      'Glashütte, Germany master craft'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 18,
    season: ['winter', 'autumn'],
    isLimitedEdition: true,
    tags: ['Tourbillon', 'Rose Gold', 'Watch', 'Glashütte']
  },
  {
    id: 'w4',
    name: 'Tahitian Black Pearl & Platinum Pendant',
    brand: 'Mikimoto Haute Joaillerie',
    category: 'watches',
    price: 12800,
    description: '14mm AAA Grade rare Tahitian black peacock cultured pearl suspended from a diamond-encrusted 950 platinum chain.',
    details: [
      '14.2mm Natural Tahitian Black Pearl with peacock overtone',
      '0.85ct VS1 round brilliant diamonds',
      '18-inch 950 platinum wheat chain',
      'Handmade in Tokyo'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 24,
    season: ['spring', 'summer'],
    tags: ['Pearl', 'Pendant', 'Platinum', 'Jewelry']
  },
  {
    id: 'w5',
    name: 'Vintage Ceramic Submariner Automatic Watch',
    brand: 'Rolex Geneva',
    category: 'watches',
    price: 18500,
    description: 'Classic 41mm Oystersteel diver watch with green Cerachrom ceramic bezel insert and black dial with luminescent hour markers.',
    details: [
      'Oystersteel 904L corrosion-resistant alloy',
      'Unidirectional rotating 60-minute Cerachrom bezel',
      'Calibre 3235 automatic movement with 70-hour power reserve',
      'Waterproof to 300 meters (1000 feet)'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 65,
    season: ['summer', 'autumn', 'cyber'],
    tags: ['Submariner', 'Diver Watch', 'Ceramic Bezel', 'Oystersteel']
  },
  {
    id: 'w6',
    name: 'Sapphire & Diamond Chandelier Drop Earrings',
    brand: 'Cartier Haute Joaillerie',
    category: 'watches',
    price: 24000,
    description: 'Breathtaking chandelier drop earrings featuring 8.5 carats of deep Royal Blue Ceylon sapphires surrounded by baguette diamonds.',
    details: [
      '8.50ct Ceylon Unheated Royal Blue Sapphires',
      '3.20ct VVS E-Color Baguette & Round Diamonds',
      '18K White Gold handmade articulated frame',
      'Made in Paris Atelier'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 12,
    season: ['winter', 'spring'],
    isLimitedEdition: true,
    tags: ['Sapphire', 'Earrings', 'Diamond', 'Cartier']
  },

  // ==========================================
  // POSTS CATEGORY (6 Unique Items)
  // ==========================================
  {
    id: 'p1',
    name: 'Atelier Autumn Lookbook Editorial Post #01',
    brand: 'ELEVATION Editorial',
    category: 'posts',
    price: 2450,
    description: 'Curated by Paris Atelier: "Layering raw Mongolian cashmere with structured leather boots for crisp autumnal evenings in Le Marais."',
    details: [
      'Shoppable Post Tag #01: Atelier Double-Breasted Cashmere Trench',
      'Shoppable Post Tag #02: Travertine Marble Coffee Table',
      'Photographed in Paris, France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 142,
    season: ['autumn', 'winter'],
    isNewDrop: true,
    tags: ['Lookbook', 'Editorial', 'Paris Style']
  },
  {
    id: 'p2',
    name: 'Glass-Skin Morning Botanical Ritual Edit #02',
    brand: 'Aura Botanica Journal',
    category: 'posts',
    price: 280,
    description: 'Morning skincare routine featuring our flagship Botanical Cell Nectar Serum and 24K Rose Quartz sculptor for flawless dewy radiance.',
    details: [
      'Shoppable Tag #01: Botanical Cell Nectar Serum ($280)',
      'Shoppable Tag #02: 24K Quartz Gua Sha Sculptor ($145)',
      'Curated for Spring & Summer Luminescence'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608248597261-833258657640?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 98,
    season: ['spring', 'summer'],
    isNewDrop: true,
    tags: ['Skincare', 'Glass Skin', 'Serum', 'Editorial']
  },
  {
    id: 'p3',
    name: 'Architectural Sanctuary Living Edit #03',
    brand: 'Maison Digest',
    category: 'posts',
    price: 3200,
    description: 'Explore the Copenhagen penthouse sanctuary featuring our Curved Bouclé Lounge Chair and Roman Travertine Coffee Table.',
    details: [
      'Shoppable Tag #01: Curved Bouclé Chair ($3,200)',
      'Shoppable Tag #02: Travertine Table ($2,150)',
      'Photographed in Copenhagen, Denmark'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 77,
    season: ['autumn', 'spring'],
    tags: ['Interior', 'Living', 'Architecture']
  },
  {
    id: 'p4',
    name: 'Haute Horlogerie & Diamond Showcase #04',
    brand: 'Geneva Horology Feed',
    category: 'posts',
    price: 48500,
    description: 'Inside the Geneva horology vault: Highlighting skeletonized titanium perpetual movements alongside 2.5ct emerald diamond cuts.',
    details: [
      'Shoppable Tag #01: Perpetual Skeleton Titanium ($48,500)',
      'Shoppable Tag #02: 2.5ct Emerald Diamond Ring ($34,000)',
      'Photographed in Geneva, Switzerland'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewCount: 112,
    season: ['winter', 'cyber'],
    tags: ['Watches', 'Diamonds', 'Geneva']
  },
  {
    id: 'p5',
    name: 'Cyberpunk Technical Outerwear Drop #05',
    brand: 'Neo-Tokyo Editorial',
    category: 'posts',
    price: 890,
    description: 'Rainy Shibuya night test: Gore-Tex 3-layer weatherproof magnetic shells combined with spatial acoustic headphones.',
    details: [
      'Shoppable Tag #01: Techwear Anorak V2 ($890)',
      'Shoppable Tag #02: Obsidian Audio Headphones ($649)',
      'Photographed in Shibuya, Tokyo'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 84,
    season: ['cyber', 'autumn'],
    tags: ['Cyberpunk', 'Techwear', 'Shibuya']
  },
  {
    id: 'p6',
    name: 'Little Atelier Children’s Couture Feature #06',
    brand: 'Vogue Enfant',
    category: 'posts',
    price: 420,
    description: 'Seasonal kids lookbook: Organic cashmere toddler cardigans paired with velvet organza dresses.',
    details: [
      'Shoppable Tag #01: Organic Cashmere Cardigan ($420)',
      'Shoppable Tag #02: Velvet Bow Dress ($680)',
      'Photographed in Provence, France'
    ],
    featuredImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewCount: 51,
    season: ['spring', 'winter'],
    tags: ['Kids Couture', 'Children', 'Bonpoint']
  }
];

// SHOP THE LOOK / SHOP THE ROOM HOTSPOT PRESETS
export const MOCK_HOTSPOTS: Record<string, { title: string; image: string; hotspots: Hotspot[] }> = {
  fashion: {
    title: 'Editorial Runway Lookbook - Drop 04',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hs1', x: 48, y: 32, productId: 'f1', title: 'Atelier Cashmere Trench', price: 2450, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs2', x: 65, y: 75, productId: 'd1', title: 'Emerald Velvet Gala Gown', price: 3850, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  beauty: {
    title: 'Aura Botanica Glass-Skin Morning Ritual',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hs-b1', x: 42, y: 48, productId: 'b1', title: 'Botanical Cell Nectar Serum', price: 280, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs-b2', x: 68, y: 62, productId: 'b2', title: 'Luminescent Velvet Lip Elixir', price: 68, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs-b3', x: 25, y: 70, productId: 'b3', title: '24K Quartz Gua Sha Sculptor', price: 145, image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  living: {
    title: 'Architectural Digest Living Sanctuary',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hs3', x: 35, y: 60, productId: 'l1', title: 'Curved Bouclé Lounge Chair', price: 3200, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs4', x: 62, y: 72, productId: 'l2', title: 'Travertine Marble Coffee Table', price: 2150, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs5', x: 80, y: 40, productId: 'l3', title: 'Mushroom Glass Ambient Lamp', price: 490, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  tech: {
    title: 'Cybernetic Setup & Studio Workspace',
    image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hs6', x: 28, y: 45, productId: 't1', title: 'Obsidian Audio Spatial Pro', price: 649, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80' },
      { id: 'hs7', x: 55, y: 65, productId: 't2', title: 'Gasket Mechanical Keyboard', price: 320, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  watches: {
    title: 'Haute Horlogerie & High Jewelry Atelier',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hsw1', x: 50, y: 45, productId: 'w1', title: 'Chronograph Perpetual Skeleton', price: 48500, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80' },
      { id: 'hsw2', x: 70, y: 65, productId: 'w2', title: '2.5ct Emerald Diamond Ring', price: 34000, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  dresses: {
    title: 'Gala & Runway Evening Gowns',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hsd1', x: 50, y: 50, productId: 'd1', title: 'Atelier Velvet Corset Evening Gown', price: 3850, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80' },
      { id: 'hsd2', x: 30, y: 70, productId: 'd2', title: 'Pleated Metallic Silk Column Dress', price: 2100, image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  electronics: {
    title: 'Acoustic Cybernetics & High-Fi Audio',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hse1', x: 45, y: 55, productId: 'e1', title: 'Neural Spatial Audio Cinema Pod', price: 1850, image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80' },
      { id: 'hse2', x: 75, y: 40, productId: 'e2', title: 'Leica Minimalist Camera', price: 6900, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  kids: {
    title: 'Little Atelier Luxury Junior Collection',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hsk1', x: 40, y: 50, productId: 'k1', title: 'Organic Cashmere Cardigan', price: 420, image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80' },
      { id: 'hsk2', x: 65, y: 60, productId: 'k2', title: 'Mini Runway Velvet Bow Dress', price: 680, image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  posts: {
    title: 'Editorial Lookbook Feed',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
    hotspots: [
      { id: 'hsp1', x: 50, y: 40, productId: 'p1', title: 'Atelier Autumn Lookbook #01', price: 2450, image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=80' },
      { id: 'hsp2', x: 70, y: 60, productId: 'p2', title: 'Glass-Skin Morning Ritual #02', price: 280, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=300&q=80' }
    ]
  }
};
