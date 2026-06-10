import React, { useState } from "react";
import { X, CheckCircle, Zap, Cpu, Wrench, Wind, Settings2, Cable, ShieldAlert, Thermometer, BatteryCharging, Radio } from "lucide-react";

interface ServiceImage {
  url: string;
  caption: string;
  label: string;
}

interface SpareCategory {
  id: string;
  title: string;
  emoji: string;
  icon: React.ReactNode;
  shortDesc: string;
  products: string[];
  specifications: string[];
  brands: string[];
  applications: string[];
  images: ServiceImage[];
}

const SPARES_CATEGORIES: SpareCategory[] = [
  {
    id: "solar-spares",
    title: "Solar Inverter Spare Parts",
    emoji: "☀️",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    shortDesc: "High-power semiconductor switches, heavy-duty capacitors, and cooling solutions for central and string solar inverters.",
    products: [
      "Dynamic IGBT Power Modules (Single, Dual, and Phase-leg configurations)",
      "Long-Life DC-Link/AC-Filter Electrolytic & Film Capacitors",
      "High-Frequency Gate Driver Boards with integrated isolation",
      "High-Velocity AC & DC Cooling Fans with feedback sensors",
      "Solar Inverter Control Cards & Communication interface modules"
    ],
    specifications: [
      "Voltage classes from 600V to 1700V and current ratings up to 1400A",
      "Capacitor specifications matching low ESL (leakage inductance) and extreme ripple tolerance",
      "IP-rated dust filtration screens and high-velocity ball-bearing fan configurations"
    ],
    brands: [
      "Infineon", "Semikron", "Mitsubishi Electric", "Fuji Electric", "Ebm-papst", "EPCOS / TDK", "Vishay"
    ],
    applications: [
      "Central Inverters (1MW - 5MW Grid-Tie Utility Plants)",
      "High-Capacity String Inverters for B2B Commercial & Industrial rooftops",
      "Severe environment utility sites with high solar thermal loading"
    ],
    images: [
      {
        url: "/solar-inverter-spare-1.png",
        caption: "Premium industrial solar inverter motherboard layout, integrated with diagnostic microcontrollers, communication interfaces, and precise signal routing grids.",
        label: "Internal Logic Modules"
      },
      {
        url: "/solar-inverter-spare-2.png",
        caption: "High-capacity semiconductor switch stacks, coupled with heavy-duty low ESL capacitors and high-conductivity copper busbars.",
        label: "Power Electronics Stack"
      }
    ]
  },
  {
    id: "electronic-cards",
    title: "Electronic Cards & Control Modules",
    emoji: "📟",
    icon: <Cpu className="w-5 h-5 text-emerald-500" />,
    shortDesc: "Certified logic processors, I/O processing blocks, and multi-protocol networking driver modules.",
    products: [
      "PLC Main CPU Modules & High-Density Input/Output (I/O) Expansion Units",
      "VFD Control Boards, Encoder Interface Cards, and communication bridges",
      "HMI Operator Screen Interface Panels & Motherboard circuit cards",
      "Safety Marshalling Boards and redundant field bus controllers"
    ],
    specifications: [
      "Supports PROFIBUS-DP, PROFINET, Modbus TCP, DeviceNet, and CANopen protocols",
      "Electrostatic discharge (ESD) protected multi-layered logic structures",
      "Extended ambient storage temperature limits (-40°C to +85°C)"
    ],
    brands: [
      "Siemens (S7 system blocks)", "Allen-Bradley / Rockwell", "ABB", "Schneider Electric", "Yaskawa", "Delta"
    ],
    applications: [
      "Distributed automated logic control systems (DCS/PLC pipelines)",
      "B2B heavy manufacturing machines and multi-motor speed sync arrays",
      "Severe process isolation blocks in power generation industries"
    ],
    images: [
      {
        url: "/electronic-cards-spare-1.png",
        caption: "High-precision digital programmable logic controllers (PLCs) and modular microprocesser CPU modules on a testing rack terminal structure.",
        label: "Logic & PLC Processors"
      },
      {
        url: "/electronic-cards-spare-2.png",
        caption: "Multi-layered printed circuit boards (PCBs) and integrated driver controller boards showing premium micro-solder alignments and surface mount design.",
        label: "Control & Driver PCBs"
      }
    ]
  },
  {
    id: "thermal-spares",
    title: "Thermal Power Plant Spares",
    emoji: "🏭",
    icon: <Wrench className="w-5 h-5 text-blue-500" />,
    shortDesc: "Precision machining items, boiler components, hydraulic systems, and generator auxiliaries.",
    products: [
      "Turbine Journal & Thrust Bearings (Cast white-metal Babbitt specification)",
      "Governing Valves spindles, seat rings, sleeve bushes, and packing boxes",
      "High-pressure hydraulic actuator cylinders and piston seals",
      "Boiler Tube weld-in shields, support hangers, and ash nozzles",
      "Pulverizer drive shafts, grinding rolls, and coal mill throat assemblies"
    ],
    specifications: [
      "High-temperature super-alloys (P22, P91, P92, Inconel grades)",
      "Supercritical steam pressure compatibility up to 300 bar & 600°C temperatures",
      "Ultrasonic dynamic crack tested structural shafts to precision micrometer limits"
    ],
    brands: [
      "BHEL certified spares", "Siemens Power", "GE Industrial Power", "Alstom", "SKF Bearings", "Parker Hannifin"
    ],
    applications: [
      "Captive co-generation plants (15MW to 100MW heavy industry blocks)",
      "Supercritical and Subcritical utility thermodynamic boiler assemblies",
      "Turbine hydraulics and governor oil control stations"
    ],
    images: [
      {
        url: "/thermal-spares-1.png",
        caption: "Premium heavy-duty industrial turbine control spare assemblies, burner nozzles, and structural support fittings ready for high-temperature service blocks.",
        label: "Boiler & Turbine Spares"
      },
      {
        url: "/thermal-spares-2.jpg",
        caption: "High-precision multi-turn motorized electric gate valve assemblies, engineered for severe high-pressure supercritical steam process flow routing.",
        label: "Electric Gate Valves"
      }
    ]
  },
  {
    id: "fan-components",
    title: "Industrial Fans & Fan Components",
    emoji: "🌀",
    icon: <Wind className="w-5 h-5 text-sky-500" />,
    shortDesc: "Heavy industrial fan replacements including precision balanced impellers, drive accessories, and shafts.",
    products: [
      "Custom Fabricated Dynamically Balanced Impellers (backward curve/radial profiles)",
      "High-Grade Steel Shafts, Shaft Sleeves, and lock nut assemblies",
      "Heavy-Duty Plumber Block Bearing Housings and Labyrinth packing seals",
      "Inlet Guide Vanes (IGV) control rings, linkage rods, and actuators",
      "Manganese and chromium carbide composite wear-resistant liners"
    ],
    specifications: [
      "Maximum speed limits matching up to 1500 RPM on core heavy centrifugal structures",
      "Hardened anti-erosion plating up to 600 HBW (Brinell hardness scale)",
      "Compliant with AMCA standards for pneumatic volumetric flow rates and sound limits"
    ],
    brands: [
      "Fläkt Woods", "Howden Group", "Reitz", "TLT-Turbo", "Svenska Fläkt", "FAG / SKF Bearings"
    ],
    applications: [
      "Induced Draft (ID) and Forced Draft (FD) fans in power boiler setups",
      "Primary Air (PA) pulverizer coal fuel transport fan assemblies",
      "Extreme dust and hot ash gas scrubbing filtration ventilation plants"
    ],
    images: [
      {
        url: "/industrial-fans-spare-1.png",
        caption: "High-efficiency forward/backward-curve centrifugal impellers, dynamically balanced to ISO G2.5 precision limits to safeguard vibration-free continuous boiler airflow.",
        label: "Aerodynamic Impellers"
      },
      {
        url: "/industrial-fans-spare-2.png",
        caption: "Heavy-duty industrial ventilation blower rotors, precision machined with high-grade carbon steel shafts and robust mounting hubs for durability in extreme operating states.",
        label: "Industrial Fan Rotors"
      }
    ]
  },
  {
    id: "cables-connectors",
    title: "Cables & Connectors",
    emoji: "🔌",
    icon: <Cable className="w-5 h-5 text-indigo-500" />,
    shortDesc: "Flame-retardant industrial cables, MC4 terminal assemblies, and high-frequency shielding wires.",
    products: [
      "Solar Photovoltaic (PV) DC Cables (XLPE insulated, halogen-free)",
      "VFD Shielded Power & Control Cables with triple-layer copper braid protection",
      "High-Amperage Industrial Copper Busbars & Flexible Copper Connectors",
      "Heavy-Duty Multi-pin Circular & Rectangular Multi-protocol connectors",
      "MC4 and MC4-Evo2 Solar inline connectors and heavy-duty terminal blocks"
    ],
    specifications: [
      "DC voltage tolerance up to 1500V, AC voltage ratings up to 33kV classes",
      "UV resistant, chemical retardant, and extreme flame testing certifications",
      "Compliance with IEC 60228, TUV 2PfG 1169, and EN 50618 structural standards"
    ],
    brands: [
      "Polycab", "Lapp Cable", "Kabel通用", "Stäubli (Multi-Contact)", "Phoenix Contact", "Kepco"
    ],
    applications: [
      "Inter-string solar power arrays linking combinations to central DC boxes",
      "VFD motor connections to prevent parasitic high-frequency shaft currents",
      "Main electrical distribution switchboards and container substation conduits"
    ],
    images: [
      {
        url: "/cables-connectors-1.png",
        caption: "Robust heavy-duty industrial cables layout, showing insulated multi-conductor wires with premium flame-retardant properties and braided copper shield wrapping.",
        label: "Industrial DC & VFD Cables"
      },
      {
        url: "/cables-connectors-2.png",
        caption: "High-grade MC4 connectors, solar PV couplings, and secure terminal connection elements engineered for weather-resistant outdoor grid arrays.",
        label: "High-Amperage Connectors"
      }
    ]
  },
  {
    id: "sensors-instruments",
    title: "Sensors & Instruments",
    emoji: "🌡️",
    icon: <Thermometer className="w-5 h-5 text-red-500" />,
    shortDesc: "High-precision process measurements of temperature, flow, vibration, and thermal parameters.",
    products: [
      "RTD PT100/PT1000 Temperature Sensors & Mineral-insulated Thermocouples",
      "Vibration Transducers & Accelerometers for rotating equipment monitoring",
      "Digital Pressure Transmitters, Flow Meters, and Level Controllers",
      "Solar Pyranometers, Ambient Radiation sensors, and weather parameters"
    ],
    specifications: [
      "Calibrated temperature range: -200°C to +1600°C with high-precision RTD classes",
      "Loop output protocol supporting standard 4-20mA, HART protocol, and RS485 communication",
      "Explosion-proof ATEX/IECEx certifications for hazardous zone zones 1 and 2"
    ],
    brands: [
      "Wika", "Emerson Rosemount", "Endress+Hauser", "Kipp & Zonen", "Fluke International", "Bentley Nevada"
    ],
    applications: [
      "Engine oil, bearing housing, and steam temperature tracking blocks",
      "Continuous Vibration security systems for high-value ID/FD fan aggregates",
      "Real-time meteorological weather solar farm grid performance ratio auditing"
    ],
    images: [
      {
        url: "/sensors-instruments-1.png",
        caption: "High-precision industrial sensing instruments, field transmitters, smart temperature sensors, and process control indicators ready for deployment.",
        label: "Field Measuring Instruments"
      },
      {
        url: "/sensors-instruments-2.png",
        caption: "Digital measurement modules, telemetry calibration displays, and diagnostic testing systems for precise micro-scale flow, pressure, and temperature monitoring.",
        label: "Precision Telemetry Sensors"
      }
    ]
  },
  {
    id: "electrical-components",
    title: "Electrical & Electronic Components",
    emoji: "⚙️",
    icon: <Settings2 className="w-5 h-5 text-slate-500" />,
    shortDesc: "Circuit breakers, ultra-fast semiconductor protection fuses, heavy-duty contactors, and relays.",
    products: [
      "Air Circuit Breakers (ACB) & Molded Case Circuit Breakers (MCCB)",
      "Ultra-Fast Semiconductor Protection Fuses (for IGBT/SCR protection series)",
      "Heavy-Duty Vacuum Contactors & Multi-Pole Auxiliary Relays",
      "Surge Protection Devices (SPD) Type 1, Type 2, and Type 1+2 DC systems"
    ],
    specifications: [
      "Interrupting limits up to 100kA breaking currents and operating class gPV/aR",
      "Rated operational voltage up to 1500V DC and 1000V AC classes",
      "IEC 60947 series and UL 94-V0 compliance standards for absolute safety"
    ],
    brands: [
      "Siemens", "Schneider Electric", "ABB", "Bussmann by Eaton", "Larsen & Toubro", "Jean Müller"
    ],
    applications: [
      "Main Inverter DC combiner side protection cabinets and AC link panels",
      "Emergency high-load manufacturing utility trip sequence panels",
      "Generator excitation systems and high-amperage sub-station transformers"
    ],
    images: [
      {
        url: "/electrical-electronic-1.png",
        caption: "Genuine high-performance molded case circuit breakers (MCCBs), fast-acting heavy protection fuses, and switchgear assemblies designed for high-amperage grid safety.",
        label: "Safety & Switchgear"
      },
      {
        url: "/electrical-electronic-2.png",
        caption: "Industrial surge protection devices (SPDs), control contactors, and high-reliability terminal blocks within custom-configured sub-distribution housing units.",
        label: "Modular Distribution Units"
      }
    ]
  },
  {
    id: "power-supplies",
    title: "Power Supply Modules",
    emoji: "🔋",
    icon: <BatteryCharging className="w-5 h-5 text-sky-600" />,
    shortDesc: "Rugged SMPS, redundant power blocks, DC-DC converter grids, and isolated battery charger supplies.",
    products: [
      "Industrial DIN-Rail Mounted SMPS (Switched Mode Power Supplies)",
      "Redundant Power Interconnection Units & Diode isolation modules",
      "Dual isolated DC-to-DC converters with high input-voltage capabilities",
      "Linear power packs, battery charging rectifiers, and auxiliary UPS bricks"
    ],
    specifications: [
      "Universal wide Input Voltages (85-264V AC / 120-370V DC) matching up to 94% efficiencies",
      "Adjustable output classes: 12VDC / 24VDC / 48VDC with overload current limits",
      "Mean Time Between Failures (MTBF) rating exceeding 500,000 continuous hours"
    ],
    brands: [
      "Mean Well", "Phoenix Contact", "Schneider", "Siemens SITOP", "Lambda", "Weidmüller"
    ],
    applications: [
      "Auxiliary power loops inside main PLC cabinets and marshalling frameworks",
      "Providing stable 24V supply to process transmitter sensor stations",
      "Providing emergency lighting control networks and telemetry backup"
    ],
    images: [
      {
        url: "/power-supply-modules-1.png",
        caption: "High-efficiency PCB-mount DC-DC converter modules, designed with advanced isolation technologies and optimal high-power thermal dissipation layouts.",
        label: "PCB-Mount DC-DC"
      },
      {
        url: "/power-supply-modules-2.jpg",
        caption: "High-grade industrial Switched Mode Power Supply (SMPS) modules, engineered with robust DIN-rail housings for stable control loop voltage regulation.",
        label: "Industrial SMPS"
      }
    ]
  },
  {
    id: "automation-spares",
    title: "Automation & Control System Spares",
    emoji: "🕹️",
    icon: <Radio className="w-5 h-5 text-cyan-600" />,
    shortDesc: "Marshalling components, ethernet switch routers, and logic loop couplers.",
    products: [
      "Managed & Unmanaged Industrial Ethernet Switches (DIN Rail fiber-optic support)",
      "Serial-to-Ethernet Modbus Terminal Servers & Interface Gateways",
      "Distributed Remote I/O Bus Coupler Stations & Analog Output Blocks",
      "Analog Signal Isolators, Frequency-to-Current converters, and Barrier nodes"
    ],
    specifications: [
      "Standard RJ45, SC, and ST fiber connection ports supporting speeds up to 1 Gbps",
      "Excellent Electromagnetic Compatibility (EMC Level 4) isolation levels",
      "Redundant dual-voltage DC inputs with Integrated Ring-topology failover systems"
    ],
    brands: [
      "Moxa", "Phoenix Contact", "Siemens Scalance", "Hirschmann", "Advantech", "Turck"
    ],
    applications: [
      "Centralized Control Room connection loops matching distributed local machine beds",
      "SCADA networks routing telemetry data across vast solar field sites over fiber lines",
      "Field instrumentation signal cleanups in severe high-voltage operational landscapes"
    ],
    images: [
      {
        url: "/control-system-main.jpg",
        caption: "Distributed Control System (DCS) Marshalling Rack containing modular processing units and interface links.",
        label: "DCS Marshalling"
      },
      {
        url: "/control-system-detail.jpg",
        caption: "Human-Machine Interface (HMI) screens displaying live process configurations.",
        label: "Operator Terminals"
      }
    ]
  },
  {
    id: "custom-spares",
    title: "Custom Industrial Spare Parts & Accessories",
    emoji: "🔩",
    icon: <ShieldAlert className="w-5 h-5 text-amber-600" />,
    shortDesc: "High-spec mechanical accessories, specialized mounting kits, and customized retrofit components.",
    products: [
      "Specially Made Mechanical Retrofit Mounting Kits (for custom footprint retrofitting)",
      "High-Conductivity Copper Busbar extensions & custom-bent terminations",
      "Flame-Resistant Polycarbonate Insulators, Gaskets, and sealing gland panels",
      "Anti-abrasion high-temperature machinery packing materials and O-ring kits"
    ],
    specifications: [
      "Tailor-made dimensions engineered from CAD specification sheets matching obsolete equipment",
      "Insulation rating matching superior dielectric strength up to 20 kV/mm limits",
      "Chemical resistance certifications matching acidic flue gases and saline shore winds"
    ],
    brands: [
      "APLICON Engineering Customized", "DuPont materials", "Loctite", "3M Industrial Safety", "Freudenberg Seals"
    ],
    applications: [
      "Replacing legacy obsolete inverter systems or power switchgear frameworks",
      "Custom gas/liquid boiler pipelines requiring complex structural interface layouts",
      "Tailored machinery overhauling in high-friction heavy steel processing plants"
    ],
    images: [
      {
        url: "/untitled-design-1.jpg",
        caption: "Heavy plant custom fabricated spare adapters and mechanical seals.",
        label: "Mechanical Assemblies"
      },
      {
        url: "/thermal-equipment-detail.jpg",
        caption: "Precision retrofitting gaskets and wear rings for high pressure turbine components.",
        label: "Retrofit Shims"
      }
    ]
  }
];

