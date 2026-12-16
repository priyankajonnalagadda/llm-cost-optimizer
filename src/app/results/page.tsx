
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Workload = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  cache: number;
  batch: number;
};

const MODEL_PRICES: Record<
  string,
  { input: number; output: number; label: string }
> = {
  "GPT-4.1": {
    input: 2,
    output: 8,
    label: "GPT-4.1",
  },
  "GPT-4.1-mini": {
    input: 0.4,
    output: 1.6,
    label: "GPT-4.1 mini",
  },
  "GPT-4.1-nano": {
    input: 0.1,
    output: 0.4,
    label: "GPT-4.1 nano",
  },
  "GPT-4o": {
    input: 2.5,
    output: 10,
    label: "GPT-4o",
  },
  "GPT-4o-mini": {
    input: 0.15,
    output: 0.6,
    label: "GPT-4o mini",
  },
};

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

function calculateCost(workload: Workload, model: string) {
  const pricing = MODEL_PRICES[model];

  if (!pricing) return 0;

  const inputCost =
    (workload.requests *
      workload.inputTokens *
      pricing.input) /
    1_000_000;

  const outputCost =
    (workload.requests *
      workload.outputTokens *
      pricing.output) /
    1_000_000;

  return inputCost + outputCost;
}

function isValidWorkload(value: unknown): value is Workload {
  if (!value || typeof value !== "object") return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.provider === "string" &&
    typeof item.model === "string" &&
    typeof item.requests === "number" &&
    typeof item.inputTokens === "number" &&
    typeof item.outputTokens === "number" &&
    typeof item.task === "string" &&
    typeof item.quality === "string" &&
    typeof item.cache === "number" &&
    typeof item.batch === "number"
  );
}

