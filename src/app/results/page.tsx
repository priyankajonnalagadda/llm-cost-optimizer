
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  calculateTokenCost,
  calculateOptimization,
} from "../../lib/cost-engine";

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

type WorkloadResult = {
  workloadIndex: number;
  workload: Workload;
  currentCost: number;
  alternativeCost: number;
  cacheSavings: number;
  batchSavings: number;
  optimizedCost: number;
  savings: number;
};


const MODEL_PRICES: Record<
  string,
  {
    input: number;
    output: number;
    label: string;
  }
> = {
  // OpenAI models
  "GPT-4.1": {
    input: 2,
    output: 8,
    label: "GPT-4.1",
  },

  "GPT-4.1 mini": {
    input: 0.4,
    output: 1.6,
    label: "GPT-4.1 mini",
  },

  "GPT-4.1-mini": {
    input: 0.4,
    output: 1.6,
    label: "GPT-4.1 mini",
  },

  "GPT-4.1 nano": {
    input: 0.1,
    output: 0.4,
    label: "GPT-4.1 nano",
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

  // Anthropic models
  "Claude Sonnet": {
    input: 3,
    output: 15,
    label: "Claude Sonnet",
  },

  "Claude 3.5 Sonnet": {
    input: 3,
    output: 15,
    label: "Claude 3.5 Sonnet",
  },

  "Claude 3.7 Sonnet": {
    input: 3,
    output: 15,
    label: "Claude 3.7 Sonnet",
  },

  "Claude Sonnet 4": {
    input: 3,
    output: 15,
    label: "Claude Sonnet 4",
  },

  "Claude Sonnet 4.5": {
    input: 3,
    output: 15,
    label: "Claude Sonnet 4.5",
  },

  // Google models
  "Gemini 2.5 Pro": {
    input: 1.25,
    output: 10,
    label: "Gemini 2.5 Pro",
  },

  "Gemini 2.5 Flash": {
    input: 0.3,
    output: 2.5,
    label: "Gemini 2.5 Flash",
  },

  // DeepSeek models
  "DeepSeek V3": {
    input: 0.27,
    output: 1.1,
    label: "DeepSeek V3",
  },

  "DeepSeek R1": {
    input: 0.55,
    output: 2.19,
    label: "DeepSeek R1",
  },
};


const roundMoney = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(roundMoney(value));

const isValidWorkload = (
  value: unknown
): value is Workload => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.provider === "string" &&
    typeof item.model === "string" &&
    typeof item.requests === "number" &&
    Number.isFinite(item.requests) &&
    item.requests >= 0 &&
    typeof item.inputTokens === "number" &&
    Number.isFinite(item.inputTokens) &&
    item.inputTokens >= 0 &&
    typeof item.outputTokens === "number" &&
    Number.isFinite(item.outputTokens) &&
    item.outputTokens >= 0 &&
    typeof item.task === "string" &&
    typeof item.quality === "string" &&
    typeof item.cache === "number" &&
    Number.isFinite(item.cache) &&
    item.cache >= 0 &&
    item.cache <= 100 &&
    typeof item.batch === "number" &&
    Number.isFinite(item.batch) &&
    item.batch >= 0 &&
    item.batch <= 100
  );
};

function calculateCost(
  workload: Workload,
  model: string
): number | null {
  const pricing = MODEL_PRICES[model];

  if (!pricing) return null;

  return calculateTokenCost(
    workload.requests,
    workload.inputTokens,
    workload.outputTokens,
    pricing
  );
}



function calculateWorkloadResult(
  workload: Workload,
  workloadIndex: number,
  selectedModel: string,
  cacheEnabled: boolean,
  batchEnabled: boolean
): WorkloadResult | null {
  const currentCost = calculateCost(workload, workload.model);
  const alternativeCost = calculateCost(workload, selectedModel);

  if (currentCost === null || alternativeCost === null) {
    return null;
  }

  const pricing = MODEL_PRICES[selectedModel];

  if (!pricing) {
    return null;
  }

  const alternativeInputCost =
    (workload.requests * workload.inputTokens * pricing.input) /
    1_000_000;

  const {
    cacheSavings,
    batchSavings,
    optimizedCost,
  } = calculateOptimization(
    alternativeCost,
    alternativeInputCost,
    workload.cache,
    workload.batch,
    cacheEnabled,
    batchEnabled
  );

  return {
    workloadIndex,
    workload,
    currentCost,
    alternativeCost,
    cacheSavings,
    batchSavings,
    optimizedCost,
    savings: currentCost - optimizedCost,
  };
}


