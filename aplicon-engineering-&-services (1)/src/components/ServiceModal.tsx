import { X, CheckCircle, Sun, Flame, Cpu, Droplet, Users, Settings } from "lucide-react";
import { motion } from "motion/react";
import type { ServiceItem } from "../data";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

const getServiceHighlights = (id: string) => {
  switch (id) {
    case "solar":
      return {
        tagline: "High-Efficiency Solar Power & Grid-Tied Solutions",
        category: "Renewable Energy & Contracting",
        metrics: [
          { label: "EPC Standards", value: "IEC-Compliant", desc: "Global engineering quality benchmarks" },
          { label: "Diagnostic", value: "VOC Testing", desc: "High-fidelity array verification" },
          { label: "Systems Support", value: "Utility & Industrial", desc: "Scalable clean power grids" },
          { label: "AMC Services", value: "Comprehensive O&M", desc: "Sustained long-term solar yield" },
        ],
        icon: Sun,
        themeBorder: "border-amber-100",
        themeBg: "from-amber-500/10 to-orange-500/5",
        accentText: "text-amber-600"
      };
    case "thermal":
      return {
        tagline: "Expert Thermal Power & Boiler O&M",
        category: "Power Plant Operations",
        metrics: [
          { label: "Audit Method", value: "Predictive O&M", desc: "Reducing thermal stress & wear" },
          { label: "Spares Integrity", value: "100% OEM Genuine", desc: "Procured from verified vendors Only" },
          { label: "Core Control", value: "C&I Infrastructure", desc: "Tuned control & Instrumentation loop" },
          { label: "Regulatory HSE", value: "Zero HSE Incidents", desc: "Highest industry safety regulations" },
        ],
        icon: Flame,
        themeBorder: "border-red-100",
        themeBg: "from-red-500/10 to-orange-500/5",
        accentText: "text-red-600"
      };
    case "automation":
      return {
        tagline: "State-of-the-Art PLC, SCADA & IoT Integration",
        category: "Industrial Control Automation",
        metrics: [
          { label: "Control Systems", value: "PLC, SCADA, DCS", desc: "Robust control panel execution" },
          { label: "Connectivity", value: "Industrial IoT Links", desc: "Real-time sensor telemetry & logs" },
          { label: "Integrations", value: "Retrofits & Upgrades", desc: "No-fuss legacy machinery sync" },
          { label: "Core Analysis", value: "Power Monitoring", desc: "Active downtime & leak checks" },
        ],
        icon: Cpu,
        themeBorder: "border-blue-100",
        themeBg: "from-blue-500/10 to-indigo-500/5",
        accentText: "text-blue-600"
      };
    case "stp":
      return {
        tagline: "Eco-Compliant High-Capacity Water Treatment",
        category: "Environmental Engineering",
        metrics: [
          { label: "Piping & Erection", value: "Heavy Mechanical", desc: "Rigorous high durability piping" },
          { label: "Compliance", value: "SPCB Regulations", desc: "Fully matches emission/board norms" },
          { label: "Recovery", value: "Sludge Dewatering", desc: "Advanced mechanical separation" },
          { label: "Commissioning", value: "Turnkey Plant O&M", desc: "Daily supervision & compliance" },
        ],
        icon: Droplet,
        themeBorder: "border-emerald-100",
        themeBg: "from-emerald-500/10 to-teal-500/5",
        accentText: "text-emerald-600"
      };
    case "manpower":
      return {
        tagline: "Mobilizational Crew & Professional Staffing",
        category: "Technical Workforce Solutions",
        metrics: [
          { label: "Team Profiling", value: "Expert Engineers", desc: "Pre-vetted safety & PLC engineers" },
          { label: "Mobilisation", value: "Rapid Deployment", desc: "Immediate target site mobilization" },
          { label: "Flexibility", value: "Short/Long Term", desc: "Scalable contract operations models" },
          { label: "Technical Range", value: "Multi-Discipline", desc: "Instrumentation, Electrical, Mech" },
        ],
        icon: Users,
        themeBorder: "border-teal-100",
        themeBg: "from-teal-500/10 to-cyan-500/5",
        accentText: "text-teal-600"
      };
    default:
      return {
        tagline: "Premium Utility Engineering Solutions",
        category: "Contracting Services",
        metrics: [
          { label: "Deployment", value: "Certified Engineers", desc: "Fully qualified experts" },
          { label: "Safety Laws", value: "HSE Standard", desc: "Strict adherence to work norms" },
          { label: "Service", value: "Comprehensive AMC", desc: "Reliable maintenance program" },
          { label: "Quality Checks", value: "Zero Failures", desc: "Engineered with absolute precision" },
        ],
        icon: Settings,
        themeBorder: "border-slate-100",
        themeBg: "from-slate-500/10 to-slate-500/5",
        accentText: "text-slate-700"
      };
  }
};

