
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
};

type Report = {
  public_id?: string;
  currentCost?: number;
  alternativeCost?: number;
  optimizedCost?: number;
  savings?: number;
  annualSavings?: number;
  savingsPercent?: number;
  cacheSavings?: number;
  batchSavings?: number;
  workloads?: Workload[];
};

function money(value?: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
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
            result.error ||
              result.message ||
              "Report not found or unavailable."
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

    loadReport();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-slate-300">Loading your Lumen report...</p>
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
          <Metric label="Current monthly cost" value={money(report.currentCost)} />
          <Metric label="Optimized monthly cost" value={money(report.optimizedCost)} />
          <Metric label="Monthly savings" value={money(report.savings)} />
          <Metric label="Annual savings" value={money(report.annualSavings)} />
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Savings breakdown</h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <Metric
              label="Savings percentage"
              value={`${(report.savingsPercent ?? 0).toFixed(1)}%`}
            />
            <Metric label="Caching savings" value={money(report.cacheSavings)} />
            <Metric label="Batch savings" value={money(report.batchSavings)} />
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Workload recommendations</h2>

          {report.workloads && report.workloads.length > 0 ? (
            <div className="mt-5 space-y-4">
              {report.workloads.map((workload, index) => (
                <article
                  key={`${workload.provider ?? "provider"}-${workload.model ?? "model"}-${index}`}
                  className="rounded-xl border border-slate-800 p-5"
                >
                  <h3 className="font-semibold">
                    {workload.provider ?? "Provider"} — {workload.model ?? "Model"}
                  </h3>

                  {typeof workload.requests === "number" && (
                    <p className="mt-2 text-sm text-slate-400">
                      Requests per month: {workload.requests.toLocaleString()}
                    </p>
                  )}

                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                    <p className="text-slate-400">
                      Current: {money(workload.currentCost)}
                    </p>
                    <p className="text-slate-400">
                      Optimized: {money(workload.optimizedCost)}
                    </p>
                    <p className="text-emerald-400">
                      Savings: {money(workload.savings)}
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
              ))}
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
