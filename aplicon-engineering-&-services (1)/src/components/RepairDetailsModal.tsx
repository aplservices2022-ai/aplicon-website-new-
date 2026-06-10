import { X, CheckCircle, Cpu, Zap, Wind, Wrench, Layers, Activity, ShieldCheck, ClipboardCheck } from "lucide-react";
import React, { useState } from "react";

interface ServiceImage {
  url: string;
  caption: string;
  label: string;
}

interface RepairCategory {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ReactNode;
  emoji: string;
  images: ServiceImage[];
  equipmentTypes: string[];
  brands: string[];
  capacities: string[]; // represents key capabilities & ratings
  services: string[]; // represents service details
}

const REPAIR_CATEGORIES: RepairCategory[] = [
  {
    id: "solar-inverter",
    title: "Solar Inverter Repair",
    shortDesc: "Comprehensive workbench diagnostic checks, high-frequency IGBT gate-driver rebuilds, capacitor heat-swaps, and complete dynamic loaded solar simulation testing.",
    emoji: "☀️",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    images: [
      {
        url: "/inverter-repair-services.jpg",
        caption: "Commercial & String Inverters undergo standard diagnostic testing on our customized high-power bench system.",
        label: "Primary Application"
      },
      {
        url: "/solar-inverter-detail.jpg",
        caption: "Close-up detailing the internal electronics stack with copper busbars, IGBT boards, and terminal links.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "Commercial String Inverters (ratings from 20 kW to 250 kW)",
      "Utility-Scale Central Inverter Units (voltages up to 1500V DC)",
      "Grid-Tied Solar Inverter Cabinets & Array Station Enclosures",
      "Off-Grid and Hybrid Energy Storage Inverter Modules"
    ],
    brands: [
      "SMA", "ABB / Fimer", "Sungrow", "Huawei", "TMEIC", "Kehua", "Solis", "Delta", "Growatt", "Hitachi", "Siemens"
    ],
    capacities: [
      "Commercial Series: 20 kW / 50 kW / 100 kW / 125 kW / 250 kW",
      "Utility Central Platforms: 500 kW / 1 MW / 1.5 MW / 2.5 MW / 3.125 MW / 5 MW",
      "Input Voltages: Up to 1500V DC containing High-Efficiency Multi-MPPT logic modules"
    ],
    services: [
      "IGBT Power Module & gate driver circuit troubleshooting, rebuilds, and tuning",
      "Electrolytic Bus Capacitor bank diagnostic mapping and preventive hot-swap replacement",
      "Central control board & communication card diagnostics, board soldering, and flash updates",
      "Infrared thermal alignment, heatsink blower swaps, and air duct cleaning",
      "Post-repair full power load simulations replicating real solar grid configurations"
    ]
  },
  {
    id: "ups-repair",
    title: "UPS Repair & Maintenance",
    shortDesc: "Durable online double-conversion industrial UPS system checking, heavy static transfer switch calibration, and comprehensive battery bank load-balancing algorithms.",
    emoji: "🔋",
    icon: <Cpu className="w-5 h-5 text-emerald-500" />,
    images: [
      {
        url: "/ups-repair-main.jpg",
        caption: "Corporate & industrial three-phase dual-conversion online UPS systems in standby redundancy configuration.",
        label: "Primary Application"
      },
      {
        url: "/ups-repair-detail.jpg",
        caption: "Testing powerful semiconductor boards and backing lead-acid cell configurations on dedicated support racks.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "Double-Conversion Online National & International UPS Systems",
      "Industrial Thyristorized / IGBT Heavy Duty Power Backups",
      "Modular Redundant and Scalable UPS Cabinet Blocks",
      "Static Transfer Switches (STS) & Auxiliary Distribution Panels"
    ],
    brands: [
      "APC by Schneider Electric", "Eaton", "Emerson / Vertiv", "Delta", "Riello", "Hitachi", "Numeric", "Socomec"
    ],
    capacities: [
      "Medium Duty Systems: 10 kVA up to 80 kVA cabinets",
      "Heavy Enterprise Systems: 120 kVA to 1000 kVA scaling parallel redundants",
      "Configurations: Single/Three-phase inputs matching critical operational guidelines"
    ],
    services: [
      "Rectifier and inverter power step semiconductor board electronic circuit repair",
      "Static & Manual bypass switch configuration, timing tuneup, and dynamic load-transfer checks",
      "Deep cycle battery bank impedance testing, electrolyte density audit, and cell balancing",
      "Motherboard dust extraction with localized ESD vacuuming and scheduled fan changes",
      "Integrated mains failure loop testing utilizing modern reactive digital load banks"
    ]
  },
  {
    id: "thermal-repair",
    title: "Thermal Power Plant Equipment Repair",
    shortDesc: "High-temperature steam turbine overhauling, control valve spindle rectification, and mechanical blue-matching to achieve micron-level operational tolerances.",
    emoji: "🏭",
    icon: <Wrench className="w-5 h-5 text-red-500" />,
    images: [
      {
        url: "/xwwaio90i1-thermal-power-generation-services-5-0u6s5.jpg",
        caption: "Heavy thermal power plant unit containing critical process gas piping, boiler vessels, and generator decks.",
        label: "Primary Application"
      },
      {
        url: "/depositphotos_148039309-stock-photo-electrical-engineer-working-at-control.jpg",
        caption: "Elite engineering laboratory diagnostics, calibration, and parameter-verification on specialized turbine control modules.",
        label: "Technical Workspace"
      }
    ],
    equipmentTypes: [
      "High, Medium, and Low Pressure Steam and Gas Turbine Rotors",
      "Governor Control Valves, Main Stop Valves, and Hydraulic Actuators",
      "Boiler Feedwater Pumps, Deaerators, and Luboil Auxiliary Skids",
      "Coal Pulverizer mill drive systems and coal conveying units"
    ],
    brands: [
      "BHEL", "Siemens Power Generation", "GE (General Electric)", "Alstom", "Ansaldo Energia", "Toshiba Plant Systems", "Doosan GridTech"
    ],
    capacities: [
      "Captive Plants: Industrial cogeneration energy plants from 15 MW to 100 MW",
      "Utility Plants: Subcritical electrical generation blocks (110 MW / 210 MW / 250 MW)",
      "Supercritical Blocks: Ultra-supercritical heavy turbine systems (500 MW / 660 MW / 800 MW)"
    ],
    services: [
      "Turbine journal shaft mechanical rebuild, metallization spray, and precision grinding",
      "Valve spindle grinding, seat blue-matching, and hydraulic cylinder seal replacements",
      "Rupture disc installation, casing micro-crack repair, and metallic thermal gasket curing",
      "In-situ rotor vibration spectral analysis and dual-plane mechanical weight balancing",
      "Non-Destructive Testing (NDT) using ultrasonic thickness and dye penetrant crack tests"
    ]
  },
  {
    id: "card-repair",
    title: "Electronic Card Repair",
    shortDesc: "Component-level diagnostics on multi-layer PCBs, micro-soldering under stereo magnification, trace line jump wiring, and dual conformal weathercoat insulation.",
    emoji: "📟",
    icon: <Layers className="w-5 h-5 text-indigo-500" />,
    images: [
      {
        url: "/electronic-card-repair.jpg",
        caption: "Component-level diagnostics and fine-pitch repair of multi-layer controller boards.",
        label: "Primary Application"
      },
      {
        url: "/electronic-card-detail.jpg",
        caption: "Digital oscilloscope showing wave diagrams during high frequency electronic board signal trace probing.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "PLC Interface Modules, CPUs, and I/O cards (Digital, Analog, RTD, Thermocouple)",
      "VFD Control Boards, Gate Drive Cards, and power triggering circuits",
      "CNC motherboards, servo drive boards, and processor module cards",
      "Heavy duty industrial Switched-Mode Power Supply (SMPS) logic controllers"
    ],
    brands: [
      "Siemens (S7-200 / S7-300 / S7-400 / S7-1200 / S7-1500, Simoreg, Sinamics)",
      "Rockwell Automation / Allen-Bradley (SLC500, ControlLogix)",
      "ABB (DCS Control boards, industrial drive panels)",
      "Schneider Electric (Modicon, Telemechanique)",
      "Fanuc", "Yaskawa", "Danfoss", "Mitsubishi Electric"
    ],
    capacities: [
      "PCB Layers: Multi-layer circuit cards from dual up to 8 core layers",
      "Fine-pitch SMD and Ball Grid Array (BGA) package desoldering & placement profiles",
      "Operating Ranges: Logical controllers, interface cards, and driver boards up to 415V supply"
    ],
    services: [
      "Dynamic signature profiling using analog and digital oscilloscope waveform diagnostic scanners",
      "Solder rework using microscopic alignment and premium high-purity thermal micro-soldering",
      "Solder mask repair, track jumper wiring, and circuit board copper trace restoration",
      "Systematic replacement of fast-aging capacitors, timing optocouplers, and power components",
      "Dual-layered conformal resin overlay protective coating application for extreme climate resistance"
    ]
  },
  {
    id: "fan-repair",
    title: "Industrial Fan Repair & Overhauling",
    shortDesc: "Vibration diagnostic assessment, on-site dynamic two-plane impeller balancing, shaft journal metallizing, and wear plate structural retrofitting.",
    emoji: "🌀",
    icon: <Wind className="w-5 h-5 text-cyan-500" />,
    images: [
      {
        url: "/s-l1200.jpg",
        caption: "Advanced workshop overhauling, precision impeller re-balancing, and structural diagnostics on heavy-duty industrial centrifugal blower rotors.",
        label: "Overhaul & Balancing"
      },
      {
        url: "/ebm-papst-radical-series-fans-600.jpg",
        caption: "State-of-the-art ebm-papst RadiCal series high-efficiency composite impellers with aerodynamically optimized design for superior utility airflow.",
        label: "Aerodynamic Impeller"
      }
    ],
    equipmentTypes: [
      "Induced Draft (ID) Fans & Fly Ash Centrifugal Gas Blowers",
      "Forced Draft (FD) Fans & Utility Boiler Intake Air Rotors",
      "Primary Air (PA) Fans & Pulverized Coal Pipeline Transport Blowers",
      "Heavy industrial Process Humidification, Axial, and Recycling fans"
    ],
    brands: [
      "Fläkt Woods", "TLT-Turbo", "Reitz India", "Howden Group", "BHEL Heavy Fans", "Garden City", "Clarage"
    ],
    capacities: [
      "Blower Capacities: High flow fluid networks handling up to 150 cubic meters/sec",
      "Motor Drives: Operating matches up to heavy induction motor limits of 6000 kW",
      "Temperature Resilience: Flue gas handling impeller grades up to 450°C"
    ],
    services: [
      "Precision in-situ and shop dynamic rotor balancing using multi-axis vibration analyzer kits",
      "Impeller shaft wear diagnostic re-sleeving, metal powder spray, and dimensional grinding",
      "Removal and fresh structural welding of abrasion-resistant manganese steel blade liners",
      "Sleeve bearing checkups, sleeve babbit white-metal casting, and scraping alignments",
      "Hydraulic blade pitch linkage tuning and low friction labyrinths shaft seal retrofits"
    ]
  },
  {
    id: "control-troubleshoot",
    title: "Control System & Automation Repair",
    shortDesc: "Distributed Control System (DCS) link troubleshooting, loop response math tuning, logic flow modification, and network drops investigation.",
    emoji: "⚙️",
    icon: <Activity className="w-5 h-5 text-purple-500" />,
    images: [
      {
        url: "/control-system-main.jpg",
        caption: "Distributed Control System (DCS) Marshalling Rack containing modular processing units and interface links.",
        label: "Primary Application"
      },
      {
        url: "/control-system-detail.jpg",
        caption: "Human-Machine Interface (HMI) screen terminal, graphic controllers, and system interface logic panels.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "Distributed Control Systems (DCS) and marshalling enclosures",
      "Supervisory Control and Data Acquisition (SCADA) Operator terminals",
      "Centralized and distributed Programmable Logic Controllers (PLCs)",
      "Industrial Communication Networks (Ethernet/IP, Profibus, Modbus RTU, ControlNet)"
    ],
    brands: [
      "Emerson (DeltaV, Ovation)", "Honeywell (Experion PKS, TDC 3000)", "ABB (System 800xA, Symphony Plus)", "Siemens (PCS7, WinCC)", "Yokogawa (Centum VP)"
    ],
    capacities: [
      "Process Scale: Systems controlling up to 25,000 distinct loop and telemetry addresses",
      "PID Circuits: Closed feedback timing loops containing interactive instrumentation",
      "Optical Interfaces: Ring topology fiber networks with active hardware hot-swaps"
    ],
    services: [
      "Investigation and resolution of intermittent Ethernet/IP communications and bus node errors",
      "PID closeloop mathematical equation calibration to eliminate response overshoot trends",
      "DCS controller hardware debugging, logic loop wiring checks, and marshalling validation",
      "SCADA database maintenance, graphic screen design tweaks, and hot-standby configuration audits",
      "Emergency Shutdown System (ESD) loop checks, safety integrity tests, and interlocks validation"
    ]
  },
  {
    id: "testing-commissioning",
    title: "Testing & Commissioning Services",
    shortDesc: "Electrical substation pre-energization, multi-parameter protection relay secondary injection simulation, soil resistivity, and point-to-point loop-checks.",
    emoji: "📋",
    icon: <ClipboardCheck className="w-5 h-5 text-blue-600" />,
    images: [
      {
        url: "/testing-commissioning-main.jpg",
        caption: "Substation commissioning engineer inspecting 33 kV medium voltage air-insulated switchgear panels.",
        label: "Primary Application"
      },
      {
        url: "/testing-commissioning-detail.jpg",
        caption: "Computerized numeric protection relay secondary injection kit testing secondary trip loops.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "MV / HV / EHV Switchgear, Busducts, and Air/Gas Circuit Breakers",
      "Power Transformers, Distribution Core Sets, and Reactor Coils",
      "Measurement Sensors (Current CTs, Voltage PTs) and Outdoor Isolator Bars",
      "Tripping Protective Relay Panels, RTU link cabinets, and heavy line cables"
    ],
    brands: [
      "ABB", "Siemens", "Schneider Electric", "L&T", "GE", "Megger", "Omicron", "Fluke"
    ],
    capacities: [
      "Voltage Levels: Substation grids and heavy manufacturing distribution plants up to 33 kV",
      "Relay Protection: Distance protection, differential loops, overcurrent, and earth faults",
      "Earthing Layouts: Multi-point earth grid resistance tests and soil dry/wet profiling"
    ],
    services: [
      "Insulation check-up (Megger parameters), winding copper resistance, and turns ratio tests",
      "Secondary current injection, numeric parameter settings, and physical breaker trip check",
      "CT magnetizing curves assessment, knee-point voltage tracking, and polar alignment",
      "Point-to-point physical connection audit, schematics check, and telemetry loop tests to SCADA",
      "Utility grid coordination, emergency dynamic interlock tests, and pre-commissioning handover reports"
    ]
  },
  {
    id: "preventive-corrective",
    title: "Preventive & Corrective Maintenance",
    shortDesc: "Scheduled system-wide scan diagnostics, infrared thermography, transformer oil breakdown voltage (BDV) tests, and breakdown trouble shooting.",
    emoji: "🔧",
    icon: <ShieldCheck className="w-5 h-5 text-[#f97316]" />,
    images: [
      {
        url: "/preventive-main.jpg",
        caption: "Outdoor electrical substation undergoes multi-point physical maintenance and diagnostic verification.",
        label: "Primary Application"
      },
      {
        url: "/preventive-detail.jpg",
        caption: "Infrared thermal scanner visual screen displaying precise energy hotspot ranges on active terminals.",
        label: "Technical Workpiece"
      }
    ],
    equipmentTypes: [
      "Utility Scale PV solar physical frames, alignments, and high-tension cables",
      "Electrical Switchyard power switches, bus bars, and backup chargers",
      "Sewage Treatment Plant (STP) raw fluid pumps, blowers, and chemical dosing systems",
      "Main switchboards, variable frequency drive enclosures, and automatic harmonic capacitors"
    ],
    brands: [
      "All major industrial plant structures, machinery, and OEM systems"
    ],
    capacities: [
      "Service Terms: Custom monthly / quarterly / annual maintenance contracts (AMC) with standby support",
      "Emergency Coverage: 24/7 technical breakdown dispatch equipped with mobile calibration gears",
      "Condition Checks: Spectral non-contact vibration analysis & infrared thermal mapping scans"
    ],
    services: [
      "Infrared thermographic scanning of running electrical joints to locate high-resistance hot spots",
      "Transformer dielectric oil breakdown voltage (BDV) testing, moisture gas tests, and silica swaps",
      "Power utility battery backup banks automated discharge testing and internal cell profiling",
      "Rotating equipment laser alignment inspection, tight torque checks, and structural reviews",
      "Proactive replace schedules for aging internal control items to support maximized plant MTBF"
    ]
  }
];

interface RepairDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}

export default function RepairDetailsModal({ isOpen, onClose, onEnquire }: RepairDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<string>("solar-inverter");
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);

  if (!isOpen) return null;

  const activeCategory = REPAIR_CATEGORIES.find((cat) => cat.id === activeTab) || REPAIR_CATEGORIES[0];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-slate-950/75 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/50 bg-white text-slate-800 shadow-2xl h-[92vh] md:h-[88vh] max-h-[92vh] md:max-h-[88vh] flex flex-col shadow-slate-950/10 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
        id="repair-details-modal"
      >
        {/* Header section styled with sleek premium corporate grid aesthetic */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 border-b border-slate-700/60 flex justify-between items-center flex-shrink-0">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold tracking-[0.22em] text-[#f97316] uppercase block">
              ENGINEERING TECHNICAL CATALOGUE
            </span>
            <h2 className="font-rajdhani text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wider text-white">
              Repair &amp; Maintenance Specialized Divisions
            </h2>
          </div>
          
          <button 
            id="close-repair-modal-btn"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-[#f97316] hover:bg-slate-700 focus:outline-none transition-all duration-300 cursor-pointer z-30 flex items-center justify-center shadow-sm"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core content grid */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row min-h-0">
          
          {/* Sidebar selector - vertical tabs on desktop, horizontal scrolling badges on mobile */}
          <div className="w-full md:w-80 bg-slate-50 border-r border-slate-200 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto shrink-0 p-4 gap-2.5 scrollbar-none">
            {REPAIR_CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`tab-select-${cat.id}`}
                  onClick={() => {
                    setActiveTab(cat.id);
                    setActiveImgIdx(0); // Reset picture index when category switches
                  }}
                  className={`px-4 py-3.5 rounded-xl text-left flex items-center gap-3 font-rajdhani text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider transition-all min-w-[230px] md:min-w-0 border pointer-events-auto cursor-pointer focus:outline-none shrink-0 ${
                    isActive 
                      ? "bg-slate-900 text-[#f97316] border-slate-900 shadow-md transform translate-x-0.5" 
                      : "bg-white text-slate-600 border-slate-200/60 hover:border-[#f97316]/50 hover:text-slate-900 hover:shadow-sm"
                  }`}
                >
                  <span className="text-lg md:text-xl shrink-0">{cat.icon}</span>
                  <span className="truncate">{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Detailed Category View Area */}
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
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/90 backdrop-blur-md rounded-md border border-slate-700/50 text-[10px] font-bold font-mono text-[#f97316] tracking-wider uppercase">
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
                            ? "border-[#f97316] bg-orange-50/30 shadow-md ring-1 ring-orange-500/20" 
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
                            View Workpiece
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Dynamic Caption Board */}
                <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#f97316]/20 transition-colors">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    TECHNICAL FIELD NOTE // STAGE DESCRIPTION
                  </span>
                  <p className="font-sans text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                    {activeCategory.images[activeImgIdx]?.caption}
                  </p>
                </div>
              </div>

              {/* Title, Technical Category and Description */}
              <div className="lg:col-span-6 space-y-5 lg:pl-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl md:text-4xl select-none">{activeCategory.emoji}</span>
                    <h3 className="font-rajdhani text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-slate-900 tracking-wider leading-tight">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[10px] md:text-xs text-[#f97316] font-bold tracking-[0.18em] uppercase font-mono">
                    TECHNICAL DIVISION: APL-REPAIR-{activeCategory.id.toUpperCase()}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-3 shadow-inner shadow-slate-100">
                  <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
                    <span className="h-1.5 w-6 bg-[#f97316]" />
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                      DIVISION CORE MISSION OVERVIEW
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-semibold">
                    {activeCategory.shortDesc}
                  </p>
                </div>
              </div>

            </div>

            {/* Inner Specifications Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              
              {/* Left Column blocks */}
              <div className="space-y-8">
                {/* 1. Equipment Types */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                    SUPPORTED EQUIPMENT &amp; COMPONENTS
                  </h4>
                  <ul className="space-y-3.5">
                    {activeCategory.equipmentTypes.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-[#f97316]/70 shrink-0" />
                        <span className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-bold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Key Capabilities & Ratings */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    KEY SPECIFICATIONS &amp; RATINGS
                  </h4>
                  <ul className="space-y-3.5">
                    {activeCategory.capacities.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-600/70 shrink-0" />
                        <span className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-bold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column blocks */}
              <div className="space-y-8">
                {/* 3. Scope of Services */}
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/10 p-5 sm:p-6 space-y-4 shadow-sm">
                  <h4 className="font-rajdhani text-xs sm:text-sm tracking-[0.15em] font-black uppercase text-slate-500 font-mono flex items-center gap-2 border-b border-slate-200 pb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    DETAILED REPAIR CAPABILITIES &amp; OUTCOMES
                  </h4>
                  <ul className="space-y-4">
                    {activeCategory.services.map((item, index) => (
                      <li key={index} className="flex items-start gap-3.5 p-3.5 bg-white border border-slate-100 hover:border-emerald-250 transition-all rounded-xl shadow-sm">
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="font-sans text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed font-extrabold">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Supported Brands */}
                <div className="p-5 sm:p-6 border border-slate-200 rounded-2xl space-y-4 bg-white shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <span className="h-1.5 w-6 bg-slate-400" />
                    <span className="text-[10px] font-mono tracking-widest uppercase font-black text-slate-400 block">
                      APPROVED OEM BRANDS &amp; SYSTEMS
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeCategory.brands.map((brand) => (
                      <span 
                        key={brand} 
                        className="text-xs sm:text-sm font-bold px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-800 rounded-lg font-sans hover:border-[#f97316]/50 hover:bg-orange-50/10 transition-colors cursor-default"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Footer with modal actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
          <span className="text-xs text-slate-500 font-sans font-medium italic">
            * Fully certified repair reporting and calibration sheets supplied after testing.
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              id="repair-modal-back-btn"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-6 py-3 text-xs md:text-sm font-bold tracking-wider font-rajdhani uppercase text-slate-500 hover:text-slate-800 transition-all cursor-pointer border border-transparent hover:bg-slate-150 rounded"
            >
              Close Catalogue
            </button>
            
            <button 
              id="repair-modal-enquire-btn"
              onClick={() => {
                onEnquire(`Repair Service Department: ${activeCategory.title}`);
                onClose();
              }}
              className="w-1/2 sm:w-auto px-8 py-3 bg-[#f97316] text-white text-xs md:text-sm font-black uppercase tracking-widest font-rajdhani rounded-lg hover:bg-[#ea580c] transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
            >
              Enquire This Division
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
