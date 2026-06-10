import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertTriangle, Linkedin, Twitter, Youtube } from "lucide-react";

interface ContactFormProps {
  selectedSubject: string;
  onSubjectChange: (subject: string) => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm({ selectedSubject, onSubjectChange }: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "Solar Project",
    message: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastStatus, setToastStatus] = useState<"success" | "error">("success");

  // Sync selectedSubject from parent if it changes
  useEffect(() => {
    if (selectedSubject) {
      setFormData((prev) => ({ ...prev, subject: selectedSubject }));
    }
  }, [selectedSubject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error inline as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined
      }));
    }

    if (name === "subject") {
      onSubjectChange(value);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name check
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone check
    const cleanPhone = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required.";
    } else if (cleanPhone.length !== 10) {
      newErrors.phone = "Phone Number must be exactly 10 digits.";
    }

    // Message check
    if (!formData.message.trim()) {
      newErrors.message = "Message check is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setIsSubmitting(false);
        setToastMessage("Thank you for your enquiry. Our team will contact you shortly.");
        setToastStatus("success");
        setShowToast(true);
        
        // Log diagnostic warning for administrative view if mail delivery had issues
        if (data.warning) {
          console.warn("[Aplicon SMTP Diagnostic Warning]:", data.warning, data.details);
        }
        
        // Reset form fields
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          subject: "Solar Project",
          message: ""
        });
      } else {
        setIsSubmitting(false);
        setToastMessage(data.error || "Failed to submit enquiry. Please verify your connection or SMTP settings.");
        setToastStatus("error");
        setShowToast(true);
      }
    } catch (err) {
      console.error("Enquiry submission failed:", err);
      setIsSubmitting(false);
      setToastMessage("An error occurred. Please verify your connection and try again.");
      setToastStatus("error");
      setShowToast(true);
    }

    // Auto-dismiss toast after 7s
    setTimeout(() => {
      setShowToast(false);
    }, 7000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background visual orange glow */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#f97316]/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-10 top-20 w-80 h-80 bg-slate-200/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-rajdhani text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase block mb-3">
            LEAD ENGINE
          </span>
          <h2 className="heading-glossy font-rajdhani text-5xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 block">
            GET IN TOUCH
          </h2>
          <div className="h-1 w-20 bg-[#f97316] mx-auto mb-4" />
          <p className="font-sans text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Ready to start your next project? Contact our premium engineering team for full sizing and custom design audits.
          </p>
        </div>

        {/* 2 Column Form + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Left Side */}
          <div className="lg:col-span-7 bg-slate-50/80 backdrop-blur border border-slate-200 rounded-lg p-6 sm:p-8 hover:border-[#f97316]/30 transition-all duration-300">
            <h3 className="font-rajdhani text-2xl font-bold uppercase tracking-wider text-slate-900 mb-6 font-semibold">
              SEND AN ENQUIRY
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              {/* Full Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="form-name" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                    Full Name <span className="text-[#f97316]">*</span>
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 transition-all ${
                      errors.name ? "border-[#f97316] focus:ring-[#f97316]" : "border-slate-200 focus:ring-slate-300 focus:border-[#f97316]"
                    }`}
                    placeholder="e.g. Rajesh Kumar"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#f97316] mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="form-company" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="form-company"
                    name="company"
                    value={formData.company || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-300 focus:border-[#f97316] transition-all"
                    placeholder="e.g. Aplicon B2B Services"
                  />
                </div>
              </div>

              {/* Email + Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Email Address */}
                <div>
                  <label htmlFor="form-email" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                    Email Address <span className="text-[#f97316]">*</span>
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 transition-all ${
                      errors.email ? "border-[#f97316] focus:ring-[#f97316]" : "border-slate-200 focus:ring-slate-300 focus:border-[#f97316]"
                    }`}
                    placeholder="e.g. rajesh@company.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#f97316] mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="form-phone" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                    Phone Number (10 Digits) <span className="text-[#f97316]">*</span>
                  </label>
                  <input
                    type="tel"
                    id="form-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 transition-all ${
                      errors.phone ? "border-[#f97316] focus:ring-[#f97316]" : "border-slate-200 focus:ring-slate-300 focus:border-[#f97316]"
                    }`}
                    placeholder="e.g. 9845012345"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#f97316] mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>

              </div>

              {/* Subject Dropdown */}
              <div>
                <label htmlFor="form-subject" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                  Subject / Requirement Area
                </label>
                <select
                  id="form-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-300 focus:border-[#f97316] transition-all cursor-pointer"
                >
                  <option value="Solar Project">Solar Project Design &amp; EPC</option>
                  <option value="Thermal">Thermal Power Maintenance</option>
                  <option value="Automation">Industrial Automation / SCADA</option>
                  <option value="Water Treatment">Water Treatment (WTP)</option>
                  <option value="Sewage Treatment">STP &amp; Sewage Treatment Plant</option>
                  <option value="Manpower">Technical Manpower Services</option>
                  <option value="Products">Products &amp; Equipment Supply</option>
                  <option value="Other">Other General Inquiry</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="form-message" className="block font-rajdhani text-xs font-semibold tracking-wider uppercase text-slate-700 mb-1.5">
                  Your Message <span className="text-[#f97316]">*</span>
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white border rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-1 transition-all resize-none ${
                    errors.message ? "border-[#f97316] focus:ring-[#f97316]" : "border-slate-200 focus:ring-slate-300 focus:border-[#f97316]"
                  }`}
                  placeholder="Describe your specifications, system capacity (MW/kW) or scope of work..."
                />
                {errors.message && (
                  <p className="text-xs text-[#f97316] mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-enquiry-btn"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#f97316] text-white hover:bg-[#ea580c] active:scale-[0.99] rounded text-xs font-semibold uppercase tracking-widest font-rajdhani transition-all flex items-center justify-center gap-2 shadow hover:shadow-md disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing parameters...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Details Right Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-50/80 backdrop-blur border border-slate-200 rounded-lg p-6 sm:p-8 hover:border-[#f97316]/30 transition-all duration-300 space-y-6">
              
              <h3 className="font-rajdhani text-2xl font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-3">
                CONTACT DETAILS
              </h3>

              <div className="space-y-5">
                
                {/* Departmental Hotlines & Support Contacts */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white transition-all shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-rajdhani text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                      Departmental Hotlines &amp; Support
                    </h4>
                    
                    <div className="space-y-3.5 pr-2">
                      {/* Sales */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] w-16">
                          Sales
                        </span>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                          <a 
                            href="mailto:sales@aplicon.co.in" 
                            className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#f97316] transition-colors"
                          >
                            sales@aplicon.co.in
                          </a>
                          <span className="hidden sm:inline text-slate-300">—</span>
                          <a 
                            href="tel:+919910415644" 
                            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#f97316] transition-colors font-mono"
                          >
                            +91 9910415644
                          </a>
                        </div>
                      </div>

                      {/* Spares */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-slate-200/60 pb-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] w-16">
                          Spares
                        </span>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                          <a 
                            href="mailto:spares@aplicon.co.in" 
                            className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#f97316] transition-colors"
                          >
                            spares@aplicon.co.in
                          </a>
                          <span className="hidden sm:inline text-slate-300">—</span>
                          <a 
                            href="tel:+918090413114" 
                            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#f97316] transition-colors font-mono"
                          >
                            +91 8090413114
                          </a>
                        </div>
                      </div>

                      {/* Services */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] w-16">
                          Services
                        </span>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                          <a 
                            href="mailto:services@aplicon.co.in" 
                            className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#f97316] transition-colors"
                          >
                            services@aplicon.co.in
                          </a>
                          <span className="hidden sm:inline text-slate-300">—</span>
                          <a 
                            href="tel:+919319684422" 
                            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#f97316] transition-colors font-mono"
                          >
                            +91 9319684422
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Address Item */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white transition-all shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-rajdhani text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Corporate Office
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                      FF-23-25, Ajnara Arcade, Crossing Republik, Ghaziabad (UP), India – 201016
                    </p>
                  </div>
                </div>

                {/* Operating Hours Item */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white transition-all">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-rajdhani text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Operating Hours
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      Mon–Sat: 9:00 AM – 6:00 PM IST
                    </p>
                    <p className="text-[10px] text-[#16a34a] mt-0.5 font-semibold uppercase tracking-wider">
                      ● 24/7 Breakdown Crew Standby
                    </p>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <h4 className="font-rajdhani text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Connect on Social &amp; Networks
                </h4>
                <div className="flex items-center gap-3">
                  <a 
                    href="https://in.linkedin.com/company/aplicon" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-white border border-slate-200 text-slate-500 hover:text-[#f97316] hover:border-[#f97316] transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-white border border-slate-200 text-slate-500 hover:text-[#f97316] hover:border-[#f97316] transition-all"
                    aria-label="Twitter Feed"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2.5 rounded bg-white border border-slate-200 text-slate-500 hover:text-[#f97316] hover:border-[#f97316] transition-all"
                    aria-label="YouTube Channel"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* Quick B2B Trust Callout */}
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 border-l-4 border-[#f97316] border-t border-r border-b border-slate-200 rounded-r p-5 shadow-sm">
              <h4 className="font-rajdhani text-xs font-bold uppercase tracking-widest text-[#f97316] mb-1">
                SOLICIT AN OFFLINE AUDIT?
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Directly attach structural specifications, drawings or tender RFPs and send to <a href="mailto:services@aplicon.co.in" className="text-slate-800 font-semibold hover:underline">services@aplicon.co.in</a> for immediate turnaround.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Submission Success/Error Toast Banner */}
      {showToast && (
        <div className={`fixed bottom-6 right-6 z-50 max-w-sm sm:max-w-md bg-white border ${
          toastStatus === "success" ? "border-[#16a34a]" : "border-[#f97316]"
        } text-slate-800 p-4 rounded-lg shadow-[0_4px_25px_rgba(0,0,0,0.15)] transition-all duration-300 flex items-start gap-3`}>
          {toastStatus === "success" ? (
            <CheckCircle2 className="w-6 h-6 text-[#16a34a] flex-shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-[#f97316] flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <h4 className={`font-rajdhani text-xs font-bold tracking-widest uppercase ${
              toastStatus === "success" ? "text-[#16a34a]" : "text-[#f97316]"
            } mb-1`}>
              {toastStatus === "success" ? "ENQUIRY SUBMITTED SUCCESSFULLY" : "SUBMISSION ALERT"}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {toastMessage}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
