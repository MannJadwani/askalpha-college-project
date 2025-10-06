import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { notifyError } from "../utils/notify";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const AskAlpha = () => {
  const { backendUrl, isLoggedin } = useContext(AppContext);
  const [stock, setStock] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const applySelection = (report) => {
    if (!report) return;
    setSelectedId(report._id);
    setAnalysis(report.analysis || "");
    setSources(report.sources || []);
  };

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/report/history", {
        withCredentials: true,
      });
      if (data.success) {
        setHistory(data.reports);
        if (!selectedId && data.reports && data.reports.length > 0) {
          applySelection(data.reports[0]);
        } else if (selectedId) {
          const current = data.reports.find((r) => r._id === selectedId);
          current && applySelection(current);
        }
      }
    } catch (error) {
      // optional toast for history errors
    }
  };

  useEffect(() => {
    isLoggedin && fetchHistory();
  }, [isLoggedin]);

  const submit = async (e) => {
    e.preventDefault();
    if (!stock.trim()) return notifyError("Enter a stock symbol or name");
    try {
      setLoading(true);
      setAnalysis("");
      setSources([]);
      const { data } = await axios.post(
        backendUrl + "/api/report/analyze",
        { stock: stock.trim() },
        { withCredentials: true }
      );
      if (data.success) {
        setStock("");
        // Optimistically prepend and select
        setHistory((prev) => [data.report, ...prev]);
        applySelection(data.report);
      } else {
        notifyError(data.message);
      }
    } catch (error) {
      notifyError(error.message, error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-[url('/bg_img.png')] bg-cover bg-center">
      <Navbar />
      <div className="w-full max-w-6xl mt-32 px-6 sm:px-8">
        <h1 className="text-2xl font-semibold mb-3 text-white drop-shadow">AskAlpha</h1>
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden sm:block w-64 p-4 rounded-xl bg-white/80 backdrop-blur shadow h-[70vh] overflow-y-auto">
            <div className="text-sm font-medium mb-3">Reports</div>
            {history.length === 0 ? (
              <p className="text-sm text-gray-600">No reports yet.</p>
            ) : (
              <ul className="space-y-2">
                {history.map((r) => {
                  const active = r._id === selectedId;
                  return (
                    <li key={r._id}>
                      <button
                        onClick={() => applySelection(r)}
                        className={`${active ? "bg-indigo-100 border-indigo-300" : "bg-white"} w-full text-left p-2 rounded-md border hover:bg-gray-50`}
                        title={new Date(r.createdAt).toLocaleString()}
                      >
                        <div className="text-xs text-gray-500 truncate">{new Date(r.createdAt).toLocaleString()}</div>
                        <div className="text-sm font-medium truncate">{r.stock}</div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>

          {/* Main panel */}
          <div className="flex-1 p-6 sm:p-8 rounded-xl bg-white/80 backdrop-blur shadow">
            <p className="text-sm text-gray-600 mb-6">
              Enter a stock symbol or name to generate a concise analysis using Gemini.
            </p>

            <form onSubmit={submit} className="flex gap-3 mb-6">
              <input
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none"
                placeholder="e.g., AAPL or Apple"
              />
              <button
                disabled={loading}
                className="px-5 py-2 rounded-md bg-indigo-600 text-white disabled:opacity-60"
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
            </form>

            {analysis ? (
              <div className="p-4 rounded-md bg-white border">
                <h2 className="font-medium mb-2">Result</h2>
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{analysis}</ReactMarkdown>
                </div>
                {sources && sources.length > 0 && (
                  <div className="mt-3">
                    <div className="text-xs text-gray-500 mb-1">Sources</div>
                    <ul className="list-disc ml-5 text-sm">
                      {sources.map((s, i) => (
                        <li key={i}>
                          <a className="text-indigo-600 hover:underline" href={s.uri} target="_blank" rel="noreferrer">
                            {s.title || s.uri}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-sm text-gray-600">No report selected.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AskAlpha;


