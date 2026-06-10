export interface ServiceItem {
  id: string;
  title: string;
  emoji: string;
  image: string;
  description: string;
  keyPoints: string[];
}

export interface WhyUsItem {
  id: number;
  title: string;
  description: string;
  accent: "red" | "green";
}

export interface StatItem {
  id: number;
  target: number;
  suffix: string;
  label: string;
}

export interface IndustryItem {
  id: number;
  name: string;
  image: string;
  details: string;
}

export interface ProductSubCategory {
  name: string;
  details?: string;
  brands?: string[];
  specs?: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  icon: string;
  items: ProductSubCategory[];
  standards?: string;
  brands?: string[];
}

export interface TestimonialItem {
  id: number;
  quote: string;
  rating: number;
  author: string;
  designation: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "solar",
    title: "Solar Solutions",
    emoji: "☀️",
    image: "/solar-power-plant.jpg",
    description: "Comprehensive rooftop and grid-tied solar systems engineering, AC/DC construction support, high-precision open circuit voltage diagnostics, and proactive O&M.",
    keyPoints: [
      "Construction support for AC and DC work",
      "Voltage Open Circuit Test (VOC) for solar plant",
      "Rooftop solar solutions for commercial and industrial buildings",
      "Grid-tied, off-grid, and hybrid solar systems",
      "Solar PV module supply and structural installation",
      "Inverter, transformer, and switchgear supply",
      "Annual Maintenance Contracts (AMC)",
      "Solar performance audits and energy optimization"
    ]
  },
  {
    id: "thermal",
    title: "Thermal Services",
    emoji: "🏭",
    image: "/Thermal-Power-Plant.jpg",
    description: "Comprehensive operations and maintenance (O&M) programs, predictive diagnostics, plant energy efficiency auditing, and genuine OEM spares procurement.",
    keyPoints: [
      "Preventive and predictive maintenance programs",
      "Plant efficiency improvement and energy audits",
      "Genuine OEM spares supply and procurement",
      "Control & instrumentation O&M",
      "Electrical systems O&M"
    ]
  },
  {
    id: "automation",
    title: "Automation",
    emoji: "⚙️",
    image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&q=80",
    description: "High-performance plant automation and systems control, featuring interactive PLC/SCADA integration, Distributed Control Systems (DCS), power management, and remote IoT analytics dashboards.",
    keyPoints: [
      "PLC programming & commissioning",
      "SCADA/HMI development and integration",
      "DCS (Distributed Control System) implementation",
      "Process instrumentation and control loops",
      "Remote monitoring and IoT connectivity",
      "Power management systems (PMS)",
      "Energy monitoring and analytics dashboards",
      "Automation system upgrades & retrofits",
      "Training and knowledge transfer to client teams"
    ]
  },
  {
    id: "stp",
    title: "Sewage Treatment Plant",
    emoji: "♻️",
    image: "/sewage-treatment-plant-500x500.jpg",
    description: "Complete engineering, mechanical piping installation, and electrical systems integration for Sewage Treatment Plants (STP), backed by robust O&M programs and strict compliance with environmental standards.",
    keyPoints: [
      "STP Electrical and control & instrumentation erection and commissioning",
      "Operating & maintenance (O&M) and performance auditing",
      "Erection, piping, and mechanical installation",
      "Sludge dewatering & handling systems",
      "Strict compliance with environmental pollution boards"
    ]
  },
  {
    id: "manpower",
    title: "Engineering Manpower Services",
    emoji: "👷",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
    description: "Providing highly skilled engineers, technicians, and specialized operators on contract basis for power plant operations, solar facilities, and project execution.",
    keyPoints: [
      "PLC/SCADA engineers and programmers",
      "Solar plant technician deployment",
      "Site managers and project coordinators",
      "O&M technicians (electrical, mechanical, instrumentation)",
      "Quality control and safety officers",
      "Complete crew mobilisation for new projects",
      "Short-term and long-term deployment",
      "Training and knowledge transfer to client teams"
    ]
  }
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 1,
    title: "Full Lifecycle Support",
    description: "From initial design to commissioning and beyond — complete project ownership.",
    accent: "red"
  },
  {
    id: 2,
    title: "Expert Manpower Pool",
    description: "200+ trained engineers and technicians across all technical disciplines.",
    accent: "green"
  },
  {
    id: 3,
    title: "Genuine OEM Supply",
    description: "Direct partnerships with top manufacturers — authentic spares with full warranty.",
    accent: "red"
  },
  {
    id: 4,
    title: "24/7 Emergency Response",
    description: "Round-the-clock breakdown support ensuring zero unplanned downtime.",
    accent: "green"
  }
];

