
import { useState } from "react";

const API_URL = "http://localhost:3000/convert";

const formats = ["json", "xml", "yaml", "toon"];

const contentTypes = {
  json: "application/json",
  xml: "application/xml",
  yaml: "text/yaml",
  toon: "text/toon",
};

export default function App() {
  const [from, setFrom] = useState("json");
  const [to, setTo] = useState("xml");
  const [input, setInput] = useState("");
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
      // Prepare the request body
      let requestBody = input;

      if (from === "json") {
        requestBody = JSON.stringify(JSON.parse(input));
      }

      // from and to are query parameters
      const params = new URLSearchParams({ from, to });
      const url = `${API_URL}?${params.toString()}`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": contentTypes[from],
        },
        body: requestBody,
      });

      const text = await res.text();

      if (!res.ok) {
        let message = text;

        try {
          const errorData = JSON.parse(text);
          message = errorData.error || text;
        } catch {
          // Keep original error text
        }

        throw new Error(message || `Request failed: ${res.status}`);
      }

      // Format JSON output
      if (to === "json") {
        setOutput(JSON.stringify(JSON.parse(text), null, 2));
      } else {
        setOutput(text);
      }

    } catch (err) {
      setError(
          err instanceof Error ? err.message : "Conversion failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    if (loading) return;

    const previousFrom = from;

    setFrom(to);
    setTo(previousFrom);

    if (output && !error) {
      setInput(output);
      setOutput("");
      setError("");
    }
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Unable to copy output.");
    }
  };

  const handleSample = () => {
    const samples = {
      json: `[
  {
    "firstName": "Oussama",
    "lastName": "Ouachou"
  },
  {
    "firstName": "Ahmed",
    "lastName": "Sefrioui"
  }
]`,
      xml: `<students>
  <student>
    <firstName>Oussama</firstName>
    <lastName>Ouachou</lastName>
  </student>
  <student>
    <firstName>Ahmed</firstName>
    <lastName>Sefrioui</lastName>
  </student>
</students>`,
      yaml: `students:
  - firstName: Oussama
    lastName: Ouachou
  - firstName: Ahmed
    lastName: Sefrioui`,
      toon: `students[2]{firstName,lastName}:
  Oussama,Ouachou
  Ahmed,Sefrioui`,
    };

    setInput(samples[from]);
    setOutput("");
    setError("");
  };

  const lineCount = (text) =>
      text ? text.split("\n").length : 0;

  return (
      <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/80 px-6 py-4">
          <div>
            <h1 className="text-lg font-semibold text-white">
              Data Exchange Converter
            </h1>
            <p className="text-xs text-slate-400">
              JSON, XML, YAML and TOON
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
                type="button"
                onClick={handleSwap}
                disabled={loading}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700 disabled:opacity-40"
            >
              ⇄ Swap
            </button>

            <button
                type="button"
                onClick={handleConvert}
                disabled={loading}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-500 disabled:opacity-60"
            >
              {loading ? "Converting..." : "Convert"}
            </button>
          </div>
        </header>

        {/* Workspace */}
        <main className="grid flex-1 grid-cols-1 gap-5 p-6 lg:grid-cols-2">

          {/* Input */}
          <section className="flex min-h-[380px] flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">

              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold uppercase text-slate-400">
                  From
                </label>

                <select
                    value={from}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      setOutput("");
                      setError("");
                    }}
                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white"
                >
                  {formats.map((format) => (
                      <option key={format} value={format}>
                        {format.toUpperCase()}
                      </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <button
                    onClick={handleSample}
                    className="rounded-md px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Sample
                </button>

                <button
                    onClick={() => {
                      setInput("");
                      setOutput("");
                      setError("");
                    }}
                    className="rounded-md px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Clear
                </button>
              </div>
            </div>

            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    handleConvert();
                  }
                }}
                placeholder={`Write ${from.toUpperCase()} here...`}
                spellCheck={false}
                className="min-h-[300px] flex-1 resize-none bg-slate-950/60 p-4 font-mono text-sm leading-relaxed text-slate-100 outline-none"
            />

            <div className="flex justify-between border-t border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span>
              {lineCount(input)} lines • {input.length} chars
            </span>
              <span className="uppercase">{from}</span>
            </div>
          </section>

          {/* Output */}
          <section
              className={`flex min-h-[380px] flex-col overflow-hidden rounded-xl border bg-slate-900 ${
                  error ? "border-rose-500/60" : "border-slate-800"
              }`}
          >

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">

              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold uppercase text-slate-400">
                  To
                </label>

                <select
                    value={to}
                    onChange={(e) => {
                      setTo(e.target.value);
                      setOutput("");
                      setError("");
                    }}
                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white"
                >
                  {formats.map((format) => (
                      <option key={format} value={format}>
                        {format.toUpperCase()}
                      </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">

                {error ? (
                    <span className="text-xs text-rose-300">
                  Error
                </span>
                ) : output ? (
                    <span className="text-xs text-emerald-300">
                  Converted
                </span>
                ) : null}

                <button
                    onClick={handleCopy}
                    disabled={!output}
                    className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs hover:bg-slate-700 disabled:opacity-40"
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
                className={`min-h-[300px] flex-1 resize-none bg-slate-950/60 p-4 font-mono text-sm leading-relaxed outline-none ${
                    error ? "text-rose-300" : "text-emerald-200"
                }`}
            />

            <div className="flex justify-between border-t border-slate-800 px-4 py-2 text-xs text-slate-400">
            <span>
              {lineCount(output)} lines • {output.length} chars
            </span>
              <span className="uppercase">{to}</span>
            </div>
          </section>

        </main>
      </div>
  );
}
