/**
 * Map Reading Catalogue 2026-27 — Structured Vendors, Rates & Presets
 * Includes:
 *   1. All items from Map Reading Catalogue 2026-27.pdf (Pages 1–15)
 *   2. All items from the Excel Sheet:
 *      - Map Reading Books, Workbooks & Project Books (No GST)
 *      - 75 Map Reading Rollup Charts (₹340, 18% GST Included — no extra GST added)
 *      - Boards & Frames for MR Nursery (+18% GST Extra)
 *      - Digital Models for MR Nursery (+18% GST Extra)
 */

const ROLLUP_CHART_TITLES = [
  'Dharmik Evam Samajik',
  'Yatayaat Sambandhit',
  'Audhyogik Evam Prashashnik',
  'Jal Sambandhit',
  'Vividh',
  'Disha Gyan : Surya Dwara',
  'Disha Gyan : Chandrama Dwara',
  'Disha Gyan : Manav Nirmit Vastoun Dwara',
  'Disha Gyan : Taaron Dwara',
  'Topo Forms : Paharon ke Uppar Banane Wali (Part 1)',
  'Topo Forms : Paharon ke Uppar Banane Wali (Part 2)',
  'Topo Forms : Paharon ke Niche Banane Wali (Part 1)',
  'Topo Forms : Paharon ke Niche Banane Wali (Part 2)',
  'Topo Forms : Jal Sambandhit (Part 1)',
  'Topo Forms : Jal Sambandhit (Part 2)',
  'Apni Sthiti Nirdharan : Re-section Method',
  'Apni Sthiti Nirdharan : Tri-section Method',
  'Apni Sthiti Nirdharan : Inter-section Method',
  'Point To Point Event',
  'Score Event',
  'Relay Event',
  'Cross Country Event',
  'Line Event',
  'Night Orienteering',
  'Setting of Map',
  'Map To Ground',
  'Ground To Map',
  'GIS – Paribhasha & Terms',
  'QGIS Key Board Shortcuts',
  'Night March Chart',
  'Night Navigation Party',
  'Enlargement',
  'Prakshepan (Enlargement) Banane ki Vidhiyan',
  'Defence aur Everest Series Map mein Antar',
  'DSM- Bahari Suchnayen',
  'DSM- Grid Reference System',
  'DSM- Sheet Number System',
  'Field Sketch',
  'Service Protractor',
  'Slopes',
  'Gradient & Tangent',
  'Military Symbols : (Arms & Corps)',
  'Military Symbols : (Symbols for Weapons)',
  'Military Symbols : (Size, Fortification & Adm.)',
  'Military Symbols : (Combinations)',
  'Military Symbols : (Miscellaneous)',
  'Chumbkiya Compass',
  'Technical Terms : (Map Sambandhit)',
  'Technical Terms : (Contours)',
  'Technical Terms : (Bearing)',
  'Jameen par Doori ka Anuman Lagana',
  'Dakshin Purv Asia Suchikram (SEAS)',
  'Surveykashak : Parichay evam Klatamak Shabd',
  'Surveykashak : Sena mein Mahatab evam Hardware',
  'Surveykashak : Flow Chart',
  'Surveykashak : Hardware evam Installation',
  'Antardrishyata : Chitriva Vidhiyan',
  'GPS : Parichay evam Klatamak Takniki',
  'GPS : Khand evam Karyapranali',
  'GPS : Receivers (Garmin & Magellan)',
  'Military GPS Pranali ke Prakar',
  'IRNSS : Parichya, Avashyakta evam Segments',
  'IRNSS : NavIC and Gagan',
  'IRNSS : Abbreviations/Technical Terms',
  'Garmin : GPS Receivers -65 S and 66 SR',
  'GPS Vs IRNSS',
  'DSM- Abbreviations/Technical Terms',
  'Relief Prakatan',
  'Indication of Land Marks (Jameen par Vastuyen Dikhana)',
  'API : Hawaii Photo Parichya, Avashyakta, Gun evam Dosh',
  'API : Hawaii Photo evam Nakeshe mein Antar',
  'API : Hawaii Photographs ke Prakar',
  'API : Hawaii Photographs ka Tulnatmak Adhyayan',
  'NVDs : Parichya, Avashyakta evam Prakar',
  'NVDs : Thermal Imaging'
];

