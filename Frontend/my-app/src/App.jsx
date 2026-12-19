import { useState } from "react";
import "tailwindcss";

const API_URL = "http://localhost:3000/convert";


export default function App() {
  const [from, setFrom] = useState("json");
  const [to, setTo] = useState("xml");
  const [input, setInput] = useState();
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleConvert = async () => {
    if (!input.trim()) {
      setError("Please enter some data to convert.");
      return;
    }

    setError("");
    setOutput("");
    setLoading(true);
    setCopied(false);

    try {
      const data = from === "json" ? JSON.parse(input) : input;

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, data }),
      });

      const text = await res.text();
      if (!res.ok) {
        throw new Error(text || `Request failed with status ${res.status}`);
      }

      if (to === "json") {
        try {
          setOutput(JSON.stringify(JSON.parse(text), null, 2));
        } catch {
          setOutput(text);
        }
      } else {
        setOutput(text);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    if (to === "yaml") return;
    const prevFrom = from;
    setFrom(to);
    setTo(prevFrom);
    if (output && !error) {
      setInput(output);
      setOutput("");
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleConvert();
    }
  };

  const lineCount = (text) => (text ? text.split("\n").length : 0);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/80 px-6 py-4 backdrop-blur">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-white">
            Data Exchange Converter
          </h1>
          <p className="text-xs text-slate-400">
            JSON, XML, and YAML &bull; Press{" "}
            <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
              Ctrl
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
              Enter
            </kbd>{" "}
            to convert
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSwap}
            disabled={to === "yaml" || loading}
            title={
              to === "yaml"
                ? "Swap is available for JSON ↔ XML"
                : "Swap input and output"
            }
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ⇄ Swap
          </button>

          <button
            type="button"
            onClick={handleConvert}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
            {loading ? "Converting..." : "Convert"}
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="grid flex-1 grid-cols-1 gap-5 p-6 lg:grid-cols-2">
        {/* Left Pane: Input */}
        <section className="flex min-h-[380px] flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="from-format"
                className="text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                From
              </label>
              <select
                id="from-format"
                value={from}
                onChange={(e) => {
                  const next = e.target.value;
                  setFrom(next);
                  if (next === "xml" && to === "xml") setTo("json");
                  if (next === "json" && to === "json") setTo("xml");
                }}
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-sm font-medium text-white outline-none focus:border-indigo-500"
              >
                <option value="json">JSON</option>
                <option value="xml">XML</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setInput();
                  setError("");
                }}
                className="rounded-md px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Sample
              </button>
              <button
                type="button"
                onClick={() => {
                  setInput("");
                  setError("");
                }}
                className="rounded-md px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Write ${from.toUpperCase()} here...`}
            spellCheck={false}
            className="flex-1 resize-none bg-slate-950/60 p-4 font-mono text-sm leading-relaxed text-slate-100 placeholder-slate-500 outline-none focus:bg-slate-950"
          />

          <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span>
              {lineCount(input)} lines &bull; {input?.length} chars
            </span>
            <span className="uppercase text-slate-500">{from}</span>
          </div>
        </section>

        {/* Right Pane: Output */}
        <section
          className={`flex min-h-[380px] flex-col overflow-hidden rounded-xl border bg-slate-900 shadow-sm ${
            error ? "border-rose-500/60" : "border-slate-800"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="to-format"
                className="text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                To
              </label>
              <select
                id="to-format"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-sm font-medium text-white outline-none focus:border-indigo-500"
              >
                <option value="xml">XML</option>
                <option value="json">JSON</option>
                <option value="yaml">YAML</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              {error ? (
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-300">
                  Error
                </span>
              ) : output ? (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                  Converted
                </span>
              ) : null}

              <button
                type="button"
                onClick={handleCopy}
                disabled={!output}
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <textarea
            value={error || output}
            readOnly
            placeholder="Converted output will appear here..."
            spellCheck={false}
            className={`flex-1 resize-none bg-slate-950/60 p-4 font-mono text-sm leading-relaxed placeholder-slate-500 outline-none ${
              error ? "text-rose-300" : "text-emerald-200"
            }`}
          />

          <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span>
              {lineCount(output)} lines &bull; {output.length} chars
            </span>
            <span className="uppercase text-slate-500">{to}</span>
          </div>
        </section>
      </main>
    </div>
  );
}