export const STATS_ITEMS: StatItem[] = [
  {
    id: 2,
    target: 200,
    suffix: "+",
    label: "Expert Engineers & Technicians"
  },
  {
    id: 3,
    target: 50,
    suffix: "+",
    label: "Industry Partners & OEMs"
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 1,
    name: "Solar & Renewable Energy",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&q=80",
    details: "Utility, rooftop, hybrid solar; Battery Energy Storage Systems (BESS); Wind power solutions and grid connection."
  },
  {
    id: 2,
    name: "Thermal Power",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80",
    details: "Coal, gas, and biomass-based plants; Steam turbines, boilers, efficiency audits, control system modernizations."
  },
  {
    id: 3,
    name: "Steel & Metals",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80",
    details: "Captive Power Plant (CPP) management, process automation, predictive instrumentation, material handling systems."
  },
  {
    id: 4,
    name: "Chemical & Petrochemical",
    image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&q=80",
    details: "Advanced process automation, SIL safety systems, remote instrumentation logging, and chemical dosing controls."
  },
  {
    id: 5,
    name: "Cement & Mining",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&q=80",
    details: "Robust material handling conveyor automation, power factor optimization substations, heavy machinery drives."
  },
  {
    id: 6,
    name: "Municipal & Infrastructure",
    image: "https://images.unsplash.com/photo-1625758759773-76c57c783cd4?w=400&q=80",
    details: "Demineralization and Water/Effluent treatment facilities, automated smart metering, local grid/utility substations."
  }
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "solar-inverters",
    title: "Solar Inverters",
    icon: "☀️",
    items: [
      {
        name: "String Inverter",
        brands: ["SMA", "Fronius", "ABB", "Solis", "Growatt", "Delta"],
        specs: "3 kW – 250 kW"
      },
      {
        name: "Central Inverter",
        brands: ["SMA", "ABB", "Siemens", "TBEA", "Delta"],
        specs: "0.5 MW – 3.5 MW"
      }
    ],
    standards: "Specs: 3 kW – 3.5 MW, 200V–1500V DC, 415V/11kV AC output"
  },
  {
    id: "power-transformers",
    title: "Power Transformers",
    icon: "⚡",
    items: [
      {
        name: "Power Transformers (HV)",
        specs: "Voltage ratios: 11kV/33kV/66kV/132kV up to 50MVA"
      },
      {
        name: "Distribution Transformers",
        specs: "LT utility ratings up to 2.5MVA"
      },
      {
        name: "Dry Type Transformers",
        specs: "Cast resin and vacuum pressure impregnated for indoor, fire-safe industrial use"
      },
      {
        name: "Solar Step-Up Transformers",
        specs: "Multi-winding designs custom tailored for multi-inverter interfaces"
      }
    ]
  },
  {
    id: "cables-connectors",
    title: "Cables & Connectors",
    icon: "🔌",
    items: [
      {
        name: "Solar DC Cables",
        specs: "UV-resistant, electron-beam cross-linked, double-insulated (4mm²–10mm²)"
      },
      {
        name: "HT/LT XLPE Armoured Power Cables",
        specs: "Cross-linked polyethylene insulated, heavy galvanized armouring for extreme environments"
      },
      {
        name: "Control & Instrumentation Cables",
        specs: "Multi-core shielded, twisted pairs, noise-immune custom designs"
      }
    ],
    brands: ["Polycab", "KEI", "Havells", "Finolex"],
    standards: "Standards: IS 1554 / IS 7098 / IEC 60502"
  },
  {
    id: "sensors-instruments",
    title: "Sensors & Instruments",
    icon: "🧭",
    items: [
      {
        name: "Temperature Sensors",
        specs: "High-accuracy Resistance Temperature Detectors (RTD PT100), thermocouples, head-mounted transmitters"
      },
      {
        name: "Pressure & Flow Instruments",
        specs: "Differential pressure transmitters, vortex shedding, electromagnetic & ultrasonic inline flowmeters"
      },
      {
        name: "Level Instruments",
        specs: "Float-type displacement, RF capacitance probes, guided wave radar transmitters"
      },
      {
        name: "Electrical Instruments",
        specs: "Dual-source smart energy meters, multi-function power analyzers with MODBUS connectivity"
      }
    ]
  },
  {
    id: "pumps-motors",
    title: "Fan and Motors",
    icon: "🌀",
    items: [
      {
        name: "Industrial Fans & Blowers",
        specs: "Centrifugal fans, axial flow fans, forced/induced draft (FD/ID) fans for boilers and ventilation"
      },
      {
        name: "Heavy-Duty Motors",
        specs: "Premium efficiency cast-iron three-phase motors conforming to IE2 / IE3 / IE4 scales"
      },
      {
        name: "VFD Fan Control Packages",
        specs: "Variable Frequency Drives (VFD) panels custom integrated for automated fan speed and air flow calibration"
      }
    ]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote: "Aplicon delivers high-quality inverter repair services with reliable performance and expert technical support.",
    rating: 5,
    author: "Sr. Project Manager",
    designation: "Azure Power"
  },
  {
    id: 2,
    quote: "Their manpower team is highly skilled and professional. We rely on Aplicon for all our thermal plant maintenance and breakdown support.",
    rating: 5,
    author: "Plant Head",
    designation: "NTPC"
  },
  {
    id: 3,
    quote: "Genuine spare parts, quick delivery, and excellent after-sales support. Aplicon is our most trusted engineering partner.",
    rating: 5,
    author: "Operations Director",
    designation: "Tata Power"
  }
];

export const TICKER_BRANDS = [
  "NTPC",
  "AZURE POWER",
  "TATA POWER",
  "ADANI GREEN",
  "TORRENT POWER",
  "RENEW POWER",
  "GREENKO",
  "STERLITE POWER",
  "CESC",
  "INOX WIND"
];
