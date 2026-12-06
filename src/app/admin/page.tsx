"use client";

import { useCallback, useEffect, useState } from "react";
import { Lock, RefreshCw, CheckCircle2, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";

interface BookingRow {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  concern: string;
  date: string;
  slot: string;
  status: string;
}

export default function ReceptionAdminPage() {
  const [pin, setPin] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchBookings = useCallback(async (enteredPin: string, quiet = false) => {
    if (!quiet) setLoading(true);
    if (!quiet) setError("");
    try {
      const res = await fetch("/api/appointments", { headers: { "x-admin-pin": enteredPin }, cache: "no-store" });
      const data = await res.json();
      if (res.status === 401) {
        setAuthenticated(false);
        setError("Incorrect Staff PIN.");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Could not load appointments");
      setBookings(data.rows || []);
      setAuthenticated(true);
      setError("");
    } catch {
      if (!quiet) setError("Could not reach the appointment service. Check the server configuration and try again.");
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    const timer = window.setInterval(() => void fetchBookings(pin, true), 5000);
    return () => window.clearInterval(timer);
  }, [authenticated, fetchBookings, pin]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    void fetchBookings(pin);
  };

  const confirmOnWhatsApp = async (booking: BookingRow) => {
    const phone = booking.phone.replace(/\D/g, "").slice(-10);
    window.open(
      `https://wa.me/91${phone}?text=${encodeURIComponent(
        `Hello ${booking.name}, your appointment at ${businessConfig.shortName} on ${booking.date} at ${booking.slot} is confirmed.`
      )}`,
      "_blank",
      "noopener,noreferrer"
    );

    setUpdatingId(booking.id);
    setError("");
    try {
      const response = await fetch("/api/appointments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify({ id: booking.id, status: "Confirmed" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update appointment status");
      setBookings((current) => current.map((item) => item.id === booking.id ? data.appointment : item));
    } catch {
      setError(`WhatsApp opened, but ${booking.name}'s status could not be saved. Please refresh and try again.`);
    } finally {
      setUpdatingId("");
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-sm w-full space-y-5"
        >
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-900">{businessConfig.shortName}</h1>
            <p className="text-xs text-slate-500 mt-1">Reception Desk Appointment Portal</p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Enter 4-Digit Reception PIN
            </label>
            <input
              type="password"
              required
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl text-sm"
          >
            {loading ? "Verifying..." : "Unlock Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              {businessConfig.shortName} — Appointment Desk
            </h1>
            <p className="text-xs text-slate-500">Live local appointment file · refreshes every 5 seconds</p>
          </div>
          <button
            onClick={() => void fetchBookings(pin)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          {error && <p role="alert" className="p-4 text-sm text-red-700">{error}</p>}
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3.5 px-4">Patient</th>
                <th className="py-3.5 px-4">Concern</th>
                <th className="py-3.5 px-4">Date & Slot</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{b.name}</div>
                    <div className="text-xs text-slate-500">{b.phone}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{b.concern}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">{b.date}</div>
                    <div className="text-xs text-sky-700">{b.slot}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${b.status === "Confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      <CheckCircle2 className="w-3 h-3" /> {b.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => void confirmOnWhatsApp(b)}
                      disabled={b.status === "Confirmed" || updatingId === b.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Phone className="w-3 h-3" />
                      {b.status === "Confirmed" ? "Confirmed" : updatingId === b.id ? "Saving..." : "Confirm on WhatsApp"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