export default function ResultsPage() {
  const router = useRouter();

  const [workload, setWorkload] = useState<Workload | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedModel, setSelectedModel] =
    useState("GPT-4.1-mini");

  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [batchEnabled, setBatchEnabled] = useState(true);

  // Load saved workload safely
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lumen-workload");

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (isValidWorkload(parsed)) {
          setWorkload(parsed);
        }
      }
    } catch (error) {
      console.error("Unable to load workload:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Calculate optimization results
  const calculations = useMemo(() => {
    if (!workload) return null;

    const currentCost = calculateCost(
      workload,
      workload.model
    );

    const alternativeCost = calculateCost(
      workload,
      selectedModel
    );

    const cacheSavings = cacheEnabled
      ? alternativeCost * (workload.cache / 100) * 0.5
      : 0;

    const batchSavings = batchEnabled
      ? (alternativeCost - cacheSavings) *
        (workload.batch / 100) *
        0.5
      : 0;

    const optimizedCost = Math.max(
      0,
      alternativeCost - cacheSavings - batchSavings
    );

    const savings = currentCost - optimizedCost;

    return {
      currentCost,
      alternativeCost,
      cacheSavings,
      batchSavings,
      optimizedCost,
      savings,
      annualSavings: savings * 12,
      savingsPercent:
        currentCost > 0
          ? (savings / currentCost) * 100
          : 0,
    };
  }, [
    workload,
    selectedModel,
    cacheEnabled,
    batchEnabled,
  ]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090c0b] text-white flex items-center justify-center">
        <p className="text-lime-300">
          Loading your cost analysis...
        </p>
      </main>
    );
  }

  if (!workload) {
    return (
      <main className="min-h-screen bg-[#090c0b] text-white flex items-center justify-center p-6">
        <div className="max-w-md text-center space-y-5">
          <h1 className="text-3xl font-bold">
            No workload found
          </h1>

          <p className="text-gray-400">
            Please extract your AI workload first.
          </p>

          <button
            onClick={() => router.push("/analyze")}
            className="bg-lime-300 text-black px-6 py-3 rounded-xl font-bold"
          >
            Back to Analyzer
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090c0b] text-white px-5 py-10">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* HEADER */}

        <header className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-lime-300 text-sm font-bold tracking-widest">
              LUMEN / COST INTELLIGENCE
            </p>

            <h1 className="text-4xl font-bold mt-3">
              Optimization Results
            </h1>

            <p className="text-gray-400 mt-2">
              Understand your AI spending and discover savings.
            </p>
          </div>

          <button
            onClick={() => router.push("/analyze")}
            className="border border-gray-700 rounded-xl px-5 py-3 hover:border-lime-300"
          >
            ← Edit Workload
          </button>
        </header>

        {/* SUMMARY CARDS */}

        {calculations && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="bg-[#121815] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">
                Current monthly cost
              </p>

              <h2 className="text-3xl font-bold mt-3">
                {formatMoney(calculations.currentCost)}
              </h2>
            </div>

            <div className="bg-[#121815] border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">
                Optimized monthly cost
              </p>

              <h2 className="text-3xl font-bold text-lime-300 mt-3">
                {formatMoney(calculations.optimizedCost)}
              </h2>
            </div>

            <div className="bg-[#121815] border border-lime-300/40 rounded-2xl p-6">
              <p className="text-gray-400 text-sm">
                Estimated monthly savings
              </p>

              <h2 className="text-3xl font-bold text-lime-300 mt-3">
                {formatMoney(calculations.savings)}
              </h2>

              <p className="text-sm text-gray-400 mt-2">
                {calculations.savingsPercent.toFixed(1)}% estimated reduction
              </p>
            </div>

          </section>
        )}

        {/* WORKLOAD DETAILS */}

        <section className="bg-[#121815] border border-gray-800 rounded-2xl p-6 space-y-5">
          <h2 className="text-xl font-bold">
            Workload overview
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              ["Provider", workload.provider],
              ["Model", workload.model],
              ["Requests/month", workload.requests.toLocaleString()],
              ["Task", workload.task],
              ["Input tokens", workload.inputTokens.toLocaleString()],
              ["Output tokens", workload.outputTokens.toLocaleString()],
              ["Repeated input", `${workload.cache}%`],
              ["Batch eligible", `${workload.batch}%`],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-gray-500 text-sm">
                  {label}
                </p>

                <p className="font-semibold mt-2 break-words">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MODEL COMPARISON */}

        <section className="bg-[#121815] border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="text-xl font-bold">
              Model optimization
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Compare estimated costs using alternative models.
            </p>
          </div>

          <label className="block text-sm text-gray-300">
            Recommended alternative model
          </label>

          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full bg-[#090c0b] border border-gray-700 rounded-xl p-4"
          >
            {Object.entries(MODEL_PRICES).map(
              ([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              )
            )}
          </select>

          {calculations && (
            <div className="flex justify-between border-t border-gray-800 pt-5">
              <span className="text-gray-400">
                Alternative model base cost
              </span>

              <strong>
                {formatMoney(calculations.alternativeCost)}
              </strong>
            </div>
          )}
        </section>

        {/* OPTIMIZATION OPTIONS */}

        <section className="bg-[#121815] border border-gray-800 rounded-2xl p-6 space-y-6">
          <h2 className="text-xl font-bold">
            Optimization strategies
          </h2>

          <label className="flex justify-between items-center gap-4">
            <div>
              <p className="font-semibold">
                Prompt caching
              </p>

              <p className="text-sm text-gray-400">
                Estimate savings from repeated input tokens.
              </p>
            </div>

            <input
              type="checkbox"
              checked={cacheEnabled}
              onChange={(e) =>
                setCacheEnabled(e.target.checked)
              }
              className="w-5 h-5 accent-lime-300"
            />
          </label>

          <div className="border-t border-gray-800" />

          <label className="flex justify-between items-center gap-4">
            <div>
              <p className="font-semibold">
                Batch processing
              </p>

              <p className="text-sm text-gray-400">
                Estimate savings from eligible requests.
              </p>
            </div>

            <input
              type="checkbox"
              checked={batchEnabled}
              onChange={(e) =>
                setBatchEnabled(e.target.checked)
              }
              className="w-5 h-5 accent-lime-300"
            />
          </label>
        </section>

        {/* SAVINGS BREAKDOWN */}

        {calculations && (
          <section className="bg-[#121815] border border-lime-300/30 rounded-2xl p-6 space-y-5">

            <h2 className="text-xl font-bold">
              Savings breakdown
            </h2>

            {[
              ["Current cost", calculations.currentCost],
              ["Alternative model cost", calculations.alternativeCost],
              ["Estimated cache savings", calculations.cacheSavings],
              ["Estimated batch savings", calculations.batchSavings],
              ["Optimized monthly cost", calculations.optimizedCost],
              ["Monthly savings", calculations.savings],
              ["Annual savings", calculations.annualSavings],
            ].map(([label, value]) => (
              <div
                key={String(label)}
                className="flex justify-between gap-4 border-b border-gray-800 pb-3"
              >
                <span className="text-gray-400">
                  {label}
                </span>

                <strong className="text-lime-300">
                  {formatMoney(Number(value))}
                </strong>
              </div>
            ))}

            <p className="text-xs text-gray-500">
              Estimates use illustrative pricing and simplified
              optimization assumptions. Actual costs depend on
              provider-specific pricing, caching eligibility,
              batch discounts and request patterns.
            </p>
          </section>
        )}

        {/* FOOTER */}

        <footer className="text-center text-gray-500 text-sm py-5">
          Lumen · AI Cost Intelligence · Built for smarter AI infrastructure.
        </footer>

      </div>
    </main>
  );
}
