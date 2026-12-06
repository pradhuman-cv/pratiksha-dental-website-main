"use client";

import { useState } from "react";
import { Calculator, CheckCircle2, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";

interface EmiCalculatorProps {
  onBookTreatment: (treatmentName: string) => void;
}

export default function EmiCalculator({ onBookTreatment }: EmiCalculatorProps) {
  const emiTreatments = businessConfig.treatments.filter((t) => t.emiAvailable);
  const [selectedId, setSelectedId] = useState(emiTreatments[0]?.id || "implants");
  const [months, setMonths] = useState<number>(6);
  const [units, setUnits] = useState<number>(1);

  const activeTreatment =
    emiTreatments.find((t) => t.id === selectedId) || emiTreatments[0];

  const totalEstimate = (activeTreatment?.startingPrice || 28000) * units;
  const monthlyEmi = Math.round(totalEstimate / months);

  return (
    <section id="emi-calculator" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold tracking-wide uppercase">
              <Calculator className="w-3.5 h-3.5" />
              Transparent Pricing & 0% EMI
            </div>
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">
              Plan Your Smile Investment Without Financial Stress
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              No hidden clinical surprises. Estimate your treatment cost upfront and split high-precision procedures into easy <strong>0% interest monthly installments</strong> via major Indian credit/debit cards and Bajaj Finserv.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Written treatment estimate before starting any procedure</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>3, 6, 9 & 12-Month No-Cost EMI options available at reception</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>All major UPI, Cards & Corporate Health Reimbursements supported</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  1. Select Procedure
                </label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {emiTreatments.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setUnits(1);
                      }}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        selectedId === item.id
                          ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                          : "bg-white text-slate-800 border-slate-200 hover:border-sky-300"
                      }`}
                    >
                      <div className="text-xs font-semibold line-clamp-1">{item.name}</div>
                      <div
                        className={`text-xs mt-1 ${
                          selectedId === item.id ? "text-sky-100" : "text-slate-500"
                        }`}
                      >
                        From ₹{item.startingPrice.toLocaleString("en-IN")}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {activeTreatment?.id !== "aligners" && (
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>2. Number of Teeth / Units</span>
                    <span className="text-sky-700">{units} {units === 1 ? "Unit" : "Units"}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={8}
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  {activeTreatment?.id === "aligners" ? "2." : "3."} Choose Zero-Cost EMI Tenure
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 9, 12].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`py-2.5 rounded-lg text-sm font-semibold border transition ${
                        months === m
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 font-medium">
                    Estimated Monthly Installment (0% Interest)
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900 mt-0.5">
                    ₹{monthlyEmi.toLocaleString("en-IN")}
                    <span className="text-sm font-normal text-slate-500"> / month</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Approx. Total: ₹{totalEstimate.toLocaleString("en-IN")}* (Final quote after digital scan)
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookTreatment(
                      `${activeTreatment?.name} (EMI Estimate: ₹${monthlyEmi}/mo x ${months}m)`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition shadow-sm shrink-0"
                >
                  Book Exact Scan
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
