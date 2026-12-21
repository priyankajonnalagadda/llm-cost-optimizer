
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type Workload = {
  provider?: string;
  model?: string;
  requests?: number;
  currentCost?: number;
  optimizedCost?: number;
  savings?: number;
  recommendation?: string;
  reason?: string;
  [key: string]: unknown;
};

type Report = {
  totals?: Record<string, unknown>;
  workloads?: Workload[];
  [key: string]: unknown;
};

function getNumber(
  source: Record<string, unknown>,
  keys: string[],
  fallback = 0
): number {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
  }
  return fallback;
}

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function PublicReportPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
          Loading your Lumen report...
        </main>
      }
    >
      <PublicReportContent />
    </Suspense>
  );
}

function PublicReportContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadReport() {
      try {
        const response = await fetch(
          `/api/intake/reports/${encodeURIComponent(id)}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || result.message || "Report unavailable."
          );
        }

        const data = result.report ?? result.data ?? result;

        if (!data || typeof data !== "object") {
          throw new Error("Invalid report data received.");
        }

        if (!cancelled) {
          setReport(data as Report);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load this report."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (id) loadReport();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading your Lumen report...
      </main>
    );
  }

  if (error || !report) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-white">
        <h1 className="text-2xl font-bold">Report unavailable</h1>
        <p className="mt-3 text-center text-slate-400">
          {error || "This report could not be found."}
        </p>
        <Link href="/" className="mt-6 text-cyan-400 underline">
          Return to Lumen
        </Link>
      </main>
    );
  }

  const totals =
    report.totals && typeof report.totals === "object"
      ? report.totals
      : report;

  const currentCost = getNumber(totals, [
    "currentCost",
    "currentMonthlyCost",
    "combinedCurrentMonthlyCost",
    "totalCurrentCost",
    "current_monthly_cost",
  ]);

  const optimizedCost = getNumber(totals, [
    "optimizedCost",
    "optimizedMonthlyCost",
    "combinedOptimizedMonthlyCost",
    "totalOptimizedCost",
    "alternativeCost",
    "optimized_monthly_cost",
  ]);

  const monthlySavings = getNumber(
    totals,
    [
      "savings",
      "monthlySavings",
      "estimatedMonthlySavings",
      "combinedEstimatedMonthlySavings",
      "totalSavings",
      "monthly_savings",
    ],
    Math.max(0, currentCost - optimizedCost)
  );

  const annualSavings = getNumber(
    totals,
    ["annualSavings", "estimatedAnnualSavings", "annual_savings"],
    monthlySavings * 12
  );

  const savingsPercent = getNumber(
    totals,
    ["savingsPercent", "savingsPercentage", "reductionPercent"],
    currentCost > 0 ? (monthlySavings / currentCost) * 100 : 0
  );

  const cacheSavings = getNumber(totals, [
    "cacheSavings",
    "cachingSavings",
    "promptCachingSavings",
  ]);

  const batchSavings = getNumber(totals, [
    "batchSavings",
    "batchProcessingSavings",
  ]);

  const workloads = Array.isArray(report.workloads)
    ? report.workloads
    : [];

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <Link href="/" className="text-xl font-semibold text-cyan-400">
            Lumen
          </Link>

          <h1 className="mt-6 text-3xl font-bold">
            AI Cost Optimization Report
          </h1>

          <p className="mt-2 text-slate-400">
            A shareable overview of estimated LLM cost optimization.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Metric label="Current monthly cost" value={money(currentCost)} />
          <Metric label="Optimized monthly cost" value={money(optimizedCost)} />
          <Metric label="Monthly savings" value={money(monthlySavings)} />
          <Metric label="Annual savings" value={money(annualSavings)} />
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Savings breakdown</h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <Metric
              label="Savings percentage"
              value={`${savingsPercent.toFixed(1)}%`}
            />
            <Metric label="Caching savings" value={money(cacheSavings)} />
            <Metric label="Batch savings" value={money(batchSavings)} />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Workload recommendations
          </h2>

          {workloads.length > 0 ? (
            <div className="mt-5 space-y-4">
              {workloads.map((workload, index) => {
                const item = workload as Record<string, unknown>;

                const itemCurrent = getNumber(item, [
                  "currentCost",
                  "currentMonthlyCost",
                  "current",
                ]);

                const itemOptimized = getNumber(item, [
                  "optimizedCost",
                  "optimizedMonthlyCost",
                  "optimized",
                ]);

                const itemSavings = getNumber(
                  item,
                  ["savings", "monthlySavings"],
                  Math.max(0, itemCurrent - itemOptimized)
                );

                return (
                  <article
                    key={`${String(workload.provider ?? "provider")}-${String(workload.model ?? "model")}-${index}`}
                    className="rounded-xl border border-slate-800 p-5"
                  >
                    <h3 className="font-semibold">
                      {workload.provider ?? "Provider"} —{" "}
                      {workload.model ?? "Model"}
                    </h3>

                    {typeof workload.requests === "number" && (
                      <p className="mt-2 text-sm text-slate-400">
                        Requests per month:{" "}
                        {workload.requests.toLocaleString()}
                      </p>
                    )}

                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                      <p className="text-slate-400">
                        Current: {money(itemCurrent)}
                      </p>
                      <p className="text-slate-400">
                        Optimized: {money(itemOptimized)}
                      </p>
                      <p className="text-emerald-400">
                        Savings: {money(itemSavings)}
                      </p>
                    </div>

                    {workload.recommendation && (
                      <p className="mt-3 text-slate-300">
                        Recommendation: {workload.recommendation}
                      </p>
                    )}

                    {workload.reason && (
                      <p className="mt-2 text-sm text-slate-400">
                        {workload.reason}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-4 text-slate-400">
              Detailed workload information is not available in this report.
            </p>
          )}
        </section>

        <footer className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">
          Estimates are based on the workload inputs and pricing assumptions
          used when this report was generated.
        </footer>
      </div>
    </main>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
