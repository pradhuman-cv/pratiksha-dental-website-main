export interface TreatmentItem {
  id: string;
  name: string;
  tagline: string;
  startingPrice: number;
  duration: string;
  emiAvailable: boolean;
  category: "Implants & Crowns" | "Braces & Aligners" | "Dentures" | "General & Pain Relief";
}

export interface DoctorProfile {
  name: string;
  qualifications: string;
  specialty: string;
  experienceYears: number;
  image: string;
  bio: string;
}

export interface SmileCase {
  id: string;
  title: string;
  category: "Dental Implants" | "Root Canal & Restoration";
  duration: string;
  image: string;
  beforeNote: string;
  afterNote: string;
  procedureUsed: string;
}

export interface ClinicPhoto {
  title: string;
  subtitle: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const businessConfig = {
  // 1. Core Identity
  name: "Pratiksha Dental Care & Implant Centre",
  shortName: "Pratiksha Dental",
  tagline: "Healthy Smiles, Brighter Lives — Painless Implants, Aligners & Family Dentistry",
  taglineHindi: "स्वस्थ मुस्कान, उज्ज्वल जीवन — दर्द-रहित डेंटल इम्प्लांट्स, एलाइनर्स और आधुनिक दंत चिकित्सा",
  city: "Jaipur",
  locality: "Jhotwara (Kalwar Road)",
  fullAddress:
    "B-9, Agrasen Nagar, Near Boring Chauraha / 9 to 9 Bazaar, Kalwar Road, Jhotwara, Jaipur, Rajasthan 302012",
  googleMapsUrl:
    "https://maps.google.com/?q=Pratiksha+Dental+Care+B-9+Agrasen+Nagar+Jhotwara+Jaipur",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.8!2d75.748!3d26.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sB-9%2C+Agrasen+Nagar%2C+Jhotwara%2C+Jaipur!5e0!3m2!1sen!2sin!4v1700000000000",

  // 2. Contact, Consultation Fee & Lead Routing
  phoneDisplay: "+91 86190 20888",
  phoneRaw: "+918619020888",
  whatsappNumber: "918619020888",
  consultationFee: "₹300",

  // 3. Dynamic Brand Theme (Matched to Dr. RK Jangid's Clinical Blue & White Coat)
  theme: {
    primaryHex: "#1d4ed8", // Clinical Royal Blue
    primaryHoverHex: "#1e40af",
    accentHex: "#0d9488", // Sterile Teal
  },

  // 4. Trust & Clinic Metrics
  stats: {
    googleRating: "4.9",
    totalReviews: "350+",
    yearsActive: "12+",
    happyPatients: "10,000+",
  },

  timings: [
    { days: "Mon – Sat", hours: "9:00 AM – 2:00 PM & 5:30 PM – 8:30 PM" },
    { days: "Sunday", hours: "9:00 AM – 4:00 PM" },
  ],

  amenities: [
    "Fully Air-Conditioned Operatories",
    "Dedicated Patient Parking",
    "Complimentary Clinic Wi-Fi",
    "Wheelchair-Accessible Washroom",
  ],

  // 5. Clinic Interior & Equipment Tour Photos
  clinicGallery: [
    {
      title: "Warm, Hygienic Reception Lounge",
      subtitle: "Zero-crowding scheduled appointments near Boring Chauraha",
      image: "/images/reception.png",
    },
    {
      title: "Modern Ergonomic Dental Operatory",
      subtitle: "Digital chairside imaging & sunlit sterile treatment suite",
      image: "/images/operatory.png",
    },
    {
      title: "Class-B Autoclave & Intraoral 3D Scanner",
      subtitle: "100% pouch-sterilized instruments opened in your presence",
      image: "/images/sterilization.png",
    },
    {
      title: "Private Consultation & OPG Diagnosis Cabin",
      subtitle: "Transparent digital X-ray walkthrough before any procedure",
      image: "/images/consultation.png",
    },
  ] as ClinicPhoto[],

  // 6. Hygiene & Precision Standards
  hygieneStandards: [
    {
      title: "Class-B Autoclave & Pouch Sterilization",
      description:
        "Every diagnostic mirror, probe, and surgical handpiece is sealed in sterile indicator pouches opened strictly in front of you.",
    },
    {
      title: "Digital OPG X-Ray & Intraoral 3D Scanning",
      description:
        "High-definition digital bone & tooth imaging for accurate implant placement and comfortable mess-free aligner scans.",
    },
    {
      title: "Gentle, Pain-Controlled Family Dentistry",
      description:
        "Modern local anesthesia and conservative tooth-saving protocols designed for anxious adults, children, and seniors.",
    },
  ],

  // 7. Doctor Profile
  doctors: [
    {
      name: "Dr. Rakesh Jangid (Dr. RK Jangid)",
      qualifications: "BDS • Dental Surgeon & Implantologist",
      specialty: "Chief Dental Surgeon • Implants, Orthodontics, Ceramics & Full-Mouth Rehab",
      experienceYears: 12,
      image: "/images/dr-rk-jangid.jpeg",
      bio: "Committed to ethical, pain-free dentistry in Jhotwara, Jaipur—combining digital diagnostics, precision ceramics, and transparent treatment estimates for families across Kalwar Road.",
    },
  ] as DoctorProfile[],

  // 8. Verified Clinic Services (Exact Match to Provided Service List)
  treatments: [
    {
      id: "implants",
      name: "Dental Implant Surgery",
      tagline: "Permanent, fixed replacement for missing teeth with natural look and full chewing strength.",
      startingPrice: 25000,
      duration: "2 Visits",
      emiAvailable: true,
      category: "Implants & Crowns",
    },
    {
      id: "invisalign",
      name: "Straightening Teeth (Invisalign & Clear Aligners)",
      tagline: "Invisible, removable 3D-printed aligners to straighten teeth without metal brackets or wires.",
      startingPrice: 45000,
      duration: "4–8 Months",
      emiAvailable: true,
      category: "Braces & Aligners",
    },
    {
      id: "braces",
      name: "Straightening Teeth (Conventional & Dental Braces)",
      tagline: "Reliable orthodontic metal and ceramic braces for teens and adults with easy monthly plans.",
      startingPrice: 22000,
      duration: "8–14 Months",
      emiAvailable: true,
      category: "Braces & Aligners",
    },
    {
      id: "ceramics",
      name: "Dental Ceramics (Crowns & Bridges)",
      tagline: "High-strength tooth-colored ceramic and zirconia caps to restore damaged or RCT-treated teeth.",
      startingPrice: 4500,
      duration: "2 Days",
      emiAvailable: true,
      category: "Implants & Crowns",
    },
    {
      id: "precision-dentures",
      name: "Precision Attachment Dentures",
      tagline: "Lock-fit, metal-clasp-free partial dentures offering superior stability and natural aesthetics.",
      startingPrice: 18000,
      duration: "3–4 Visits",
      emiAvailable: true,
      category: "Dentures",
    },
    {
      id: "partial-denture",
      name: "Partial Denture (Metal Based)",
      tagline: "Thin, durable cast-metal partial dentures engineered for comfortable long-term daily wear.",
      startingPrice: 8500,
      duration: "3 Visits",
      emiAvailable: false,
      category: "Dentures",
    },
    {
      id: "full-denture",
      name: "Full Denture (Acrylic)",
      tagline: "Custom-molded complete upper and lower dentures restoring natural facial support and chewing.",
      startingPrice: 12000,
      duration: "3–4 Visits",
      emiAvailable: true,
      category: "Dentures",
    },
    {
      id: "rct-general",
      name: "Painless Root Canal & General Dental Services",
      tagline: "Single-sitting RCT, tooth-colored fillings, ultrasonic scaling, and painless wisdom tooth care.",
      startingPrice: 1000,
      duration: "30–45 Mins",
      emiAvailable: false,
      category: "General & Pain Relief",
    },
  ] as TreatmentItem[],

  // 9. Clinical Before & After Proof Gallery (Wired to Your Uploaded Cases)
  cases: [
    {
      id: "case-implant",
      title: "Front Missing Tooth Replacement (Fixed Implant & Ceramic Crown)",
      category: "Dental Implants",
      duration: "2 Visits",
      image: "/images/case-implant.png",
      beforeNote: "Missing upper front lateral tooth causing visible gap while smiling.",
      afterNote: "Seamless fixed dental implant with shade-matched ceramic crown—zero gap.",
      procedureUsed: "Dental Implant Surgery + Custom Dental Ceramic Crown",
    },
    {
      id: "case-rct",
      title: "Deep Molar Decay Restoration (Painless RCT + Tooth-Colored Ceramic)",
      category: "Root Canal & Restoration",
      duration: "Single Sitting",
      image: "/images/case-rct.png",
      beforeNote: "Severe deep molar cavity causing acute sensitivity and chewing pain.",
      afterNote: "Complete infection removal and anatomical ceramic restoration—natural bite restored.",
      procedureUsed: "Rotary Root Canal Treatment + Biomimetic Ceramic Restoration",
    },
  ] as SmileCase[],

  // 10. Patient FAQs
  faqs: [
    {
      question: "What is the consultation fee at Pratiksha Dental Care?",
      answer:
        "Our specialist consultation fee is ₹300, which includes a complete oral examination and clear written treatment options with Dr. Rakesh Jangid.",
    },
    {
      question: "Is the clinic open on Sundays in Jhotwara?",
      answer:
        "Yes! We are open every Sunday from 9:00 AM to 4:00 PM, and Monday to Saturday from 9:00 AM – 2:00 PM & 5:30 PM – 8:30 PM.",
    },
    {
      question: "Do you provide 0% EMI for Dental Implants, Invisalign, Braces, and Dentures?",
      answer:
        "Yes, flexible 3, 6, 9, and 12-month 0% interest installment options are available on Dental Implant Surgery, Invisalign/Aligners, Braces, and Precision Dentures.",
    },
    {
      question: "What is the difference between Acrylic, Metal-Based, and Precision Attachment Dentures?",
      answer:
        "Acrylic full dentures replace a complete arch affordably; metal-based partial dentures offer a thinner, stronger frame; and precision attachment dentures snap onto hidden attachments for rock-solid grip without visible metal hooks.",
    },
    {
      question: "Is parking and wheelchair access available at the clinic?",
      answer:
        "Yes, our clinic at B-9, Agrasen Nagar (Near Boring Chauraha / 9 to 9 Bazaar, Kalwar Road) provides patient parking, full air conditioning, Wi-Fi, and a wheelchair-accessible washroom.",
    },
  ] as FaqItem[],

  // 11. Verified Patient Reviews
  reviews: [
    {
      patient: "Shweta Sharma",
      treatment: "Root Canal & Dental Ceramic",
      rating: 5,
      text: "Dr. Rakesh Jangid explained my X-ray clearly and completed my root canal without any pain. Very clean clinic near Boring Chauraha.",
    },
    {
      patient: "Mahesh Kumawat",
      treatment: "Dental Implant Surgery",
      rating: 5,
      text: "Best dental clinic on Kalwar Road. Got a fixed front tooth implant done—looks completely natural and transparent charges from day one.",
    },
    {
      patient: "Pooja Rathore",
      treatment: "Teeth Aligners & Scaling",
      rating: 5,
      text: "Open even on Sunday afternoons which helped my work schedule. Super hygienic instruments and very polite staff.",
    },
  ],

  // 12. Time Slots (24-hour reference for smart IST past-slot locking)
  availableSlots: [
    { label: "09:30 AM", hour24: 9.5 },
    { label: "11:00 AM", hour24: 11.0 },
    { label: "12:30 PM", hour24: 12.5 },
    { label: "01:30 PM", hour24: 13.5 },
    { label: "06:00 PM", hour24: 18.0 },
    { label: "07:30 PM", hour24: 19.5 },
  ],
};
