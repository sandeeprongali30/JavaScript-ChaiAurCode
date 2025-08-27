import React, { useMemo, useState } from "react";

// India Gratuity Calculator – single-file React component
// Assumptions:
// • Wage = Basic + Dearness Allowance (DA) only (per Act).
// • For establishments covered by the Payment of Gratuity Act, 1972: formula = (Last Drawn Wage × 15/26) × Years (rounded: >= 6 months → round up; otherwise down).
// • For non-covered employers, common market practice: (Last Drawn Wage × 15/30) × Completed Years (no month rounding up).
// • Eligibility: generally 5 years of continuous service (exceptions for death/disablement not handled here).
// • Statutory ceiling (private sector) commonly referenced at ₹20,00,000. Employers may pay more; tax exemption caps may apply.
// • Seasonal and special cases not included.

export default function IndiaGratuityCalculator() {
  const [basic, setBasic] = useState < string > "";
  const [da, setDa] = useState < string > "";
  const [years, setYears] = useState < string > "";
  const [months, setMonths] = useState < string > "";
  const [coveredByAct, setCoveredByAct] = useState < boolean > true;
  const [ceil, setCeil] = useState < string > "2000000"; // ₹20 lakh default ceiling (editable)

  const monthlyWage = useMemo(() => {
    const b = parseFloat(basic || "0");
    const d = parseFloat(da || "0");
    return Math.max(0, b) + Math.max(0, d);
  }, [basic, da]);

  const inputsOk = useMemo(() => {
    return monthlyWage > 0 && parseInt(years || "0") >= 0;
  }, [monthlyWage, years]);

  function sanitizeInt(s: string) {
    if (!s) return 0;
    const n = parseInt(s.replace(/[^0-9]/g, ""), 10);
    return isNaN(n) ? 0 : n;
  }

  const result = useMemo(() => {
    const yrs = sanitizeInt(years);
    const mos = Math.min(11, Math.max(0, sanitizeInt(months)));
    if (!inputsOk) return { gratuity: 0, effectiveYears: 0, raw: 0 };

    let effectiveYears = 0;
    if (coveredByAct) {
      effectiveYears = yrs + (mos >= 6 ? 1 : 0);
    } else {
      effectiveYears = yrs; // completed years only for non-covered
    }

    const factor = coveredByAct ? 15 / 26 : 15 / 30;
    const raw = monthlyWage * factor * effectiveYears;

    const ceiling = parseFloat(ceil || "0");
    const gratuity = ceiling > 0 ? Math.min(raw, ceiling) : raw;

    return { gratuity, effectiveYears, raw };
  }, [years, months, coveredByAct, monthlyWage, ceil, inputsOk]);

  const eligible = useMemo(() => {
    const yrs = sanitizeInt(years);
    const mos = Math.min(11, Math.max(0, sanitizeInt(months)));
    const totalMonths = yrs * 12 + mos;
    return totalMonths >= 60; // 5 years
  }, [years, months]);

  function formatINR(n: number) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(n));
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">
            India Gratuity Calculator
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Payment of Gratuity Act, 1972 • Formula: 15/26 for covered
            establishments; 15/30 for non-covered (market practice). Wage =
            Basic + DA.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow p-4 space-y-3">
            <h2 className="font-semibold text-lg">Inputs</h2>
            <label className="block">
              <span className="text-sm">Last drawn Basic (₹)</span>
              <input
                value={basic}
                onChange={(e) => setBasic(e.target.value)}
                inputMode="decimal"
                className="mt-1 w-full rounded-xl border p-2 focus:outline-none focus:ring"
                placeholder="e.g., 50000"
              />
            </label>
            <label className="block">
              <span className="text-sm">Dearness Allowance – DA (₹)</span>
              <input
                value={da}
                onChange={(e) => setDa(e.target.value)}
                inputMode="decimal"
                className="mt-1 w-full rounded-xl border p-2 focus:outline-none focus:ring"
                placeholder="e.g., 10000"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm">Years of service</span>
                <input
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border p-2 focus:outline-none focus:ring"
                  placeholder="e.g., 7"
                />
              </label>
              <label className="block">
                <span className="text-sm">Extra months</span>
                <input
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  inputMode="numeric"
                  className="mt-1 w-full rounded-xl border p-2 focus:outline-none focus:ring"
                  placeholder="0–11"
                />
              </label>
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={coveredByAct}
                onChange={(e) => setCoveredByAct(e.target.checked)}
              />
              <span className="text-sm">
                Establishment covered by Payment of Gratuity Act (15/26 with 6+
                months rounding)
              </span>
            </label>

            <label className="block">
              <span className="text-sm">Apply ceiling (₹)</span>
              <input
                value={ceil}
                onChange={(e) => setCeil(e.target.value)}
                inputMode="decimal"
                className="mt-1 w-full rounded-xl border p-2 focus:outline-none focus:ring"
                placeholder="e.g., 2000000"
              />
              <span className="text-xs text-slate-500">
                Default ₹20,00,000. Set to 0 to ignore.
              </span>
            </label>
          </div>

          <div className="bg-white rounded-2xl shadow p-4 space-y-3">
            <h2 className="font-semibold text-lg">Results</h2>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <span className="text-slate-500">Monthly wage (Basic+DA)</span>
              <span className="text-right font-medium">
                {formatINR(monthlyWage)}
              </span>
              <span className="text-slate-500">Effective years counted</span>
              <span className="text-right font-medium">
                {result.effectiveYears}
              </span>
              <span className="text-slate-500">Raw gratuity (pre-ceiling)</span>
              <span className="text-right font-medium">
                {formatINR(result.raw)}
              </span>
              <span className="text-slate-500">Ceiling applied</span>
              <span className="text-right font-medium">
                {parseFloat(ceil || "0") > 0
                  ? formatINR(parseFloat(ceil))
                  : "No"}
              </span>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border">
              <p className="text-sm">Estimated payable gratuity</p>
              <p className="text-3xl font-bold">{formatINR(result.gratuity)}</p>
            </div>

            <div className="mt-3 text-xs text-slate-600 leading-relaxed">
              <p>
                Eligibility generally requires <strong>5 years</strong> of
                continuous service. Your entered tenure is {years || 0}y{" "}
                {months || 0}m —{" "}
                <span
                  className={
                    eligible
                      ? "text-emerald-600 font-semibold"
                      : "text-rose-600 font-semibold"
                  }
                >
                  {eligible
                    ? "Eligible (general case)"
                    : "Not yet eligible (general case)"}
                </span>
                .
              </p>
              <p className="mt-2">
                Notes: For death/disablement cases, the 5-year requirement is
                waived. This tool does not cover seasonal establishments,
                piece-rated workers, or special government/defence rules.
              </p>
            </div>
          </div>
        </div>

        <details className="bg-white rounded-2xl shadow p-4">
          <summary className="cursor-pointer font-semibold">
            What formula does this use?
          </summary>
          <div className="text-sm text-slate-700 mt-2 space-y-2">
            <p>
              <strong>Covered by the Act:</strong> Gratuity = (Last Drawn Wage ×
              15/26) × Years. If extra months ≥ 6, the year is rounded up.
            </p>
            <p>
              <strong>Not covered by the Act:</strong> Common HR practice uses
              15/30 with completed years only (no rounding up for months).
            </p>
            <p>
              <strong>Wage</strong> = Basic + DA only.
            </p>
            <p>
              <strong>Ceiling:</strong> Set a ceiling (₹) to apply an upper
              limit to payable gratuity (default ₹20,00,000). Employers may pay
              more at their discretion.
            </p>
          </div>
        </details>

        <footer className="text-xs text-slate-500 mt-6">
          This is an educational estimator and not legal/tax advice. For exact
          entitlements, consult your HR or a labour law professional.
        </footer>
      </div>
    </div>
  );
}
