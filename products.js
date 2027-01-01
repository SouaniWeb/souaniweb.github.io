const PRODUCTS=[
  {
    "id": 1,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"6\" y=\"15\" width=\"40\" height=\"29\" rx=\"4\"/><path d=\"M22 52h10M27 44v8\"/><path d=\"m23 23 11 6.5L23 36z\" fill=\"#bfdbfe\"/><rect x=\"49\" y=\"20\" width=\"8\" height=\"24\" rx=\"4\" fill=\"#dbeafe\"/><circle cx=\"53\" cy=\"38\" r=\"1.6\" fill=\"#2563eb\"/></svg>",
    "titre": "Fire TV Stick",
    "description": "Rendez votre TV intelligente facilement.",
    "badge": "Populaire",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Fire%20TV%20Stick&tag=souanishop-21"
  },
  {
    "id": 2,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"21\" y=\"5\" width=\"22\" height=\"54\" rx=\"8\" fill=\"#ede9fe\"/><path d=\"M32 11v6\"/><path d=\"M27.5 13.5a6 6 0 1 0 9 0\"/><circle cx=\"32\" cy=\"30\" r=\"7\"/><circle cx=\"32\" cy=\"30\" r=\"2\" fill=\"#c4b5fd\"/><path d=\"M27 45h.1M32 45h.1M37 45h.1M27 52h.1M32 52h.1M37 52h.1\" stroke-width=\"4\"/></svg>",
    "titre": "Télécommande universelle",
    "description": "Remplace facilement une télécommande perdue.",
    "badge": "Indispensable",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=T%C3%A9l%C3%A9commande%20universelle&tag=souanishop-21"
  },
  {
    "id": 3,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0891b2\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"7\" y=\"24\" width=\"17\" height=\"13\" rx=\"3\" fill=\"#cffafe\"/><path d=\"M12 29h7M12 33h7\"/><path d=\"M24 30.5h7a9 9 0 0 1 9 9v3\"/><rect x=\"40\" y=\"40\" width=\"17\" height=\"13\" rx=\"3\" fill=\"#cffafe\"/><path d=\"M45 45h7M45 49h7\"/><path d=\"M15 24v-6M52 40v-5\"/></svg>",
    "titre": "Câble HDMI 4K",
    "description": "Une image nette pour TV et box.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=C%C3%A2ble%20HDMI%204K&tag=souanishop-21"
  },
  {
    "id": 4,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 8v48M8 16h7M8 32h7M8 48h7\"/><path d=\"M15 24h13M15 40h13\"/><rect x=\"28\" y=\"13\" width=\"30\" height=\"38\" rx=\"3\" fill=\"#e2e8f0\"/><path d=\"m36 42 14-20\"/></svg>",
    "titre": "Support mural TV",
    "description": "Gagnez de la place dans le salon.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Support%20mural%20TV&tag=souanishop-21"
  },
  {
    "id": 5,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"31\" width=\"54\" height=\"15\" rx=\"7.5\" fill=\"#fce7f3\"/><circle cx=\"16\" cy=\"38.5\" r=\"3.5\"/><circle cx=\"32\" cy=\"38.5\" r=\"3.5\"/><circle cx=\"48\" cy=\"38.5\" r=\"3.5\"/><path d=\"M22 22a14 14 0 0 1 20 0M27 15a22 22 0 0 1 10 0\"/></svg>",
    "titre": "Barre de son",
    "description": "Un son cinéma à la maison.",
    "badge": "Bon plan",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Barre%20de%20son&tag=souanishop-21"
  },
  {
    "id": 6,
    "categorie": "tv",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 34a20 20 0 0 1 28 0M24 41a11 11 0 0 1 16 0\"/><circle cx=\"32\" cy=\"47\" r=\"2\" fill=\"#059669\"/><rect x=\"14\" y=\"52\" width=\"36\" height=\"7\" rx=\"3.5\" fill=\"#d1fae5\"/><path d=\"M20 52l-5-10M44 52l5-10\"/></svg>",
    "titre": "Répéteur Wi-Fi",
    "description": "Améliorez le signal près de la TV.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=R%C3%A9p%C3%A9teur%20Wi-Fi&tag=souanishop-21"
  },
  {
    "id": 7,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 10h30l3 43a4 4 0 0 1-4 5H18a4 4 0 0 1-4-5z\" fill=\"#ffedd5\"/><path d=\"M16 25h32\"/><rect x=\"26\" y=\"15\" width=\"12\" height=\"6\" rx=\"2\"/><path d=\"M24 34h16M32 34v8\"/><rect x=\"24\" y=\"42\" width=\"16\" height=\"6\" rx=\"3\"/></svg>",
    "titre": "Airfryer",
    "description": "Des frites croustillantes avec peu d’huile.",
    "badge": "Populaire",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Airfryer&tag=souanishop-21"
  },
  {
    "id": 8,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#65a30d\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 54h44\"/><path d=\"M14 43c8-13 20-24 34-30-3 15-13 27-27 33z\" fill=\"#ecfccb\"/><path d=\"M20 46 44 20\"/><circle cx=\"18\" cy=\"50\" r=\"4\"/><circle cx=\"29\" cy=\"50\" r=\"4\"/><circle cx=\"40\" cy=\"50\" r=\"4\"/></svg>",
    "titre": "Coupe-légumes",
    "description": "Préparez vos légumes rapidement.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Coupe-l%C3%A9gumes&tag=souanishop-21"
  },
  {
    "id": 9,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#0d9488\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"36\" width=\"38\" height=\"20\" rx=\"4\" fill=\"#ccfbf1\"/><path d=\"M10 36h44M25 36v-4h14v4\"/><rect x=\"19\" y=\"17\" width=\"26\" height=\"15\" rx=\"3\"/><path d=\"M16 17h32M27 17v-4h10v4\"/></svg>",
    "titre": "Boîtes hermétiques",
    "description": "Rangez et conservez vos aliments.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Bo%C3%AEtes%20herm%C3%A9tiques&tag=souanishop-21"
  },
  {
    "id": 10,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 8h34v22H15z\" fill=\"#fef3c7\"/><path d=\"M15 30h20M35 30l10 5M22 30v6\"/><path d=\"M18 44h20v6a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7z\"/><path d=\"M38 46h3a6 6 0 0 1 0 12h-4M25 38c0 2-2 2-2 4M32 38c0 2-2 2-2 4\"/><circle cx=\"42\" cy=\"16\" r=\"2\"/></svg>",
    "titre": "Machine à café",
    "description": "Votre café maison chaque matin.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Machine%20%C3%A0%20caf%C3%A9&tag=souanishop-21"
  },
  {
    "id": 11,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"34\" r=\"24\" fill=\"#e0e7ff\"/><path d=\"M13 27a24 24 0 0 1 38 0\"/><circle cx=\"32\" cy=\"22\" r=\"6\"/><circle cx=\"32\" cy=\"22\" r=\"2\" fill=\"#818cf8\"/><circle cx=\"32\" cy=\"42\" r=\"7\"/><path d=\"M20 52h.1M44 52h.1\" stroke-width=\"4\"/></svg>",
    "titre": "Aspirateur robot",
    "description": "Nettoyage automatique sans effort.",
    "badge": "Bon plan",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Aspirateur%20robot&tag=souanishop-21"
  },
  {
    "id": 12,
    "categorie": "cuisine",
    "iconeSvg": "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"27\" cy=\"36\" r=\"20\" fill=\"#fee2e2\"/><circle cx=\"27\" cy=\"36\" r=\"13\"/><path d=\"M42 24 58 10\"/><circle cx=\"27\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><path d=\"M20 10c0 3-3 3-3 6M31 8c0 3-3 3-3 6\"/></svg>",
    "titre": "Poêle antiadhésive",
    "description": "Cuisinez facilement au quotidien.",
    "badge": "",
    "prixIndicatif": "",
    "imageUrl": "",
    "lienAmazon": "https://www.amazon.fr/s?k=Po%C3%AAle%20antiadh%C3%A9sive&tag=souanishop-21"
  }
];
