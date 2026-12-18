
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Workload = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
  quality: "frontier" | "good-enough" | "cheapest";
  cache: number;
  batch: number;
};

const emptyWorkload: Workload = {
  provider: "OpenAI",
  model: "GPT-4.1",
  requests: 0,
  inputTokens: 0,
  outputTokens: 0,
  task: "chat",
  quality: "good-enough",
  cache: 0,
  batch: 0,
};

export default function AnalyzePage() {
  const router = useRouter();

  
const [description, setDescription] = useState("");
const [workloads, setWorkloads] = useState<Workload[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [mode, setMode] = useState("");

// Restore saved workloads when the page loads
useEffect(() => {
  try {
    const storedMultiple = localStorage.getItem("lumen-workloads");
    const storedSingle = localStorage.getItem("lumen-workload");

    if (storedMultiple) {
      const parsed: unknown = JSON.parse(storedMultiple);

      if (Array.isArray(parsed)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWorkloads(parsed as Workload[]);
        return;
      }
    }

    if (storedSingle) {
      const parsed: unknown = JSON.parse(storedSingle);

      if (parsed && typeof parsed === "object") {
        setWorkloads([parsed as Workload]);
      }
    }
  } catch (error) {
    console.error("Could not restore saved workloads:", error);
  }
}, []);


  // ----------------------------------
  // EXTRACT WORKLOAD
  // ----------------------------------

  const handleExtract = async () => {
    if (description.trim().length < 10) {
      setError("Please enter at least 10 characters describing your AI workload.");
      return;
    }

    if (description.length > 5000) {
      setError("Description cannot exceed 5000 characters.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Workload extraction failed."
        );
      }

      const extracted = result.data?.workloads;

      if (!Array.isArray(extracted) || extracted.length === 0) {
        throw new Error("No workloads were extracted.");
      }

      // Validate and normalize extracted workloads
      const normalized: Workload[] = extracted.map(
        (item: Partial<Workload>) => ({
          ...emptyWorkload,
          ...item,
        })
      );

      // Update configuration
      setWorkloads(normalized);

      // Save all workloads for the results page
      localStorage.setItem(
        "lumen-workload",
        JSON.stringify(normalized[0])
      );

      localStorage.setItem(
        "lumen-workloads",
        JSON.stringify(normalized)
      );

   setMode(result.mode || "demo");

setError(
  result.mode === "fallback"
    ? "AI extraction is currently unavailable. Workloads were extracted using our local parser. Please review the values before continuing."
    : ""
);
      setError("");

      document
        .getElementById("configuration")
        ?.scrollIntoView({
          behavior: "smooth",
        });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------
  // UPDATE WORKLOAD FIELDS
  // ----------------------------------

  const updateWorkload = (
    index: number,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((previous) => {
      const updated = [...previous];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      localStorage.setItem(
        "lumen-workload",
        JSON.stringify(updated[0])
      );

      localStorage.setItem(
        "lumen-workloads",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // ----------------------------------
  // NAVIGATE TO RESULTS
  // ----------------------------------

  const viewResults = () => {
  if (workloads.length === 0) {
    setError("Please extract a workload first.");
    return;
  }

  localStorage.setItem(
    "lumen-workload",
    JSON.stringify(workloads[0])
  );

  localStorage.setItem(
    "lumen-workloads",
    JSON.stringify(workloads)
  );

  router.push("/results");
};
  return (
    <main className="min-h-screen bg-[#090c0b] text-white">

      {/* HEADER */}

      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">
            lumen<span className="text-lime-300">.</span>
          </h1>

          <span className="text-xs text-lime-300 border border-lime-300/30 rounded-full px-4 py-2">
            AI COST INTELLIGENCE
          </span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">

        {/* PAGE INTRO */}

        <section>
          <p className="text-lime-300 text-sm font-bold tracking-widest mb-4">
            WORKLOAD ANALYZER
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Understand your AI spending.
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-relaxed">
            Describe how your application uses AI.
            Analyze your workload and discover opportunities
            to reduce your monthly API costs.
          </p>
        </section>

        {/* AI INTAKE */}

        <section className="bg-[#111714] border border-lime-300/20 rounded-2xl p-6 md:p-8 space-y-6">

          <div>
            <p className="text-lime-300 text-sm font-bold tracking-widest">
              ✦ SMART WORKLOAD INTAKE
            </p>

            <h3 className="text-2xl font-bold mt-5">
              Describe your AI workload.
            </h3>

            <p className="text-gray-400 text-sm mt-3">
              Explain your application&apos;s AI usage in plain English.
              Our extraction engine will identify workload information.
            </p>
          </div>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: We use GPT-4.1 for customer support. We process 100000 requests monthly, with 2000 input tokens and 500 output tokens per request. 60% of input tokens are repeated and 30% of requests can wait 24 hours..."
            maxLength={5000}
            rows={6}
            className="w-full bg-[#090d0b] border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-lime-300 resize-y"
          />

          <div className="flex justify-between text-xs text-gray-500">
            <span>Maximum 5000 characters</span>
            <span>{description.length}/5000</span>
          </div>

          <button
            onClick={handleExtract}
            disabled={loading}
            className="w-full bg-lime-300 hover:bg-lime-200 disabled:opacity-50 text-black font-bold rounded-xl py-5 transition"
          >
            {loading
              ? "Extracting workload..."
              : "✦ Extract workload with AI →"}
          </button>

          {error && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-300 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}

          {mode && (
            <p className="text-xs text-gray-400">
              Extraction mode: {mode === "ai" ? "OpenAI" : "Local Extraction Engine"}
            </p>
          )}

        </section>

        {/* WORKLOAD CONFIGURATION */}

        {workloads.length > 0 && (
          <section
            id="configuration"
            className="space-y-6"
          >

            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="text-lime-300 text-sm font-bold tracking-widest">
                  CONFIGURATION
                </p>

                <h3 className="text-3xl font-bold mt-3">
                  Your workloads
                </h3>
              </div>

              <span className="border border-white/10 rounded-full px-4 py-2 text-xs text-gray-400">
                {workloads.length}/10 workloads
              </span>
            </div>

            {workloads.map((workload, index) => (
              <div
                key={index}
                className="bg-[#111714] border border-white/10 rounded-2xl p-6 md:p-8 space-y-7"
              >

                <div>
                  <p className="text-lime-300 text-sm font-bold">
                    WORKLOAD {String(index + 1).padStart(2, "0")}
                  </p>

                  <h4 className="text-xl font-bold mt-3">
                    AI usage details
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <Field label="AI Provider">
                    <select
                      value={workload.provider}
                      onChange={(e) =>
                        updateWorkload(index, "provider", e.target.value)
                      }
                      className="field"
                    >
                     <option>OpenAI</option>
                     <option>Anthropic</option>
                     <option>Google</option>
                     <option>Mistral</option>
                     <option>DeepSeek</option>
                     <option>Groq</option>
                     <option>Together</option>
                     <option>Meta</option>
                     <option>Other</option>
                    </select>
                  </Field>

                  <Field label="Current Model">
                    <input
                      value={workload.model}
                      onChange={(e) =>
                        updateWorkload(index, "model", e.target.value)
                      }
                      className="field"
                    />
                  </Field>

                  <Field label="Requests per month">
                    <input
                      type="number"
                      min="0"
                      value={workload.requests}
                      onChange={(e) =>
                        updateWorkload(index, "requests", Math.max(0, Number(e.target.value)))
                      }
                      className="field"
                    />
                  </Field>

                  <Field label="Average input tokens per request">
                    <input
                      type="number"
                      min="0"
                      value={workload.inputTokens}
                      onChange={(e) =>
                        updateWorkload(index, "inputTokens", Math.max(0, Number(e.target.value)))
                      }
                      className="field"
                    />
                  </Field>

                  <Field label="Average output tokens per request">
                    <input
                      type="number"
                      min="0"
                      value={workload.outputTokens}
                      onChange={(e) =>
                        updateWorkload(index, "outputTokens", Math.max(0, Number(e.target.value)))
                      }
                      className="field"
                    />
                  </Field>

                  <Field label="Task type">
                    <select
                      value={workload.task}
                      onChange={(e) =>
                        updateWorkload(index, "task", e.target.value)
                      }
                      className="field"
                    >
                      <option value="chat">Chat</option>
                      <option value="classification">Classification</option>
                      <option value="summarisation">Summarisation</option>
                      <option value="code">Code</option>
                      <option value="rag">RAG</option>
                      <option value="agentic">Agentic</option>
                    </select>
                  </Field>

                  <Field label="Quality requirement">
                    <select
                      value={workload.quality}
                      onChange={(e) =>
                        updateWorkload(index, "quality", e.target.value)
                      }
                      className="field"
                    >
                      <option value="frontier">Frontier</option>
                      <option value="good-enough">Good enough is fine</option>
                      <option value="cheapest">Cheapest</option>
                    </select>
                  </Field>

                  <Field label="Repeated input tokens (%)">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.cache}
                      onChange={(e) =>
                        updateWorkload(index, "cache", Math.min(100, Math.max(0, Number(e.target.value))))
                      }
                      className="field"
                    />
                  </Field>

                  <Field label="Requests that can wait 24 hours (%)">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={workload.batch}
                      onChange={(e) =>
                        updateWorkload(index, "batch", Math.min(100, Math.max(0, Number(e.target.value))))
                      }
                      className="field"
                    />
                  </Field>

                </div>
              </div>
            ))}

            {/* RESULTS BUTTON */}

            <button
              onClick={viewResults}
              className="w-full bg-lime-300 hover:bg-lime-200 text-black font-bold rounded-xl py-5 transition"
            >
              Analyze costs and view optimization results →
            </button>

          </section>
        )}

        {/* FOOTER */}

        <footer className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          © 2026 Lumen. Built for smarter AI infrastructure.
        </footer>

      </div>

      <style jsx global>{`
        .field {
          width: 100%;
          background: #090d0b;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          padding: 13px 15px;
          color: white;
          outline: none;
        }

        .field:focus {
          border-color: #c4ff52;
        }

        .field option {
          background: #111714;
          color: white;
        }
      `}</style>

    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-gray-300">
        {label}
      </span>
      {children}
    </label>
  );
}