interface SparesDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}

export default function SparesDetailsModal({ isOpen, onClose, onEnquire }: SparesDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<string>("solar-spares");
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);

  if (!isOpen) return null;

  const activeCategory = SPARES_CATEGORIES.find((cat) => cat.id === activeTab) || SPARES_CATEGORIES[0];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-slate-950/75 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/50 bg-white text-slate-800 shadow-2xl h-[92vh] md:h-[88vh] max-h-[92vh] md:max-h-[88vh] flex flex-col shadow-slate-950/10 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
        id="spares-details-modal"
      >
        {/* Header section styled with sleek premium corporate grid aesthetic */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 border-b border-slate-700/60 flex justify-between items-center flex-shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold tracking-[0.22em] text-[#f97316] uppercase block">
              SUPPLY SPARE PARTS TECHNICAL CATALOGUE
            </span>
            <h2 className="font-rajdhani text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wider text-white">
              Genuine Industrial Spares &amp; Equipment
            </h2>
          </div>
          
          <button 
            id="close-spares-modal-btn"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-blue-400 hover:bg-slate-700 focus:outline-none transition-all duration-300 cursor-pointer z-30 flex items-center justify-center shadow-sm"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content area split */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row min-h-0">
          
          {/* Left panel tabs picker */}
          <div className="w-full md:w-80 bg-slate-50 border-r border-slate-200 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 p-4 gap-2.5 scrollbar-none">
            {SPARES_CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`spares-select-${cat.id}`}
                  onClick={() => {
                    setActiveTab(cat.id);
                    setActiveImgIdx(0); // Reset image index on tab change
                  }}
                  className={`px-4 py-3.5 rounded-xl text-left flex items-center gap-3 font-rajdhani text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider transition-all min-w-[230px] md:min-w-0 border pointer-events-auto cursor-pointer focus:outline-none shrink-0 ${
                    isActive 
                      ? "bg-slate-900 text-blue-400 border-slate-900 shadow-md transform translate-x-0.5" 
                      : "bg-white text-slate-600 border-slate-200/60 hover:border-blue-500 hover:text-slate-900 hover:shadow-sm"
                  }`}
                >
                  <span className="text-lg md:text-xl shrink-0">{cat.icon}</span>
                  <span className="truncate">{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right panel details view */}
          <div 
            className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8 bg-white"
            key={activeTab} // Force visual component refresh on active tab change to reset animation states
          >
            
            {/* Split Header: Elegant Interactive Image Gallery + Title/Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-slate-100 pb-8 items-start">
              
              {/* Image Showcase Widget */}
              <div className="lg:col-span-6 space-y-4">
                {/* Large main focus display */}
                <div className="h-48 sm:h-56 md:h-64 relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-md group">
                  <img 
                    src={activeCategory.images[activeImgIdx]?.url} 
                    alt={activeCategory.images[activeImgIdx]?.caption} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Category Type Tag Overlay */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/90 backdrop-blur-md rounded-md border border-slate-700/50 text-[10px] font-bold font-mono text-blue-400 tracking-wider uppercase">
                    {activeCategory.images[activeImgIdx]?.label}
                  </div>
                </div>

                {/* Picture switcher thumbnails */}
                <div className="grid grid-cols-2 gap-3">
                  {activeCategory.images.map((img, idx) => {
                    const isSelected = activeImgIdx === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveImgIdx(idx)}
                        className={`text-left rounded-xl overflow-hidden border p-1.5 flex items-center gap-3 transition-all cursor-pointer pointer-events-auto focus:outline-none ${
                          isSelected 
                            ? "border-blue-500 bg-blue-50/20 shadow-md ring-1 ring-blue-500/20" 
                            : "border-slate-200 hover:border-slate-400 bg-white"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                          <img 
                            src={img.url} 
                            alt={img.label} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="truncate pr-1">
                          <span className="block text-[9px] font-mono font-bold uppercase text-slate-400 leading-none">
                            {img.label}
                          </span>
                          <span className="text-xs font-extrabold truncate text-slate-800 mt-1 block leading-none">
                            View Part Detail
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Dynamic Caption Board */}
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-500/20 transition-colors">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    SUPPLY PARTS FIELD NOTE // COMPONENT SPECIFICATION
                  </span>
                  <p className="font-sans text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                    {activeCategory.images[activeImgIdx]?.caption}
                  </p>
                </div>
              </div>

              {/* Title, Category and Description */}
              <div className="lg:col-span-6 space-y-5 lg:pl-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl md:text-4xl select-none">{activeCategory.emoji}</span>
                    <h3 className="font-rajdhani text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-slate-900 tracking-wider leading-tight">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[10px] md:text-xs text-blue-600 font-bold tracking-[0.18em] uppercase font-mono">
                    PARTS DIVISION: APL-SUPPLY-{activeCategory.id.toUpperCase()}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-3 shadow-inner shadow-slate-100">
                  <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
                    <span className="h-1.5 w-6 bg-blue-500" />
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                      DIVISION SUPPLY MISSION OVERVIEW
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-semibold">
                    {activeCategory.shortDesc}
                  </p>
                </div>
              </div>

            </div>

            {/* Catalogue Data Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              
              {/* Left specifications block */}
              <div className="space-y-8">
                
                {/* 1. Products list */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    CERTIFIED PRODUCTS RANGE
                  </h4>
                  <ul className="space-y-3.5">
                    {activeCategory.products.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1 flex items-center justify-center h-5 w-5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 shrink-0 text-[10px] font-black font-mono">
                          {index + 1}
                        </span>
                        <span className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-bold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Supported OEM Brands */}
                <div className="p-5 sm:p-6 border border-slate-200 rounded-2xl space-y-4 bg-white shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <span className="h-1.5 w-6 bg-slate-400" />
                    <span className="text-[10px] font-mono tracking-widest uppercase font-black text-slate-400 block">
                      COMPATIBLE OEM BRANDS
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeCategory.brands.map((brand) => (
                      <span 
                        key={brand} 
                        className="text-xs sm:text-sm font-bold px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-800 rounded-lg font-sans hover:border-blue-500/55 hover:bg-blue-50/10 transition-colors cursor-default"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right specifications block */}
              <div className="space-y-8">
                
                {/* 3. Specifications */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50/10 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                    TECHNICAL SPECIFICATIONS
                  </h4>
                  <ul className="space-y-4">
                    {activeCategory.specifications.map((item, index) => (
                      <li key={index} className="flex items-start gap-3.5 p-3.5 bg-white border border-slate-100 hover:border-indigo-250 transition-all rounded-xl shadow-sm animate-none">
                        <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                        <span className="font-sans text-xs sm:text-sm md:text-base text-slate-700 leading-normal font-extrabold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Applications */}
                <div className="rounded-2xl border border-[#f97316]/10 bg-orange-50/15 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                    OPERATIONAL APPLICATIONS
                  </h4>
                  <ul className="space-y-3.5">
                    {activeCategory.applications.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 bg-[#f97316] rounded-full shrink-0" />
                        <span className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-bold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
          <span className="text-xs text-slate-500 font-sans font-medium italic">
            * Fully certified OEM warranty tracks supplied with every critical spare component shipment.
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              id="spares-modal-back-btn"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-6 py-3 text-xs md:text-sm font-bold tracking-wider font-rajdhani uppercase text-slate-500 hover:text-slate-800 transition-all cursor-pointer border border-transparent hover:bg-slate-150 rounded"
            >
              Close Catalogue
            </button>
            
            <button 
              id="spares-modal-enquire-btn"
              onClick={() => {
                onEnquire(`Supply Enquiry: ${activeCategory.title}`);
                onClose();
              }}
              className="w-1/2 sm:w-auto px-8 py-3 bg-blue-600 text-white text-xs md:text-sm font-black uppercase tracking-widest font-rajdhani rounded-lg hover:bg-blue-700 transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
            >
              Enquire This Product
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
