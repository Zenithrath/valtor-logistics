export interface FreightService {
  code: string;
  title: string;
  subtitle: string;
  image: string;
  photoMetric: string;
  photoMetricLabel: string;
  specs: string[];
  ctaLabel: string;
  modeKey: "sea" | "road" | "air" | "warehouse";
}

export const FREIGHT_SERVICES: FreightService[] = [
  {
    code: "SERVICE 01",
    title: "Ocean Freight",
    subtitle:
      "Weekly FCL and consolidated LCL sailings across major Indonesian and international deep-water ports with fixed vessel space.",
    image: "/images/sea-freight.jpg",
    photoMetric: "20ft / 40ft HC",
    photoMetricLabel: "Fixed weekly sailing allocation",
    specs: [
      "Direct FCL & LCL consolidation",
      "Reefer & out-of-gauge heavy lift",
      "Guaranteed berth priority",
    ],
    ctaLabel: "Estimate Ocean Rate",
    modeKey: "sea",
  },
  {
    code: "SERVICE 02",
    title: "Intermodal Road Freight",
    subtitle:
      "GPS-monitored port drayage, bonded container haulage, and dedicated FTL distribution engineered for tight factory schedules.",
    image: "/images/hero-valtor.jpg",
    photoMetric: "99.4%",
    photoMetricLabel: "On-time port gate delivery",
    specs: [
      "Dedicated 20ft & 40ft chassis fleet",
      "Live satellite & geofence alerts",
      "Cross-island Ro-Ro integration",
    ],
    ctaLabel: "Book Road Corridor",
    modeKey: "road",
  },
  {
    code: "SERVICE 03",
    title: "Air Cargo Express",
    subtitle:
      "Priority main-deck and belly-hold air freight for time-critical industrial parts, medical devices, and high-value shipments.",
    image: "/images/air-freight.jpg",
    photoMetric: "24–48h",
    photoMetricLabel: "Door-to-airport transit window",
    specs: [
      "Next-flight-out priority uplift",
      "Airport-to-door tarmac clearance",
      "Temperature-controlled ULD handling",
    ],
    ctaLabel: "Request Air Uplift",
    modeKey: "air",
  },
  {
    code: "SERVICE 04",
    title: "Bonded Warehousing & Customs",
    subtitle:
      "High-bay port-adjacent bonded storage paired with in-house PPJK customs brokerage for zero-friction import and export clearance.",
    image: "/images/warehouse.jpg",
    photoMetric: "48,000 m²",
    photoMetricLabel: "Port-side bonded facility",
    specs: [
      "Real-time WMS inventory visibility",
      "In-house PIB / PEB customs desk",
      "Cross-docking & palletization",
    ],
    ctaLabel: "Explore Storage",
    modeKey: "warehouse",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Corridor & Rate Confirmation",
    desc: "Receive binding all-in freight rates, vessel cut-off schedules, and customs requirements within two business hours.",
  },
  {
    step: "02",
    title: "Container Stuffing & Dispatch",
    desc: "Our bonded chassis fleet collects cargo directly from your facility with digital seal verification and weight checks.",
  },
  {
    step: "03",
    title: "Live Vessel & Milestone Telemetry",
    desc: "Monitor every gate-in, vessel departure, transshipment, and port arrival from a single container reference number.",
  },
  {
    step: "04",
    title: "Customs Clearance & Final Handover",
    desc: "Pre-cleared documentation ensures rapid release at destination ports and punctual unloading at your consignee dock.",
  },
];

export const CAPABILITY_BLOCKS = [
  {
    tag: "VESSEL ALLOCATION",
    title: "Protected Space on Peak Lanes",
    desc: "Direct tier-one carrier contracts guarantee container equipment and berth slots even during peak export seasons.",
    image: "/images/sea-freight.jpg",
  },
  {
    tag: "LIVE VISIBILITY",
    title: "AIS Vessel & Yard Telemetry",
    desc: "Unified tracking across ocean vessels, terminal gates, and highway haulage with automated ETA variance alerts.",
    image: "/images/aerial-yard.jpg",
  },
  {
    tag: "COMPLIANCE FIRST",
    title: "Licensed Customs Brokerage",
    desc: "Dedicated HS-code verification, COO issuance, and pre-arrival customs filing to eliminate port demurrage.",
    image: "/images/port-sunset.jpg",
  },
  {
    tag: "INDUSTRIAL GRADE",
    title: "Heavy-Lift & Bonded Handling",
    desc: "Certified lashing, flat-rack loading, and climate-monitored warehousing for energy, mining, and manufacturing cargo.",
    image: "/images/warehouse.jpg",
  },
];

export interface TrackingShipment {
  code: string;
  containerNo: string;
  vessel: string;
  mode: string;
  origin: string;
  destination: string;
  eta: string;
  status: string;
  progress: number;
  milestones: {
    date: string;
    location: string;
    event: string;
    completed: boolean;
  }[];
}