export default function ServiceModal({ service, onClose, onEnquire }: ServiceModalProps) {
  if (!service) return null;

  const highlights = getServiceHighlights(service.id);
  const HighlightIcon = highlights.icon;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/75 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <motion.div 
        key={service.id}
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/50 bg-white text-slate-800 shadow-2xl h-[92vh] md:h-[88vh] max-h-[92vh] md:max-h-[88vh] flex flex-col md:flex-row shadow-slate-950/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Floats top right of the modal for easy desktop reach */}
        <button 
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-slate-100/90 hover:bg-[#f97316]/10 border border-slate-200/50 text-slate-500 hover:text-[#f97316] focus:outline-none transition-all duration-300 cursor-pointer z-30 flex items-center justify-center shadow-sm select-none"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column Component: Editorial Showcase Section */}
        <div className="relative w-full md:w-[38%] h-56 sm:h-72 md:h-auto flex-shrink-0 bg-slate-950 overflow-hidden flex flex-col justify-end p-6 md:p-8 text-white">
          <img 
            src={service.image} 
            alt={service.title} 
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70 md:opacity-55"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />
          
          <div className="relative z-10 flex flex-col items-start gap-4">
            <div className={`px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-wider font-mono ${highlights.accentText}`}>
              Premium Solutions
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-4xl bg-white/15 backdrop-blur-md p-3 rounded-2xl shadow-inner inline-flex items-center justify-center border border-white/10 select-none">
                {service.emoji}
              </span>
              <div>
                <h3 className="font-rajdhani text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-wider text-white drop-shadow-md leading-tight">
                  {service.title}
                </h3>
                <span className="text-[10px] sm:text-xs text-slate-300 font-mono tracking-widest uppercase block mt-1">
                  {highlights.category}
                </span>
              </div>
            </div>
            
            <p className="hidden md:block text-slate-300 text-sm leading-relaxed max-w-xs mt-3 border-l-2 border-[#f97316] pl-3 italic">
              {highlights.tagline}
            </p>
          </div>
        </div>

        {/* Right Column Component: Rich content and specific highlights */}
        <div className="flex-1 flex flex-col overflow-hidden min-h-0 bg-white">
          {/* Scrollable details wrapper */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 space-y-8">
            <div className="md:hidden space-y-1 pb-4 border-b border-slate-100">
              <span className="text-xs font-mono tracking-widest text-[#f97316] uppercase block">
                {highlights.category}
              </span>
              <p className="text-sm text-slate-500 font-medium italic">
                {highlights.tagline}
              </p>
            </div>

            {/* Description Module (Slightly enlarged text per user design guideline) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-6 bg-[#f97316]" />
                <h4 className="font-rajdhani text-xs font-bold tracking-widest text-slate-400 uppercase">
                  Service Overview
                </h4>
              </div>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans font-medium">
                {service.description}
              </p>
            </div>

            {/* Bento Grid layout for Engineering Highlights */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="h-1.5 w-6 bg-[#f97316]" />
                <h4 className="font-rajdhani text-xs font-bold tracking-widest text-[#f97316] uppercase flex items-center gap-1.5">
                  <HighlightIcon className="w-4 h-4" /> Operational Highlights
                </h4>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights.metrics.map((m, idx) => (
                  <div 
                    key={idx} 
                    className="bg-slate-50/60 border border-slate-100/80 hover:border-slate-200/50 p-4 rounded-xl flex flex-col justify-between transition-all duration-300 hover:shadow-sm"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{m.label}</span>
                    <span className="text-sm sm:text-base font-extrabold text-slate-800 mt-1">{m.value}</span>
                    <span className="text-xs text-slate-500 mt-1 leading-normal font-normal">{m.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modern Layout list for Outline Capabilities */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="h-1.5 w-6 bg-[#f97316]" />
                <h4 className="font-rajdhani text-xs font-bold tracking-widest text-[#f97316] uppercase">
                  Capabilities &amp; Scope
                </h4>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="service-points-list">
                {service.keyPoints.map((point, index) => (
                  <li 
                    key={index} 
                    className="flex items-start gap-3 p-3 bg-slate-50/40 border border-slate-100/55 hover:bg-slate-50/90 hover:border-slate-200/50 transition-colors duration-200 rounded-xl text-xs sm:text-sm text-slate-700 leading-normal"
                  >
                    <div className="bg-emerald-50 text-emerald-600 rounded-full p-0.5 flex-shrink-0 mt-0.5 border border-emerald-100">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-slate-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Docked Modal Actions Area */}
          <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-end gap-3 flex-shrink-0">
            <button 
              id="modal-cancel-btn"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 text-xs font-bold tracking-widest font-rajdhani uppercase text-slate-500 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:bg-slate-100 rounded-lg"
            >
              Go Back
            </button>
            
            <button 
              id="modal-enquire-btn"
              onClick={() => {
                onEnquire(service.title);
                onClose();
              }}
              className="w-full sm:w-auto px-8 py-3 bg-[#f97316] text-white text-xs font-extrabold uppercase tracking-widest font-rajdhani rounded-lg hover:bg-[#ea580c] transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-[1px] active:translate-y-0 cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              Enquire For This Service
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