export default function ResultsPage() {
  const router = useRouter();

  const [workloads, setWorkloads] = useState<Workload[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingReport, setSavingReport] = useState(false);
const [shareUrl, setShareUrl] = useState("");
const [saveError, setSaveError] = useState("");

  // Global default model; each workload can override it below.
  const [selectedModel, setSelectedModel] =
    useState("GPT-4.1-mini");

  const [selectedModels, setSelectedModels] =
    useState<Record<number, string>>({});

  const [cacheEnabled, setCacheEnabled] =
    useState(true);

  const [batchEnabled, setBatchEnabled] =
    useState(true);

  useEffect(() => {
    try {
      const storedMultiple =
        localStorage.getItem("lumen-workloads");

      const storedSingle =
        localStorage.getItem("lumen-workload");

      if (storedMultiple) {
        const parsed: unknown = JSON.parse(
          storedMultiple
        );

        if (Array.isArray(parsed)) {
          const validWorkloads =
            parsed.filter(isValidWorkload);

          if (validWorkloads.length > 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
setWorkloads(validWorkloads);
            return;
          }
        }
      }

      // Backward compatibility with older saved data
      if (storedSingle) {
        const parsed: unknown = JSON.parse(
          storedSingle
        );

        if (isValidWorkload(parsed)) {
setWorkloads([parsed]);
        }
      }
    } catch (error) {
      console.error(
        "Unable to load workloads:",
        error
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const results = useMemo(() => {
    return workloads
      .map((workload, index) =>
        calculateWorkloadResult(
          workload,
          index,
          selectedModels[index] ?? selectedModel,
          cacheEnabled,
          batchEnabled
        )
      )
      .filter(
        (result): result is WorkloadResult =>
          result !== null
      );
  }, [
    workloads,
    selectedModel,
    selectedModels,
    cacheEnabled,
    batchEnabled,
  ]);

  const totals = useMemo(() => {
    const currentCost = results.reduce(
      (sum, result) =>
        sum + result.currentCost,
      0
    );

    const alternativeCost = results.reduce(
      (sum, result) =>
        sum + result.alternativeCost,
      0
    );

    const cacheSavings = results.reduce(
      (sum, result) =>
        sum + result.cacheSavings,
      0
    );

    const batchSavings = results.reduce(
      (sum, result) =>
        sum + result.batchSavings,
      0
    );

    const optimizedCost = results.reduce(
      (sum, result) =>
        sum + result.optimizedCost,
      0
    );

    const savings = currentCost - optimizedCost;

    return {
      currentCost,
      alternativeCost,
      cacheSavings,
      batchSavings,
      optimizedCost,
      savings,
      annualSavings: roundMoney(roundMoney(savings) * 12),
      savingsPercent:
        currentCost > 0
          ? (savings / currentCost) * 100
          : 0,
    };
  }, [results]);

  const unsupportedCount =
    workloads.length - results.length;

    const handleSaveReport = async () => {
  setSavingReport(true);
  setSaveError("");
  setShareUrl("");

  try {
    const response = await fetch("/api/intake/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        workloads: results.map((result) => ({
          ...result.workload,
          recommendedModel:
            selectedModels[result.workloadIndex] ?? selectedModel,
          currentCost: result.currentCost,
          alternativeCost: result.alternativeCost,
          cacheSavings: result.cacheSavings,
          batchSavings: result.batchSavings,
          optimizedCost: result.optimizedCost,
          savings: result.savings,
        })),
        totals,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to save report.");
    }

    setShareUrl(
      `${window.location.origin}${data.url}`
    );
  } catch (error) {
    setSaveError(
      error instanceof Error
        ? error.message
        : "Unable to save report."
    );
  } finally {
    setSavingReport(false);
  }
};

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090c0b] text-white flex items-center justify-center">
        <p className="text-lime-300">
          Loading your cost analysis...
        </p>
      </main>
    );
  }

  if (workloads.length === 0) {
    return (
      <main className="min-h-screen bg-[#090c0b] text-white flex items-center justify-center p-6">
        <div className="max-w-md text-center space-y-5">
          <h1 className="text-3xl font-bold">
            No workloads found
          </h1>

          <p className="text-gray-400">
            Please extract your AI workloads first.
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
              Analyze costs across all your AI workloads.
            </p>
          </div>

          <button
            onClick={() => router.push("/analyze")}
            className="border border-gray-700 rounded-xl px-5 py-3 hover:border-lime-300"
          >
            ← Edit Workloads
          </button>
          <button
  onClick={handleSaveReport}
  disabled={savingReport}
  className="bg-lime-300 text-black rounded-xl px-5 py-3 font-bold disabled:opacity-50"
>
  {savingReport ? "Saving..." : "Save & Share Report"}
</button>
        </header>
{saveError && (
  <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-red-300">
    {saveError}
  </div>
)}

{shareUrl && (
  <section className="rounded-2xl border border-lime-300/30 bg-[#121815] p-6 space-y-3">
    <h2 className="text-xl font-bold text-lime-300">
      Report saved successfully!
    </h2>

    <p className="text-sm text-gray-400">
      Your shareable report link:
    </p>

    <div className="flex flex-wrap gap-3">
      <input
        readOnly
        value={shareUrl}
        className="min-w-0 flex-1 rounded-xl border border-gray-700 bg-[#090c0b] p-3 text-white"
      />

      <button
        onClick={() => navigator.clipboard.writeText(shareUrl)}
        className="rounded-xl bg-lime-300 px-5 py-3 font-bold text-black"
      >
        Copy Link
      </button>
    </div>
  </section>
)}
        {/* WORKLOAD COUNT */}

        <section className="bg-[#121815] border border-gray-800 rounded-2xl p-5">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <p className="text-gray-400 text-sm">
                Total workloads analyzed
              </p>

              <h2 className="text-3xl font-bold text-lime-300 mt-2">
                {results.length}
              </h2>
            </div>

            <div className="text-right">
              <p className="text-gray-400 text-sm">
                Extracted workloads
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {workloads.length}
              </h2>
            </div>
          </div>
        </section>

        {/* AGGREGATE SUMMARY */}

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-[#121815] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm">
              Combined current monthly cost
            </p>

            <h2 className="text-3xl font-bold mt-3">
              {formatMoney(totals.currentCost)}
            </h2>
          </div>

          <div className="bg-[#121815] border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm">
              Combined optimized monthly cost
            </p>

            <h2 className="text-3xl font-bold text-lime-300 mt-3">
              {formatMoney(totals.optimizedCost)}
            </h2>
          </div>

          <div className="bg-[#121815] border border-lime-300/40 rounded-2xl p-6">
            <p className="text-gray-400 text-sm">
              Combined estimated monthly savings
            </p>

            <h2 className="text-3xl font-bold text-lime-300 mt-3">
              {formatMoney(totals.savings)}
            </h2>

            <p className="text-sm text-gray-400 mt-2">
              {totals.savingsPercent.toFixed(1)}% estimated reduction
            </p>
          </div>

        </section>

        {/* ANNUAL SAVINGS */}

        <section className="bg-[#121815] border border-lime-300/30 rounded-2xl p-6">
          <p className="text-gray-400 text-sm">
            Combined estimated annual savings
          </p>

          <h2 className="text-4xl font-bold text-lime-300 mt-3">
            {formatMoney(totals.annualSavings)}
          </h2>

          <p className="text-gray-500 text-xs mt-2">
            Based on the current monthly estimates multiplied by 12.
          </p>
        </section>

        {/* MODEL COMPARISON */}

        <section className="bg-[#121815] border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="text-xl font-bold">
              Model optimization
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Set a default alternative model. You can override it for each workload below.
            </p>
          </div>

          <label className="block text-sm text-gray-300">
            Default alternative model
          </label>

          <select
            value={selectedModel}
            onChange={(e) =>
              setSelectedModel(e.target.value)
            }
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

          <div className="flex justify-between border-t border-gray-800 pt-5">
            <span className="text-gray-400">
              Combined alternative model cost
            </span>

            <strong>
              {formatMoney(totals.alternativeCost)}
            </strong>
          </div>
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
                Estimate savings from repeated input tokens across workloads.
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
                Estimate savings from eligible requests across workloads.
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

        {/* INDIVIDUAL WORKLOAD RESULTS */}

        <section className="space-y-6">
          <div>
            <p className="text-lime-300 text-sm font-bold tracking-widest">
              WORKLOAD BREAKDOWN
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Individual cost analysis
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Each workload is calculated separately before the combined totals are displayed.
            </p>
          </div>

          {results.map((result, index) => (
            <article
              key={result.workloadIndex}
              className="bg-[#121815] border border-gray-800 rounded-2xl p-6 space-y-6"
            >
              <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                  <p className="text-lime-300 text-xs font-bold tracking-widest">
                    WORKLOAD {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {result.workload.provider} · {result.workload.model}
                  </h3>
                </div>

                <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-400">
                  {result.workload.task}
                </span>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor={`workload-model-${result.workloadIndex}`}
                  className="block text-sm text-gray-300"
                >
                  Recommended alternative model for this workload
                </label>
                <select
                  id={`workload-model-${result.workloadIndex}`}
                  value={
                    selectedModels[result.workloadIndex] ?? selectedModel
                  }
                  onChange={(e) =>
                    setSelectedModels((previous) => ({
                      ...previous,
                      [result.workloadIndex]: e.target.value,
                    }))
                  }
                  className="w-full bg-[#090c0b] border border-gray-700 rounded-xl p-3"
                >
                  {Object.entries(MODEL_PRICES).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <Metric
                  label="Requests/month"
                  value={result.workload.requests.toLocaleString()}
                />

                <Metric
                  label="Input tokens/request"
                  value={result.workload.inputTokens.toLocaleString()}
                />

                <Metric
                  label="Output tokens/request"
                  value={result.workload.outputTokens.toLocaleString()}
                />

                <Metric
                  label="Quality"
                  value={result.workload.quality}
                />

                <Metric
                  label="Repeated input"
                  value={`${result.workload.cache}%`}
                />

                <Metric
                  label="Batch eligible"
                  value={`${result.workload.batch}%`}
                />

                <Metric
                  label="Current monthly cost"
                  value={formatMoney(result.currentCost)}
                />

                <Metric
                  label="Optimized monthly cost"
                  value={formatMoney(result.optimizedCost)}
                />
              </div>

              <div className="border-t border-gray-800 pt-5 space-y-3">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-400 text-sm">
                    Alternative model cost
                  </span>

                  <strong>
                    {formatMoney(result.alternativeCost)}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-400 text-sm">
                    Estimated cache savings
                  </span>

                  <strong>
                    {formatMoney(result.cacheSavings)}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-400 text-sm">
                    Estimated batch savings
                  </span>

                  <strong>
                    {formatMoney(result.batchSavings)}
                  </strong>
                </div>

                <div className="flex justify-between gap-4 border-t border-gray-800 pt-4">
                  <span className="font-semibold">
                    Estimated workload savings
                  </span>

                  <strong className="text-lime-300">
                    {formatMoney(result.savings)}
                  </strong>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* UNSUPPORTED PRICING */}

        {unsupportedCount > 0 && (
          <section className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-5">
            <h3 className="font-semibold text-amber-300">
              Some workloads need pricing support
            </h3>

            <p className="text-sm text-gray-300 mt-2">
              {unsupportedCount} workload(s) were excluded from
              the cost totals because their current model is not
              available in the configured pricing table.
              Their workload details are still saved.
            </p>
          </section>
        )}

        {/* SAVINGS BREAKDOWN */}

        <section className="bg-[#121815] border border-lime-300/30 rounded-2xl p-6 space-y-5">
          <h2 className="text-xl font-bold">
            Combined savings breakdown
          </h2>

          {[
            ["Current monthly cost", totals.currentCost],
            ["Alternative model cost", totals.alternativeCost],
            ["Estimated cache savings", totals.cacheSavings],
            ["Estimated batch savings", totals.batchSavings],
            ["Optimized monthly cost", totals.optimizedCost],
            ["Monthly savings", totals.savings],
            ["Annual savings", totals.annualSavings],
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
            provider-specific pricing, model compatibility,
            caching eligibility, batch discounts and request patterns.
          </p>
        </section>

        {/* FOOTER */}

        <footer className="text-center text-gray-500 text-sm py-5">
          Lumen · AI Cost Intelligence · Built for smarter AI infrastructure.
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
    <div>
      <p className="text-gray-500 text-sm">
        {label}
      </p>

      <p className="font-semibold mt-2 break-words">
        {value}
      </p>
    </div>
  );
}