export const SAMPLE_TRACKING: Record<string, TrackingShipment> = {
  "VLR-8841-JKT": {
    code: "VLR-8841-JKT",
    containerNo: "VLTU 492810-4 · 40ft HC",
    vessel: "MV VALTOR HORIZON · V.204E",
    mode: "Ocean FCL",
    origin: "Tanjung Priok, Jakarta (IDJKT)",
    destination: "PSA Terminal, Singapore (SGSIN)",
    eta: "19 Dec 2026 · 06:00 SGT",
    status: "In Transit · Singapore Strait",
    progress: 74,
    milestones: [
      {
        date: "14 Dec · 09:15",
        location: "Cikarang Industrial Park",
        event: "Container stuffed, VGM verified & sealed",
        completed: true,
      },
      {
        date: "15 Dec · 16:40",
        location: "Tanjung Priok Terminal 3",
        event: "Export PEB cleared & gated in",
        completed: true,
      },
      {
        date: "16 Dec · 22:10",
        location: "Jakarta Outer Anchorage",
        event: "Loaded aboard MV VALTOR HORIZON",
        completed: true,
      },
      {
        date: "19 Dec · 06:00",
        location: "PSA Pasir Panjang, Singapore",
        event: "Scheduled berth & automated release",
        completed: false,
      },
    ],
  },
  "VLR-4410-BPN": {
    code: "VLR-4410-BPN",
    containerNo: "VLTU 219044-8 · 20ft FCL",
    vessel: "MV NUSANTARA MERIDIAN · V.088",
    mode: "Domestic Sea & Drayage",
    origin: "Tanjung Perak, Surabaya (IDSUB)",
    destination: "Kariangau Terminal, Balikpapan (IDBPN)",
    eta: "18 Dec 2026 · 14:30 WITA",
    status: "Arrived · Customs & Gate Release",
    progress: 92,
    milestones: [
      {
        date: "13 Dec · 11:00",
        location: "Surabaya Bonded Depot",
        event: "Industrial machinery crated & lashed",
        completed: true,
      },
      {
        date: "14 Dec · 19:25",
        location: "Tanjung Perak Port",
        event: "Vessel departed on schedule",
        completed: true,
      },
      {
        date: "17 Dec · 07:45",
        location: "Kariangau Terminal, Balikpapan",
        event: "Discharged from vessel & cleared gate",
        completed: true,
      },
      {
        date: "18 Dec · 14:30",
        location: "Kariangau Industrial Zone",
        event: "Final chassis delivery to consignee",
        completed: false,
      },
    ],
  },
  "VLR-9023-RTM": {
    code: "VLR-9023-RTM",
    containerNo: "AWB 712-90448211 · 480 kg",
    vessel: "VL-904 FREIGHTER · MAIN DECK",
    mode: "Air Cargo Express",
    origin: "Soekarno-Hatta Cargo (CGK)",
    destination: "Schiphol Freight Hub, Rotterdam (AMS)",
    eta: "17 Dec 2026 · 18:15 CET",
    status: "Cleared · Out for Final Mile",
    progress: 100,
    milestones: [
      {
        date: "15 Dec · 14:20",
        location: "CGK Bonded Air Terminal",
        event: "Security screened & built on ULD pallet",
        completed: true,
      },
      {
        date: "16 Dec · 01:05",
        location: "Jakarta (CGK) → Amsterdam (AMS)",
        event: "Main-deck freighter departed",
        completed: true,
      },
      {
        date: "16 Dec · 19:40",
        location: "Schiphol Cargo Apron",
        event: "EU import customs cleared (0 hold)",
        completed: true,
      },
      {
        date: "17 Dec · 10:15",
        location: "Rotterdam Logistics Park",
        event: "Delivered & POD signed electronically",
        completed: true,
      },
    ],
  },
};

export interface CorridorRate {
  id: string;
  origin: string;
  destination: string;
  transitDays: string;
  fcl20Usd: number;
  fcl40Usd: number;
  lclPerCbmUsd: number;
  airPerKgUsd: number;
}

export const CORRIDOR_RATES: CorridorRate[] = [
  {
    id: "jkt-sgp",
    origin: "Jakarta (IDJKT)",
    destination: "Singapore (SGSIN)",
    transitDays: "2–3 days sea / 1 day air",
    fcl20Usd: 620,
    fcl40Usd: 1050,
    lclPerCbmUsd: 58,
    airPerKgUsd: 2.4,
  },
  {
    id: "sub-bpn",
    origin: "Surabaya (IDSUB)",
    destination: "Balikpapan (IDBPN)",
    transitDays: "3–4 days sea / 1 day air",
    fcl20Usd: 780,
    fcl40Usd: 1390,
    lclPerCbmUsd: 68,
    airPerKgUsd: 2.1,
  },
  {
    id: "jkt-sha",
    origin: "Jakarta (IDJKT)",
    destination: "Shanghai (CNSHA)",
    transitDays: "9–11 days sea / 2 days air",
    fcl20Usd: 1180,
    fcl40Usd: 1940,
    lclPerCbmUsd: 92,
    airPerKgUsd: 3.9,
  },
  {
    id: "jkt-rtm",
    origin: "Jakarta (IDJKT)",
    destination: "Rotterdam (NLRTM)",
    transitDays: "26–29 days sea / 2–3 days air",
    fcl20Usd: 2450,
    fcl40Usd: 4180,
    lclPerCbmUsd: 165,
    airPerKgUsd: 5.8,
  },
];
