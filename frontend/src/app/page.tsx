"use client";

import React, { useState, useEffect } from "react";

interface HealthStatus {
  status: string;
  service: string;
  database: string;
}

interface GraphNode {
  id: string;
  label: string;
  group: string;
}

interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export default function Home() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch health status
        const healthRes = await fetch("http://localhost:8000/api/health");
        if (!healthRes.ok) throw new Error("Failed to reach API server");
        const healthData = await healthRes.json();
        setHealth(healthData);

        // Fetch graph data
        const graphRes = await fetch("http://localhost:8000/api/knowledge-graph");
        if (!graphRes.ok) throw new Error("Failed to fetch graph data");
        const graphVal = await graphRes.json();
        setGraphData(graphVal);
      } catch (err: any) {
        console.error(err);
        setError("Backend offline. Please start the FastAPI backend server (port 8000).");
        setHealth(null);
        setGraphData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [retryCount]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-indigo-900/10 blur-[120px]" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-violet-900/10 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 font-bold text-lg text-white">
              BM
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                BMAD METHOD
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-normal border border-indigo-500/20">
                  v6.8.0
                </span>
              </h1>
              <p className="text-xs text-slate-400 font-light">Breakthrough Method for Agile AI-Driven Development</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="https://github.com/bmad-code-org/bmad-method"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-white transition-colors duration-200"
            >
              GitHub Repo
            </a>
            <a
              href="https://docs.bmad-method.org"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-white transition-all duration-200"
            >
              Documentation
            </a>
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Left Column: Framework & Architecture Info */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* BMAD Status */}
          <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 backdrop-blur-sm shadow-xl flex flex-col gap-4">
            <h2 className="text-md font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />
              BMAD Module Status
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              The BMAD Method is successfully initialized in this project folder. Your developer workflows, templates, and agent skills are ready to go.
            </p>
            
            <div className="flex flex-col gap-2.5 mt-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-900 text-xs">
                <span className="text-slate-400 font-medium">BMM Core Skills</span>
                <span className="text-green-400 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Loaded (44)
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-900 text-xs">
                <span className="text-slate-400 font-medium">Directory Structure</span>
                <span className="text-indigo-400 font-semibold">Active</span>
              </div>
            </div>

            <div className="border-t border-slate-900/80 pt-4 flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Initialized Paths</span>
              <ul className="text-xs text-slate-400 flex flex-col gap-1.5 list-disc pl-4 font-mono">
                <li>_bmad/</li>
                <li>_bmad-output/planning-artifacts/</li>
                <li>docs/</li>
              </ul>
            </div>
          </div>

          {/* Backend Connection Card */}
          <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 backdrop-blur-sm shadow-xl flex flex-col gap-4">
            <h2 className="text-md font-bold text-white">Backend Connection</h2>
            
            {loading ? (
              <div className="flex flex-col items-center justify-center py-6 gap-3">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                <span className="text-xs text-slate-400 animate-pulse">Connecting to FastAPI...</span>
              </div>
            ) : health ? (
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-ping absolute" />
                  <div className="w-3 h-3 rounded-full bg-green-500 relative" />
                  <div>
                    <h3 className="text-sm font-semibold text-green-400">Connected</h3>
                    <p className="text-xs text-slate-400">FastAPI responding successfully</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-950/50 border border-slate-900 rounded-lg">
                    <span className="text-slate-500 block">Service Status</span>
                    <span className="text-white font-semibold capitalize mt-0.5 block">{health.status}</span>
                  </div>
                  <div className="p-2.5 bg-slate-950/50 border border-slate-900 rounded-lg">
                    <span className="text-slate-500 block">Database</span>
                    <span className="text-amber-400 font-semibold capitalize mt-0.5 block">{health.database}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 flex items-start gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-red-400">Disconnected</h3>
                    <p className="text-xs text-slate-400 leading-normal">{error}</p>
                  </div>
                </div>
                <button
                  onClick={() => setRetryCount((prev) => prev + 1)}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200"
                >
                  Retry Connection
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Columns: Knowledge Graph and Interactive Demo */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-6 backdrop-blur-sm shadow-xl flex-col flex-1 min-h-[450px] flex gap-6">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Active Knowledge Graph</h2>
              <p className="text-xs text-slate-400 mt-1">
                Visualizing project relationships fetched from standard FastAPI endpoints using Next.js & Tailwind CSS.
              </p>
            </div>

            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-indigo-500/10 border-t-indigo-500 animate-spin" />
                <span className="text-sm text-slate-400 animate-pulse">Loading active knowledge model...</span>
              </div>
            ) : graphData ? (
              <div className="flex-1 flex flex-col gap-6">
                {/* Visual Representation */}
                <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-900 flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 relative overflow-hidden">
                  {/* Decorative Link lines in background */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-around">
                    <div className="w-0.5 h-full bg-gradient-to-b from-indigo-500 to-transparent" />
                    <div className="w-0.5 h-full bg-gradient-to-b from-violet-500 to-transparent" />
                  </div>

                  {graphData.nodes.map((node) => (
                    <div
                      key={node.id}
                      className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col gap-3 items-center justify-center text-center shadow-lg relative group hover:border-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-sm flex items-center justify-center">
                        {node.id}
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-white tracking-tight">{node.label}</h3>
                        <span className="text-[10px] uppercase font-bold text-indigo-400 mt-1 block px-2 py-0.5 rounded-full bg-indigo-500/5 border border-indigo-500/10">
                          {node.group}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Graph Connections Description */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Model Relationships</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {graphData.edges.map((edge, index) => (
                      <div key={index} className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-xs flex items-center justify-between">
                        <span className="font-semibold text-white">{graphData.nodes.find(n => n.id === edge.source)?.label}</span>
                        <span className="text-[10px] text-slate-500 font-light border border-slate-850 px-1.5 py-0.5 rounded-md bg-slate-900/50">
                          {edge.label}
                        </span>
                        <span className="font-semibold text-white">{graphData.nodes.find(n => n.id === edge.target)?.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-slate-950/40 border border-slate-900 rounded-2xl gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-850 flex items-center justify-center text-lg text-slate-500">
                  ⚠️
                </div>
                <h3 className="text-sm font-semibold text-slate-300">Data Unavailable</h3>
                <p className="text-xs text-slate-500 max-w-sm">
                  The active knowledge model could not be fetched because the backend service is offline. Enable the backend to render the graph.
                </p>
              </div>
            )}
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900/80 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 BMAD Method Prototype Setup. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>OS: macOS</span>
            <span>Stack: FastAPI + Next.js 16 + Tailwind CSS v4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