const ROLLUP_CHART_ITEMS = ROLLUP_CHART_TITLES.map((title, idx) => ({
  id: 'rc-chart-' + String(idx + 1).padStart(2, '0'),
  category: 'MR Rollup Charts (GST Incl.)',
  name: 'MR Rollup Chart – ' + title,
  unit: 'Nos',
  medium: '',
  defaultQty: 1,
  rates: {
    aadhunik: { price: 340, discount: 0, gstLabel: '18% Incl.' }
  }
}));

window.CATALOG_DATA = {
  vendors: {
    aadhunik: {
      id: 'aadhunik',
      name: 'Aadhunik Creators',
      shortName: 'Aadhunik Creators',
      signatory: 'For AADHUNIK CREATORS',
      layout: 'boxed-split',
      gstn: '06BQVPS6374R1ZE',
      tagline: '',
      addressLines: [
        'Plot No-2404 T, Urban Estate, Part -3',
        'SECTOR 21, PANCHKULA. PIN- 134117 (Haryana)'
      ],
      email: 'pardeepsood1966@gmail.com, aadhunik.mr@gmail.com',
      phone: '9478916961, 9877096628',
      defaultDocPrefix: 'AC',
      defaultTerms: [
        'Valid for 30 days only',
        'Item once sold will not return'
      ],
      defaultNote: 'All the charges are included in the given price. No any other charges will be claim.'
    },
    designart: {
      id: 'designart',
      name: 'DesignArt',
      shortName: 'DesignArt',
      signatory: 'For DesignArt',
      layout: 'centered-blue',
      gstn: '03BDXPV5412Q2ZM',
      tagline: 'PRINTING | BOOKS | GENERAL ORDER SUPPLIER',
      addressLines: [
        'SCF 06, Vaisali Enclave, Baltana, (Punjab)'
      ],
      email: '',
      phone: '9653407242',
      defaultDocPrefix: 'DA',
      defaultTerms: [
        'Valid for 30 days only',
        'Item once sold will not return'
      ],
      defaultNote: 'All the charges are included in the given price. No any other charges will be claim.'
    },
    agrawal: {
      id: 'agrawal',
      name: 'Agrawal Stationery & General Store',
      shortName: 'Agrawal Stationery',
      signatory: 'For AS & GS',
      layout: 'centered-serif',
      gstn: '23ARGPA8136J1ZY',
      tagline: 'Deals in: All Kinds of Stationery, Books, Computer Hardware and General Order Supplier',
      addressLines: [
        'Gandhi Chock, Pachmarhi (MP) 461881'
      ],
      email: '',
      phone: '9406940678',
      defaultDocPrefix: 'AS',
      defaultTerms: [
        'Valid for 30 days only',
        'Item once sold will not return'
      ],
      defaultNote: 'All the charges are included in the given price. No any other charges will be claim.'
    },
    khukhrain: {
      id: 'khukhrain',
      name: 'KHUKHRAIN PRINTERS',
      shortName: 'Khukhrain Printers',
      signatory: 'For KHUKHRAIN PRINTERS',
      layout: 'centered-bold',
      gstn: '06AAGFK86H1ZX',
      tagline: '',
      addressLines: [
        '488, INDUSTRIAL AREA, PHASE-11, Panchkula Pin Code- 134113 (Haryana)'
      ],
      email: '',
      phone: '',
      defaultDocPrefix: 'KP',
      defaultTerms: [
        'Valid for 30 days only',
        'Item once sold will not return'
      ],
      defaultNote: 'All the charges are included in the given price. No any other charges will be claim.'
    }
  },

  categories: [
    'All',
    'Aadhunik Map Reading Books',
    'Workbooks & Project Books',
    'MR Rollup Charts (GST Incl.)',
    'Boards & Frames (+18% GST)',
    'Digital Models (+18% GST)',
    '3D/2D Map Books & Charts',
    'Roll Up Charts (PDF ₹360)',
    'GPS & GR Charts',
    'BFC Books',
    'Academic Books'
  ],

  /**
   * GST rules:
   *   - gstLabel: '-'          -> No GST (e.g. Books, Workbooks, Project Books)
   *   - gstLabel: '18% Incl.'  -> 18% GST already included in rate (no extra GST added)
   *   - gstLabel: '18%'        -> 18% GST EXTRA (calculated and added to bill total)
   */
  items: [
    // --- Aadhunik Map Reading Books (Sheet + PDF p.5–8, No GST) ---
    {
      id: 'mr-basic-hi',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Map Reading Basic',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 215, discount: 0, gstLabel: '-' },
        agrawal: { price: 225, discount: 0, gstLabel: '-' },
        khukhrain: { price: 220, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-basic-ro',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Map Reading Basic',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 215, discount: 0, gstLabel: '-' },
        agrawal: { price: 225, discount: 0, gstLabel: '-' },
        khukhrain: { price: 220, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-basic-en',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Map Reading Basic',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 215, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-qb-hi',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Map Reading Question Bank',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 260, discount: 0, gstLabel: '-' },
        agrawal: { price: 280, discount: 0, gstLabel: '-' },
        khukhrain: { price: 265, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-qb-ro',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Map Reading Question Bank',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 260, discount: 0, gstLabel: '-' },
        agrawal: { price: 280, discount: 0, gstLabel: '-' },
        khukhrain: { price: 265, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-nav-hi',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Navigator',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 105, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-nav-en',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Navigator',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 90, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-nav-ro',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Navigator',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 105, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'mr-nav-bi',
      category: 'Aadhunik Map Reading Books',
      name: 'Aadhunik Navigator By Pardeep Sood',
      unit: 'Nos',
      medium: 'Bilingual',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 165, discount: 0, gstLabel: '-' },
        agrawal: { price: 170, discount: 0, gstLabel: '-' },
        khukhrain: { price: 175, discount: 0, gstLabel: '-' }
      }
    },

    // --- Workbooks, Project Books & Agniveer (Sheet rows 9–25, No GST) ---
    {
      id: 'wb-std1-hi',
      category: 'Workbooks & Project Books',
      name: 'Assignment Work Book – Map Reading Std - I (Non-Contact Mode)',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 55, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'wb-std1-ro',
      category: 'Workbooks & Project Books',
      name: 'Assignment Work Book – Map Reading Std - I (Non-Contact Mode)',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 55, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'wb-std2-hi',
      category: 'Workbooks & Project Books',
      name: 'Assignment Work Book – Map Reading Std - II (Non-Contact Mode)',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 50, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'wb-std2-ro',
      category: 'Workbooks & Project Books',
      name: 'Assignment Work Book – Map Reading Std - II (Non-Contact Mode)',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 50, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl1-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- I, MR Std - I',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl1-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- I, MR Std - I',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl1-en',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- I, MR Std - I',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl2-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- II, MR Std - II',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl2-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- II, MR Std - II',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-lvl2-en',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book (Contact Mode) LEVEL- II, MR Std - II',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: { aadhunik: { price: 110, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-adv-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Advance',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rateMissing: true,
      rates: { aadhunik: { price: 0, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-adv-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Advance',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rateMissing: true,
      rates: { aadhunik: { price: 0, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-num-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Numericals',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rateMissing: true,
      rates: { aadhunik: { price: 0, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-num-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Numericals',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rateMissing: true,
      rates: { aadhunik: { price: 0, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-agni-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Agniveer (BMT+AMT)',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 175, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-agni-en',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Agniveer (BMT+AMT)',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: { aadhunik: { price: 175, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'mr-agni-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Agniveer (BMT+AMT)',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 175, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-agni-hi',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book Agniveer',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: { aadhunik: { price: 130, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-agni-en',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book Agniveer',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: { aadhunik: { price: 130, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pb-agni-ro',
      category: 'Workbooks & Project Books',
      name: 'Map Reading Project Book Agniveer',
      unit: 'Nos',
      medium: 'Roman',
      defaultQty: 1,
      rates: { aadhunik: { price: 130, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'pdp-bfc-agni',
      category: 'Workbooks & Project Books',
      name: 'Personality Development Programme (Precis BFC & PDP Agniveer)',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rateMissing: true,
      rates: { aadhunik: { price: 0, discount: 0, gstLabel: '-' } }
    },

    // --- 75 Map Reading Rollup Charts (Sheet rows 28–178, ₹340, 18% GST Included) ---
    ...ROLLUP_CHART_ITEMS,

    // --- Boards & Frames for Map Reading Nursery (Sheet rows 181–191, +18% GST Extra) ---
    {
      id: 'board-led-2x3',
      category: 'Boards & Frames (+18% GST)',
      name: "LEDs Board (Size 2'x3')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 4350, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'board-led-3x4',
      category: 'Boards & Frames (+18% GST)',
      name: "LEDs Board (Size 3'x4')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 8500, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'board-sandwich-2x3',
      category: 'Boards & Frames (+18% GST)',
      name: "Sandwich Board (Size 2'x3')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 3750, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'board-sandwich-3x4',
      category: 'Boards & Frames (+18% GST)',
      name: "Sandwich Board (Size 3'x4')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 7880, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'board-mdf-2x3',
      category: 'Boards & Frames (+18% GST)',
      name: "MDF Board with Wooden Frame (Size 2'x3')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 1750, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'board-mdf-3x4',
      category: 'Boards & Frames (+18% GST)',
      name: "MDF Board with Wooden Frame (Size 3'x4')",
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 3180, discount: 0, gstLabel: '18%' } }
    },

    // --- Digital Map Reading Nursery Models (Sheet rows 195–199, +18% GST Extra) ---
    {
      id: 'model-phases-moon',
      category: 'Digital Models (+18% GST)',
      name: 'Phases of Moon (Digital Map Reading Nursery Model)',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 72500, discount: 0, gstLabel: '18%' } }
    },
    {
      id: 'model-star-const',
      category: 'Digital Models (+18% GST)',
      name: 'Star Constellations (Digital Map Reading Nursery Model)',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 72500, discount: 0, gstLabel: '18%' } }
    },

    // --- Academic / Reference Books (PDF Pages 1, 2, 3, No GST) ---
    {
      id: 'acad-phy-11',
      category: 'Academic Books',
      name: 'Physics Class XI by HC Verma',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 560, discount: 10, gstLabel: '-' },
        designart: { price: 560, discount: 5, gstLabel: '-' },
        agrawal: { price: 560, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-phy-12',
      category: 'Academic Books',
      name: 'Physics Class XII by HC Verma',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 560, discount: 10, gstLabel: '-' },
        designart: { price: 560, discount: 5, gstLabel: '-' },
        agrawal: { price: 560, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-bio-11',
      category: 'Academic Books',
      name: 'Biology Class XI by Pardeep',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 1500, discount: 10, gstLabel: '-' },
        designart: { price: 1500, discount: 5, gstLabel: '-' },
        agrawal: { price: 1500, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-bio-12',
      category: 'Academic Books',
      name: 'Biology Class XII by Pardeep',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 1500, discount: 10, gstLabel: '-' },
        designart: { price: 1500, discount: 5, gstLabel: '-' },
        agrawal: { price: 1500, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-chem-11',
      category: 'Academic Books',
      name: 'Chemistry Comprehensive Class XI',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 1179, discount: 6.7, gstLabel: '-' },
        designart: { price: 1179, discount: 5, gstLabel: '-' },
        agrawal: { price: 1179, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-chem-12',
      category: 'Academic Books',
      name: 'Chemistry Comprehensive Class XII',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 1209, discount: 10, gstLabel: '-' },
        designart: { price: 1209, discount: 5, gstLabel: '-' },
        agrawal: { price: 1209, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-math-11',
      category: 'Academic Books',
      name: 'Math by RD Sharma Class XI',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 995, discount: 10, gstLabel: '-' },
        designart: { price: 995, discount: 5, gstLabel: '-' },
        agrawal: { price: 995, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-math-12',
      category: 'Academic Books',
      name: 'Math by RD Sharma Class XII',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 1435, discount: 10, gstLabel: '-' },
        designart: { price: 1435, discount: 5, gstLabel: '-' },
        agrawal: { price: 1435, discount: 5, gstLabel: '-' }
      }
    },
    {
      id: 'acad-nios-hi',
      category: 'Academic Books',
      name: 'NIOS Guide Class XII (Hindi)',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 420, discount: 28, gstLabel: '-' },
        designart: { price: 420, discount: 5, gstLabel: '-' },
        agrawal: { price: 420, discount: 15, gstLabel: '-' }
      }
    },
    {
      id: 'acad-nios-en',
      category: 'Academic Books',
      name: 'NIOS Guide Class XII (English)',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 1,
      rates: {
        aadhunik: { price: 350, discount: 28, gstLabel: '-' },
        designart: { price: 350, discount: 5, gstLabel: '-' },
        agrawal: { price: 350, discount: 15, gstLabel: '-' }
      }
    },

    // --- Roll Up Charts (PDF Page 4, ₹360) ---
    {
      id: 'roll-mil-sym',
      category: 'Roll Up Charts (PDF ₹360)',
      name: 'Roll Up Charts – Military Symbols',
      unit: 'Nos',
      medium: '',
      defaultQty: 4,
      rates: { aadhunik: { price: 360, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'roll-field-sketch',
      category: 'Roll Up Charts (PDF ₹360)',
      name: 'Roll Up Charts – Field Sketch',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 360, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'roll-night-march',
      category: 'Roll Up Charts (PDF ₹360)',
      name: 'Roll Up Charts – Night March Chart',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 360, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'roll-night-nav',
      category: 'Roll Up Charts (PDF ₹360)',
      name: 'Roll Up Charts – Night Nav Party',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 360, discount: 0, gstLabel: '-' } }
    },
    {
      id: 'roll-enlarge',
      category: 'Roll Up Charts (PDF ₹360)',
      name: 'Roll Up Charts – Enlargement',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 360, discount: 0, gstLabel: '-' } }
    },

    // --- BFC Books (PDF Pages 9, 11, 12, No GST) ---
    {
      id: 'bfc-10-hi',
      category: 'BFC Books',
      name: 'BFC Cl – 10th Hindi',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 230, discount: 0, gstLabel: '-' },
        agrawal: { price: 250, discount: 0, gstLabel: '-' },
        khukhrain: { price: 260, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'bfc-10-en',
      category: 'BFC Books',
      name: 'BFC Cl – 10th English',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 230, discount: 0, gstLabel: '-' },
        agrawal: { price: 250, discount: 0, gstLabel: '-' },
        khukhrain: { price: 260, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'bfc-10-ss',
      category: 'BFC Books',
      name: 'BFC Cl – 10th Social Sc.',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 245, discount: 0, gstLabel: '-' },
        agrawal: { price: 250, discount: 0, gstLabel: '-' },
        khukhrain: { price: 260, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'bfc-12-hi',
      category: 'BFC Books',
      name: 'BFC Cl – 12th Hindi',
      unit: 'Nos',
      medium: 'Hindi',
      defaultQty: 31,
      rates: {
        aadhunik: { price: 232.75, discount: 0, gstLabel: '-' },
        agrawal: { price: 240, discount: 0, gstLabel: '-' },
        khukhrain: { price: 250, discount: 0, gstLabel: '-' }
      }
    },
    {
      id: 'bfc-12-en',
      category: 'BFC Books',
      name: 'BFC Cl – 12th English',
      unit: 'Nos',
      medium: 'English',
      defaultQty: 31,
      rates: {
        aadhunik: { price: 232.75, discount: 0, gstLabel: '-' },
        agrawal: { price: 240, discount: 0, gstLabel: '-' },
        khukhrain: { price: 240, discount: 0, gstLabel: '-' }
      }
    },

    // --- 3D / 2D Map Books & Map Reading Charts (PDF Page 10, No GST) ---
    {
      id: 'map-india-3d',
      category: '3D/2D Map Books & Charts',
      name: 'India 3D Map Book',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: { aadhunik: { price: 4012, discount: 10, gstLabel: '-' } }
    },
    {
      id: 'map-world-3d',
      category: '3D/2D Map Books & Charts',
      name: 'World 3D Map Book',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 4223, discount: 10, gstLabel: '-' } }
    },
    {
      id: 'map-world-2d',
      category: '3D/2D Map Books & Charts',
      name: 'World 2D Map Book',
      unit: 'Nos',
      medium: '',
      defaultQty: 1,
      rates: { aadhunik: { price: 2723, discount: 10, gstLabel: '-' } }
    },
    {
      id: 'map-mr-charts',
      category: '3D/2D Map Books & Charts',
      name: 'Map Reading Charts',
      unit: 'Nos',
      medium: '',
      defaultQty: 10,
      rates: { aadhunik: { price: 944.5, discount: 10, gstLabel: '-' } }
    },

    // --- GPS / Field Sketch / GR Charts (PDF Pages 13–15, GST Included) ---
    {
      id: 'chart-gps',
      category: 'GPS & GR Charts',
      name: 'GPS',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 528, discount: 0, gstLabel: 'Included' },
        designart: { price: 540, discount: 0, gstLabel: 'Included' },
        agrawal: { price: 535, discount: 0, gstLabel: 'Included' }
      }
    },
    {
      id: 'chart-field-sketch',
      category: 'GPS & GR Charts',
      name: 'Field Sketch',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 528, discount: 0, gstLabel: 'Included' },
        designart: { price: 540, discount: 0, gstLabel: 'Included' },
        agrawal: { price: 535, discount: 0, gstLabel: 'Included' }
      }
    },
    {
      id: 'chart-fop',
      category: 'GPS & GR Charts',
      name: 'Finding Own Position',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 528, discount: 0, gstLabel: 'Included' },
        designart: { price: 540, discount: 0, gstLabel: 'Included' },
        agrawal: { price: 535, discount: 0, gstLabel: 'Included' }
      }
    },
    {
      id: 'chart-4-gr',
      category: 'GPS & GR Charts',
      name: 'Four Figure GR',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 528, discount: 0, gstLabel: 'Included' },
        designart: { price: 540, discount: 0, gstLabel: 'Included' },
        agrawal: { price: 535, discount: 0, gstLabel: 'Included' }
      }
    },
    {
      id: 'chart-6-gr',
      category: 'GPS & GR Charts',
      name: 'Six Figure GR',
      unit: 'Nos',
      medium: '',
      defaultQty: 2,
      rates: {
        aadhunik: { price: 528, discount: 0, gstLabel: 'Included' },
        designart: { price: 540, discount: 0, gstLabel: 'Included' },
        agrawal: { price: 535, discount: 0, gstLabel: 'Included' }
      }
    }
  ],

  presets: [
    {
      id: 'preset-boards-models',
      label: 'MR Nursery Boards & Digital Models (+18% GST Extra)',
      vendorId: 'aadhunik',
      docType: 'INVOICE',
      docNo: '881',
      date: '2026-12-25',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned items as per the rates given below :-',
      columns: { medium: false, discount: false, gst: true },
      autoRoundOff: true,
      itemIds: [
        'board-led-2x3',
        'board-led-3x4',
        'board-sandwich-2x3',
        'board-sandwich-3x4',
        'board-mdf-2x3',
        'board-mdf-3x4',
        'model-phases-moon',
        'model-star-const'
      ]
    },
    {
      id: 'preset-3d-map',
      label: '3D/2D Map Books — HQ Western Command (p.10)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '877',
      date: '2026-12-18',
      customerName: 'The Col GS (Edn),',
      customerAddress: 'HQ Western Command,\nChandimandir',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned books as per the rates given below :-',
      columns: { medium: false, discount: true, gst: false },
      autoRoundOff: true,
      itemIds: ['map-india-3d', 'map-world-3d', 'map-world-2d', 'map-mr-charts']
    },
    {
      id: 'preset-mr-books',
      label: 'Map Reading Books — HQ 40 Arty Div (p.5–7)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '879',
      date: '2026-10-31',
      customerName: 'The SO-1 (Edn),',
      customerAddress: 'HQ 40 Arty Div (Edn Br)\nPIN - 908440\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned items as per the rates given below :-',
      columns: { medium: true, discount: false, gst: false },
      autoRoundOff: true,
      itemIds: ['mr-nav-bi', 'mr-qb-hi', 'mr-qb-ro', 'mr-basic-hi', 'mr-basic-ro']
    },
    {
      id: 'preset-workbooks',
      label: 'MR Workbooks & Agniveer Books (No GST)',
      vendorId: 'aadhunik',
      docType: 'INVOICE',
      docNo: '882',
      date: '2026-12-25',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned books as per the rates given below :-',
      columns: { medium: true, discount: false, gst: false },
      autoRoundOff: true,
      itemIds: ['wb-std1-hi', 'wb-std2-hi', 'pb-lvl1-hi', 'pb-lvl2-hi', 'mr-agni-hi', 'pb-agni-hi']
    },
    {
      id: 'preset-rollup-incl',
      label: 'Sample MR Rollup Charts (₹340, 18% GST Incl.)',
      vendorId: 'aadhunik',
      docType: 'INVOICE',
      docNo: '883',
      date: '2026-12-25',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned charts as per the rates given below :-',
      columns: { medium: false, discount: false, gst: true },
      autoRoundOff: true,
      itemIds: ['rc-chart-01', 'rc-chart-06', 'rc-chart-25', 'rc-chart-30', 'rc-chart-38', 'rc-chart-42']
    },
    {
      id: 'preset-rollup',
      label: 'Roll Up Charts — HQ 17 Inf Bde (p.4, ₹360)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '879',
      date: '2026-10-30',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nHQ 17 Inf Bde,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned items as per the rates given below :-',
      columns: { medium: false, discount: false, gst: false },
      autoRoundOff: true,
      itemIds: ['roll-mil-sym', 'roll-field-sketch', 'roll-night-march', 'roll-night-nav', 'roll-enlarge']
    },
    {
      id: 'preset-gps-gr',
      label: 'GPS & GR Charts — Jat Regt Centre (p.13–15)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '880',
      date: '2026-12-23',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nJat Regimental Centre,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned Charts as per the rates given below :-',
      columns: { medium: false, discount: false, gst: true },
      autoRoundOff: true,
      itemIds: ['chart-gps', 'chart-field-sketch', 'chart-fop', 'chart-4-gr', 'chart-6-gr']
    },
    {
      id: 'preset-bfc',
      label: 'BFC Books — Jat Regt Centre (p.9, 11–12)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '876',
      date: '2026-12-23',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nJat Regimental Centre,\nC/o 56 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned books as per the rates given below :-',
      columns: { medium: false, discount: false, gst: false },
      autoRoundOff: true,
      itemIds: ['bfc-10-hi', 'bfc-10-en', 'bfc-10-ss', 'bfc-12-hi', 'bfc-12-en']
    },
    {
      id: 'preset-academic',
      label: 'Academic Books — Assam Regt Centre (p.1–3)',
      vendorId: 'aadhunik',
      docType: 'QUOTATION',
      docNo: '876',
      date: '2026-12-23',
      customerName: 'The Commandant,',
      customerAddress: 'The Edn Officer,\nAssam Regimental Centre,\nC/o 99 APO',
      greeting: 'Dear Sir, We are pleased to provide you the under mentioned items as per the rates given below :-',
      columns: { medium: false, discount: true, gst: false },
      autoRoundOff: true,
      itemIds: [
        'acad-phy-11',
        'acad-phy-12',
        'acad-bio-11',
        'acad-bio-12',
        'acad-chem-11',
        'acad-chem-12',
        'acad-math-11',
        'acad-math-12',
        'acad-nios-hi',
        'acad-nios-en'
      ]
    }
  ]
};
