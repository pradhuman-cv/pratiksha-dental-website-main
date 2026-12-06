"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Calendar,
  Star,
  ShieldCheck,
  Award,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Languages,
  Camera,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedConcern, setSelectedConcern] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const openBooking = (concern = "") => {
    setSelectedConcern(concern);
    setModalOpen(true);
  };

  const categories = [
    "All",
    "Implants & Crowns",
    "Braces & Aligners",
    "Dentures",
    "General & Pain Relief",
  ];
  const filteredTreatments =
    activeCategory === "All"
      ? businessConfig.treatments
      : businessConfig.treatments.filter((t) => t.category === activeCategory);

  const directWhatsAppUrl = `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${businessConfig.shortName}, I would like to book an appointment with ${businessConfig.doctors[0].name}.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Emergency, Sunday Hours & Bilingual Toggle Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              {lang === "en"
                ? `Open Sundays (9 AM – 4 PM) • Consultation Fee: ${businessConfig.consultationFee}`
                : `रविवार को भी खुला (सुबह 9 – शाम 4) • परामर्श शुल्क: ${businessConfig.consultationFee}`}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">
              {businessConfig.timings[0].days}: {businessConfig.timings[0].hours}
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
            >
              <Languages className="w-3.5 h-3.5 text-sky-400" />
              {lang === "en" ? "हिंदी में देखें" : "Switch to English"}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div>
            <div className="font-extrabold text-base sm:text-xl text-slate-900 tracking-tight">
              {businessConfig.name}
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              {businessConfig.locality}, {businessConfig.city}
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#treatments" className="hover:text-blue-700">
              Treatments
            </a>
            <a href="#cases" className="hover:text-blue-700">
              Before & After
            </a>
            <a href="#clinic-tour" className="hover:text-blue-700">
              Clinic Tour
            </a>
            <a href="#location" className="hover:text-blue-700">
              Location
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <button
              onClick={() => openBooking()}
              style={{ backgroundColor: "var(--brand-primary)" }}
              className="bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-xs"
            >
              {lang === "en" ? "Book Visit" : "अपॉइंटमेंट लें"}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Architectural Reception Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/reception.png"
            alt="Pratiksha Dental Care & Implant Centre Reception"
            className="w-full h-full object-cover object-center opacity-45 scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-900/65" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Crisp White Typography on Dark Reception Backdrop */}
          <div className="lg:col-span-7 space-y-6 text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">
                {businessConfig.stats.googleRating}/5
              </span>
              <span className="text-xs text-slate-200">
                ({businessConfig.stats.totalReviews} Verified Reviews • Jhotwara)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              {lang === "en" ? (
                <>
                  Healthy Smiles, Brighter Lives —{" "}
                  <span className="text-sky-400">
                    Precision Dental & Implant Care
                  </span>
                </>
              ) : (
                <>
                  {businessConfig.taglineHindi} —{" "}
                  <span className="text-sky-400">झोटवाड़ा, जयपुर</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {lang === "en" ? (
                <>
                  Led by <strong className="text-white">{businessConfig.doctors[0].name}</strong> near Boring Chauraha, Kalwar Road. Specializing in{" "}
                  <strong className="text-white">
                    Dental Implant Surgery, Invisalign & Braces, Precision Dentures, Dental Ceramics, and Painless Root Canals
                  </strong>
                  .
                </>
              ) : (
                <>
                  <strong className="text-white">{businessConfig.doctors[0].name}</strong> के नेतृत्व में बोरिंग चौराहा, कालवाड़ रोड पर डेंटल इम्प्लांट्स, इनविज़लाइन एलाइनर्स, ब्रेसेज़ और दर्द-रहित रूट कैनाल उपचार।
                </>
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => openBooking()}
                style={{ backgroundColor: "var(--brand-primary)" }}
                className="bg-blue-700 hover:bg-blue-600 inline-flex items-center justify-center gap-2 text-white font-semibold px-6 py-4 rounded-xl text-sm sm:text-base transition shadow-lg shadow-blue-950/50"
              >
                <Calendar className="w-5 h-5" />
                {lang === "en"
                  ? `Book Appointment (${businessConfig.consultationFee})`
                  : `अपॉइंटमेंट बुक करें (${businessConfig.consultationFee})`}
              </button>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-4 rounded-xl text-sm sm:text-base transition shadow-lg shadow-emerald-950/40"
              >
                <MessageCircle className="w-5 h-5" />
                {lang === "en" ? "Chat on WhatsApp" : "व्हाट्सएप पर बात करें"}
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/15">
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">
                  {businessConfig.stats.happyPatients}
                </div>
                <div className="text-xs text-slate-300">
                  {lang === "en" ? "Smiles Treated" : "सफल इलाज"}
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">100%</div>
                <div className="text-xs text-slate-300">
                  {lang === "en" ? "Class-B Sterilized" : "स्टेरलाइज्ड उपकरण"}
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">0% EMI</div>
                <div className="text-xs text-slate-300">
                  {lang === "en" ? "Implants & Aligners" : "आसान किश्तें उपलब्ध"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating White Doctor Spotlight & Quick Triage Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              <div className="relative aspect-[16/10] bg-blue-50 overflow-hidden">
                <img
                  src={businessConfig.doctors[0].image}
                  alt={businessConfig.doctors[0].name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/85 backdrop-blur-xs text-white px-4 py-2.5 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold">{businessConfig.doctors[0].name}</div>
                    <div className="text-[11px] text-sky-300">
                      Chief Dental Surgeon • {businessConfig.locality}
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-600 text-white">
                    Fee: {businessConfig.consultationFee}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {lang === "en" ? "Tap Concern for Instant Slot:" : "तुरंत स्लॉट के लिए समस्या चुनें:"}
                </div>
                {[
                  { label: "Dental Implant Surgery (Fixed Teeth)", tag: "0% EMI" },
                  { label: "Straightening Teeth (Invisalign / Braces)", tag: "3D Scan" },
                  { label: "Root Canal / Severe Toothache", tag: "Same Day" },
                  { label: "Dentures (Full, Partial & Precision)", tag: "Custom Fit" },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => openBooking(item.label)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 text-left transition group"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-blue-800">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-800 shrink-0 ml-2">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Treatments & Transparent Pricing Section */}
      <section id="treatments" className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider text-blue-700"
                style={{ color: "var(--brand-primary)" }}
              >
                Specialized Clinical Services
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                Treatments & Transparent Starting Costs
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                    activeCategory === cat
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTreatments.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between hover:shadow-md transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-800">
                      {t.category}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" /> {t.duration}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{t.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{t.tagline}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      Starts From
                    </div>
                    <div className="text-base font-extrabold text-slate-900">
                      ₹{t.startingPrice.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <button
                    onClick={() => openBooking(t.name)}
                    style={{ backgroundColor: "var(--brand-primary)" }}
                    className="bg-blue-700 hover:bg-blue-800 px-3.5 py-2 rounded-xl text-white text-xs font-semibold transition"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Clinical Before & After Transformations Gallery */}
      <section id="cases" className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider text-blue-700"
                style={{ color: "var(--brand-primary)" }}
              >
                Visual Clinical Proof
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                Before & After Treatment Transformations
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Actual clinical restoration outcomes • Individual results vary
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {businessConfig.cases.map((c) => (
              <div
                key={c.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] bg-slate-200 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 text-white text-xs font-semibold">
                    {c.category} • {c.duration}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="font-bold text-slate-500 uppercase mb-1">Before</div>
                      <p className="text-slate-700">{c.beforeNote}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                      <div className="font-bold text-emerald-800 uppercase mb-1">After</div>
                      <p className="text-slate-800">{c.afterNote}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      Procedure: <strong className="text-slate-800">{c.procedureUsed}</strong>
                    </span>
                    <button
                      onClick={() => openBooking(c.category)}
                      style={{ color: "var(--brand-primary)" }}
                      className="text-blue-700 font-bold hover:underline shrink-0 ml-2"
                    >
                      Consult Now →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Interior & Sterilization Tour (4 Real Photos) */}
      <section id="clinic-tour" className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700"
                style={{ color: "var(--brand-primary)" }}
              >
                <Camera className="w-4 h-4" /> Inside Pratiksha Dental Care
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">
                Modern Infrastructure & Hospital-Grade Hygiene
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              B-9, Agrasen Nagar, Near Boring Chauraha, Jhotwara
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {businessConfig.clinicGallery.map((photo) => (
              <div
                key={photo.title}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-sm text-slate-900">{photo.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{photo.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sterilization & Precision Standards Banner */}
      <section id="hygiene" className="py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Zero-Compromise Patient Safety
            </div>
            <h2 className="text-3xl font-bold">
              Class-B Sterilization & Digital Dental Precision
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every diagnostic pouch is autoclaved and opened strictly in your presence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {businessConfig.hygieneStandards.map((item) => (
              <div
                key={item.title}
                className="bg-slate-800/70 border border-slate-700 rounded-2xl p-6 space-y-3"
              >
                <Sparkles className="w-6 h-6 text-teal-400" />
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Profile & Amenities */}
      <section id="doctors" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-wider text-blue-700"
              style={{ color: "var(--brand-primary)" }}
            >
              Clinical Leadership
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              Meet Your Chief Dental Surgeon
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              {businessConfig.doctors.map((doc) => (
                <div
                  key={doc.name}
                  className="h-full rounded-2xl border border-slate-200 p-6 sm:p-8 bg-slate-50/60 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
                >
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover object-top border border-slate-200 shrink-0 shadow-xs"
                  />
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{doc.name}</h3>
                        <div
                          className="text-sm font-semibold mt-0.5 text-blue-700"
                          style={{ color: "var(--brand-primary)" }}
                        >
                          {doc.qualifications}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{doc.specialty}</div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        {doc.experienceYears}+ Yrs Exp
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{doc.bio}</p>
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                      <span>Standard Consultation Fee:</span>
                      <span className="font-bold text-slate-900 text-sm">
                        {businessConfig.consultationFee}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 p-6 sm:p-8 bg-blue-50/40 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Patient Comfort & Clinic Amenities
              </h3>
              <p className="text-xs text-slate-600">
                Designed for stress-free visits for children, working professionals, and senior citizens:
              </p>
              <ul className="space-y-2.5 text-sm text-slate-800 pt-1">
                {businessConfig.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Patient FAQ Accordion */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center">
            <span
              className="text-xs font-bold uppercase tracking-wider text-blue-700"
              style={{ color: "var(--brand-primary)" }}
            >
              Common Patient Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {businessConfig.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Google Reviews */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Trusted by Families in Jhotwara & Kalwar Road
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {businessConfig.stats.googleRating} ★ average rating across{" "}
                {businessConfig.stats.totalReviews} patient visits
              </p>
            </div>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--brand-primary)" }}
              className="text-blue-700 text-sm font-semibold hover:underline"
            >
              View on Google Maps →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {businessConfig.reviews.map((rev) => (
              <div
                key={rev.patient}
                className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 space-y-3"
              >
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                <div className="pt-2 border-t border-slate-200/70">
                  <div className="text-sm font-bold text-slate-900">{rev.patient}</div>
                  <div className="text-xs text-slate-500">{rev.treatment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location, Timings & Google Map */}
      <section id="location" className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Visit {businessConfig.shortName}
            </h2>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 mt-0.5 text-blue-700"
                  style={{ color: "var(--brand-primary)" }}
                />
                <div>
                  <div className="font-semibold text-slate-900">Clinic Address</div>
                  <div>{businessConfig.fullAddress}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 shrink-0 mt-0.5 text-blue-700"
                  style={{ color: "var(--brand-primary)" }}
                />
                <div>
                  <div className="font-semibold text-slate-900">Consultation Hours</div>
                  {businessConfig.timings.map((t) => (
                    <div key={t.days}>
                      <strong>{t.days}:</strong> {t.hours}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900">Landmark & Access</div>
                  <div>Near Boring Chauraha / 9 to 9 Bazaar • Parking & Wheelchair Access</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={businessConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
              >
                Get Directions
              </a>
              <button
                onClick={() => openBooking()}
                style={{ backgroundColor: "var(--brand-primary)" }}
                className="bg-blue-700 hover:bg-blue-800 px-5 py-3 rounded-xl text-white text-sm font-semibold"
              >
                Book Slot
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <iframe
              src={businessConfig.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${businessConfig.name} Location Map`}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-8 px-4 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} {businessConfig.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="/admin/" className="hover:text-white">
              Staff Login
            </a>
            <span>•</span>
            <span>Jhotwara, Jaipur, Rajasthan</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-slate-200 grid grid-cols-3 divide-x divide-slate-200 shadow-lg">
        <a
          href={`tel:${businessConfig.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2.5 text-slate-800 active:bg-slate-100"
        >
          <Phone className="w-4 h-4 mb-0.5 text-blue-700" style={{ color: "var(--brand-primary)" }} />
          <span className="text-[11px] font-bold">Call Now</span>
        </a>
        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-emerald-700 bg-emerald-50/60 active:bg-emerald-100"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>
        <button
          onClick={() => openBooking()}
          style={{ backgroundColor: "var(--brand-primary)" }}
          className="bg-blue-700 flex flex-col items-center justify-center py-2.5 text-white active:opacity-90"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[11px] font-bold">Book Visit</span>
        </button>
      </div>

      <BookingModal
        isOpen={modalOpen}
        initialConcern={selectedConcern}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}