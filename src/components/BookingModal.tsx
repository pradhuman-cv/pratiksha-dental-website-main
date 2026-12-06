"use client";

import { useState, useEffect } from "react";
import { X, Calendar, Clock, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { businessConfig } from "@/config/business";

interface BookingModalProps {
  isOpen: boolean;
  initialConcern?: string;
  onClose: () => void;
}

function getTodayIST(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

function getCurrentHourIST(): number {
  const istString = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const [h, m] = istString.split(":").map(Number);
  return h + m / 60;
}

export default function BookingModal({
  isOpen,
  initialConcern = "",
  onClose,
}: BookingModalProps) {
  const todayIST = getTodayIST();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState(initialConcern || businessConfig.treatments[0].name);
  const [date, setDate] = useState(todayIST);
  const [slot, setSlot] = useState<string>(businessConfig.availableSlots[0].label);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<"idle" | "taken" | "confirmed" | "error">("idle");

  const currentHourIST = getCurrentHourIST();
  const isToday = date === todayIST;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (initialConcern) setConcern(initialConcern);
  }, [initialConcern]);

  useEffect(() => {
    if (isToday) {
      const nextValid = businessConfig.availableSlots.find((s) => s.hour24 > currentHourIST + 0.5);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (nextValid) setSlot(nextValid.label);
    }
  }, [date, isToday, currentHourIST]);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const text = `Hello *${businessConfig.shortName}*, I would like to book an appointment:%0A%0A*Patient:* ${encodeURIComponent(
      name
    )}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Concern:* ${encodeURIComponent(
      concern
    )}%0A*Preferred Date:* ${encodeURIComponent(date)}%0A*Time Slot:* ${encodeURIComponent(slot)}`;
    return `https://wa.me/${businessConfig.whatsappNumber}?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setSubmitting(true);
    setStatusMessage("idle");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, concern, date, slot, honeypot }),
      });
      const data = await res.json();
      if (res.status === 409 || data.status === "taken") {
        setStatusMessage("taken");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Appointment could not be saved");
      setStatusMessage("confirmed");
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
    } catch {
      setStatusMessage("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200 relative">
        <button
          onClick={() => {
            setStatusMessage("idle");
            onClose();
          }}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {statusMessage === "confirmed" ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Appointment Request Sent!</h3>
            <p className="text-sm text-slate-600">
              Thank you, <strong>{name}</strong>. Your slot for{" "}
              <strong>
                {date} at {slot}
              </strong>{" "}
              has been forwarded to {businessConfig.shortName}.
            </p>
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-600 text-left space-y-1.5">
              <div className="font-semibold text-slate-800">{businessConfig.name}</div>
              <div>{businessConfig.fullAddress}</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <a
                href={businessConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 text-white text-sm font-semibold py-3 px-4 rounded-xl hover:bg-slate-800"
              >
                <MapPin className="w-4 h-4" />
                Open Clinic Map
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white text-sm font-semibold py-3 px-4 rounded-xl hover:bg-emerald-700"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Again
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <span
                className="text-xs font-semibold uppercase tracking-wider text-blue-700"
                style={{ color: "var(--brand-primary)" }}
              >
                Consultation Fee: {businessConfig.consultationFee}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                Book Your Visit in 30 Seconds
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Priority slot with {businessConfig.doctors[0].name} • Instant WhatsApp confirmation
              </p>
            </div>

            {statusMessage === "taken" && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                That exact time slot was just booked by another patient. Please select another time slot below.
              </div>
            )}
            {statusMessage === "error" && (
              <div role="alert" className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                We could not save your appointment. Please try again or contact the clinic on WhatsApp.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shweta Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp / Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9+\s-]{10,15}"
                  placeholder="e.g. 98290 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Treatment / Dental Concern
                </label>
                <select
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {businessConfig.treatments.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                  <option value="Toothache / Emergency Checkup">
                    Toothache / Emergency Checkup
                  </option>
                  {initialConcern &&
                    !businessConfig.treatments.some((t) => t.name === initialConcern) && (
                      <option value={initialConcern}>{initialConcern}</option>
                    )}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-700" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    min={todayIST}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1">
                    <Clock className="w-3.5 h-3.5 text-blue-700" /> Time Slot
                  </label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {businessConfig.availableSlots.map((s) => {
                      const passed = isToday && s.hour24 <= currentHourIST + 0.5;
                      return (
                        <option key={s.label} value={s.label} disabled={passed}>
                          {s.label} {passed ? "(Passed)" : ""}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
              >
                <MessageCircle className="w-4 h-4" />
                {submitting ? "Checking Slot..." : "Confirm & Open WhatsApp"}
              </button>
              <p className="text-[11px] text-center text-slate-400">
                Protected under DPDP Healthcare Privacy norms. Direct clinic confirmation.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
