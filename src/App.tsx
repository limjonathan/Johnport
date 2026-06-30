import React, { useState, useEffect } from 'react';
import { 
  Network, Cpu, Shield, Server, Activity, Terminal, 
  Settings, RefreshCw, X, Play, RotateCcw, CheckCircle 
} from 'lucide-react';
import { resumeData } from './data/resumeData';

// Types
type Theme = 'jltech' | 'labcorp' | 'viletech' | 'hotwire';

interface TopologyNode {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  x: number; // percentage
  y: number; // percentage
  category: string;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('jltech');
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [showRemotionModal, setShowRemotionModal] = useState<boolean>(false);

  // Simulator States
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS_INIT: Carrier gateway initialization starting...",
    "BGP: Peer 192.168.122.1 ESTABLISHED (AS 65001)",
    "OSPF: Loading database router entries..."
  ]);
  const [gpoPolicyList, setGpoPolicyList] = useState([
    { name: "Deploy Cisco Secure Agent", status: "Active" },
    { name: "Force BitLocker Encryption", status: "Pending" },
    { name: "Restrict USB Mass Storage", status: "Active" }
  ]);
  const [vmStates, setVmStates] = useState([
    { name: "k8s-agent-cluster", status: "Running", uptime: "14d 8h" },
    { name: "coolify-paas", status: "Running", uptime: "28d 14h" },
    { name: "postgres-db-1", status: "Stopped", uptime: "0s" }
  ]);
  const [lynisScore, setLynisScore] = useState(82);

  // Apply theme class to body
  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  // Adjust zoom & translate on node click
  const handleNodeClick = (node: TopologyNode) => {
    if (activeNode === node.id) {
      // Toggle off
      setActiveNode(null);
      setZoomLevel(1);
      setTranslate({ x: 0, y: 0 });
    } else {
      setActiveNode(node.id);
      setZoomLevel(1.5);
      // Calculate translation to center node
      // Canvas center is 50%, 50%
      const targetX = (50 - node.x) * 6; // multiplier to adjust screen translate
      const targetY = (50 - node.y) * 5;
      setTranslate({ x: targetX, y: targetY });

      // Automatically adjust theme to match role if selected
      if (node.id === 'networking') setTheme('hotwire');
      else if (node.id === 'systems') setTheme('labcorp');
      else if (node.id === 'devops') setTheme('viletech');
      else if (node.id === 'ai') setTheme('jltech');
    }
  };

  const resetViewport = () => {
    setActiveNode(null);
    setZoomLevel(1);
    setTranslate({ x: 0, y: 0 });
  };

  // Node Positions mapping
  const nodes: TopologyNode[] = [
    { id: 'ai', label: 'AI Agent Core', icon: Cpu, x: 50, y: 22, category: 'AI & Agentic Engineering' },
    { id: 'networking', label: 'Network Operations (NOC)', icon: Network, x: 25, y: 50, category: 'Networking & Carrier Hardware' },
    { id: 'devops', label: 'Virtualization & PaaS', icon: Server, x: 75, y: 50, category: 'Linux & Virtualization' },
    { id: 'systems', label: 'Clinical Systems Desk', icon: Settings, x: 38, y: 78, category: 'Systems & Security' },
    { id: 'security', label: 'Security Auditing & DMZ', icon: Shield, x: 62, y: 78, category: 'Systems & Security' }
  ];

  // Cable connections between nodes
  const connections = [
    { from: 'ai', to: 'networking' },
    { from: 'ai', to: 'devops' },
    { from: 'networking', to: 'systems' },
    { from: 'devops', to: 'security' },
    { from: 'systems', to: 'security' }
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden crt-flicker">
      <div className="grid-overlay" />

      {/* Top Floating Control Bar */}
      <header className="absolute top-4 left-4 right-4 z-40 flex flex-wrap items-center justify-between gap-4 p-4 glass-panel">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-[var(--node-active)] animate-pulse" />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">Jonathan Lim</h1>
            <p className="text-xs text-[var(--text-secondary)] font-mono">INFRASTRUCTURE PORTFOLIO v2.0</p>
          </div>
        </div>

        {/* Theme Switchers */}
        <div className="flex items-center gap-2">
          {(['jltech', 'labcorp', 'viletech', 'hotwire'] as Theme[]).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-300 ${
                theme === t 
                  ? 'bg-[var(--node-active)] border-[var(--node-active)] text-white shadow-[0_0_12px_var(--glow-color)]' 
                  : 'bg-[var(--node-bg)] border-[var(--node-border)] text-[var(--text-secondary)] hover:border-[var(--node-active)]'
              }`}
            >
              {t === 'jltech' && 'JL Agentic'}
              {t === 'labcorp' && 'Labcorp'}
              {t === 'viletech' && 'VileTech'}
              {t === 'hotwire' && 'Hotwire NOC'}
            </button>
          ))}
          
          <button 
            onClick={() => setShowRemotionModal(true)}
            className="ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600/30 transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            Remotion Trace
          </button>
        </div>
      </header>

      {/* Interactive Topology SVG Canvas Wrapper */}
      <main 
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{
          perspective: '1000px'
        }}
      >
        <div
          className="relative w-[1000px] h-[600px] transition-transform duration-1000 ease-out"
          style={{
            transform: `scale(${zoomLevel}) translate(${translate.x}px, ${translate.y}px)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Cable Vectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <defs>
              <linearGradient id="cableGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--node-active)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--packet-color)" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {connections.map((conn, idx) => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              // Convert percentage coordinate bounds to SVG pixels
              const x1 = (fromNode.x / 100) * 1000;
              const y1 = (fromNode.y / 100) * 600;
              const x2 = (toNode.x / 100) * 1000;
              const y2 = (toNode.y / 100) * 600;

              return (
                <g key={idx}>
                  {/* Background Cable */}
                  <line 
                    x1={x1} y1={y1} x2={x2} y2={y2} 
                    stroke="var(--cable-color)" 
                    strokeWidth="3" 
                  />
                  {/* Animating Packets */}
                  <line 
                    x1={x1} y1={y1} x2={x2} y2={y2} 
                    stroke="url(#cableGrad)" 
                    strokeWidth="3" 
                    className="animated-cable"
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive Nodes */}
          {nodes.map((node) => {
            const Icon = node.icon;
            const isSelected = activeNode === node.id;
            const xPos = (node.x / 100) * 1000;
            const yPos = (node.y / 100) * 600;

            return (
              <div
                key={node.id}
                onClick={() => handleNodeClick(node)}
                className="absolute z-20 flex flex-col items-center justify-center cursor-pointer transition-all duration-500"
                style={{
                  left: `${xPos}px`,
                  top: `${yPos}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Node Ring Indicator */}
                <div 
                  className={`relative flex items-center justify-center w-16 h-16 rounded-full border-2 transition-all duration-300 ${
                    isSelected 
                      ? 'bg-[var(--node-active)] border-[var(--node-active)] shadow-[0_0_24px_var(--glow-color)] text-white scale-110' 
                      : 'bg-[var(--node-bg)] border-[var(--node-border)] text-[var(--text-primary)] hover:border-[var(--node-active)] hover:scale-105'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                  <div className="absolute inset-[-6px] rounded-full border border-dashed border-[var(--node-border)] node-pulse" />
                </div>
                {/* Node Title Label */}
                <div className="mt-2 px-3 py-1 rounded bg-black/60 border border-zinc-800 text-[11px] font-mono text-[var(--text-primary)] whitespace-nowrap shadow-md">
                  {node.label}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Floating View Reset Control */}
      {activeNode && (
        <button
          onClick={resetViewport}
          className="absolute bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono glass-panel text-[var(--text-primary)] hover:border-[var(--node-active)] transition-all"
        >
          <RotateCcw className="w-4 h-4 animate-spin-slow" />
          Reset Viewport
        </button>
      )}

      {/* Node Sidebar Info Panel */}
      <div 
        className={`absolute top-24 bottom-6 right-6 w-[450px] z-35 glass-panel p-6 flex flex-col gap-6 overflow-y-auto transition-transform duration-700 ease-out ${
          activeNode ? 'translate-x-0' : 'translate-x-[500px]'
        }`}
      >
        {activeNode && (() => {
          const selectedNode = nodes.find(n => n.id === activeNode);
          if (!selectedNode) return null;

          const categorySkills = resumeData.skills.find(s => s.category === selectedNode.category);

          // Get matching job detail from timeline matching this node type
          let jobDetail = resumeData.experience[0]; // fallback
          if (selectedNode.id === 'networking') {
            jobDetail = resumeData.experience.find(e => e.company.includes("HOTWIRE")) || jobDetail;
          } else if (selectedNode.id === 'systems') {
            jobDetail = resumeData.experience.find(e => e.company.includes("LABCORP")) || jobDetail;
          } else if (selectedNode.id === 'devops') {
            jobDetail = resumeData.experience.find(e => e.company.includes("VILETECH")) || jobDetail;
          } else if (selectedNode.id === 'ai' || selectedNode.id === 'security') {
            jobDetail = resumeData.experience.find(e => e.company.includes("JL TECH")) || jobDetail;
          }

          return (
            <>
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[var(--node-active)] uppercase">{selectedNode.category}</span>
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mt-1">{selectedNode.label}</h2>
                </div>
                <button 
                  onClick={resetViewport} 
                  className="p-1 rounded hover:bg-zinc-800 text-[var(--text-secondary)] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Skills pills */}
              <div className="flex flex-wrap gap-1.5">
                {categorySkills?.skills.map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 rounded bg-[var(--node-bg)] border border-[var(--node-border)] text-xs font-mono text-[var(--text-primary)]">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Career Info */}
              <div className="flex flex-col gap-2 border-t border-[var(--node-border)] pt-4">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                  <span>{jobDetail.company}</span>
                  <span>{jobDetail.period}</span>
                </div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">{jobDetail.role}</div>
                <ul className="text-xs leading-relaxed text-[var(--text-secondary)] flex flex-col gap-2 list-disc pl-4 mt-2">
                  {jobDetail.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>

              {/* INTERACTIVE TELEMETRY SIMULATOR */}
              <div className="border-t border-[var(--node-border)] pt-4 flex flex-col gap-3">
                <h3 className="text-xs font-mono tracking-wider text-[var(--text-primary)] uppercase flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[var(--node-active)]" />
                  Telemetry Diagnostics
                </h3>

                {/* Hotwire NOC Simulator */}
                {selectedNode.id === 'networking' && (
                  <div className="bg-black border border-zinc-800 rounded-lg p-3 font-mono text-[11px] text-[#34d399] flex flex-col gap-1.5 h-48 overflow-y-auto">
                    {terminalLogs.map((log, idx) => (
                      <div key={idx} className="whitespace-pre-wrap">{log}</div>
                    ))}
                    <button
                      onClick={() => {
                        const alerts = [
                          "ALERT: DOCSIS Gateway Link Degradation detected on modem HTR-9821.",
                          "ONT_STATUS: Adtran XGS-PON Node 14 RX signal: -24.2 dBm (Optimal).",
                          "BGP: Route redistribution updated - 14 prefixes updated.",
                          "SIP: AudioCodes Voice Gateway channel allocation: 8/24 in use."
                        ];
                        const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
                        setTerminalLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${randomAlert}`]);
                      }}
                      className="mt-auto self-start px-2 py-1 rounded bg-[#10b981]/20 border border-[#10b981]/40 text-xs text-[#6ee7b7] hover:bg-[#10b981]/30 transition-all"
                    >
                      + Trigger Device Telemetry Audit
                    </button>
                  </div>
                )}

                {/* Labcorp Systems Active Directory GPO Simulator */}
                {selectedNode.id === 'systems' && (
                  <div className="bg-black/40 border border-zinc-800 rounded-lg p-3 font-mono text-xs flex flex-col gap-2">
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase">Active Directory DS Group Policies</div>
                    <div className="flex flex-col gap-1.5">
                      {gpoPolicyList.map((gpo, idx) => (
                        <div key={idx} className="flex items-center justify-between border-b border-zinc-800/40 pb-1.5">
                          <span className="text-[var(--text-primary)]">{gpo.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${gpo.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>{gpo.status}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        setGpoPolicyList(prev => prev.map(p => ({ ...p, status: 'Active' })));
                      }}
                      className="mt-2 self-start flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--node-active)]/20 border border-[var(--node-active)]/40 text-xs text-[var(--text-primary)] hover:bg-[var(--node-active)]/30 transition"
                    >
                      <RefreshCw className="w-3 h-3 animate-spin-slow" />
                      Enforce gpupdate /force
                    </button>
                  </div>
                )}

                {/* Systems VM / Proxmox Simulator */}
                {selectedNode.id === 'devops' && (
                  <div className="bg-black/30 border border-zinc-800 rounded-lg p-3 font-mono text-xs flex flex-col gap-2">
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase">Proxmox VE Node Virtualization</div>
                    <div className="flex flex-col gap-2">
                      {vmStates.map((vm, idx) => (
                        <div key={idx} className="flex items-center justify-between border-b border-zinc-800/40 pb-1">
                          <div>
                            <div className="text-[var(--text-primary)]">{vm.name}</div>
                            <div className="text-[9px] text-[var(--text-secondary)]">uptime: {vm.uptime}</div>
                          </div>
                          <button
                            onClick={() => {
                              setVmStates(prev => prev.map((v, i) => i === idx ? {
                                ...v,
                                status: v.status === 'Running' ? 'Stopped' : 'Running',
                                uptime: v.status === 'Running' ? '0s' : '1s'
                              } : v));
                            }}
                            className={`text-[10px] px-2 py-0.5 rounded transition ${vm.status === 'Running' ? 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/30' : 'bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-500/30'}`}
                          >
                            {vm.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Lynis Auditing Score Simulator */}
                {selectedNode.id === 'security' && (
                  <div className="bg-black/40 border border-zinc-800 rounded-lg p-3 font-mono text-xs flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-[var(--text-secondary)] uppercase">Lynis Hardening Metric</span>
                      <span className="text-emerald-400 font-bold">{lynisScore}/100</span>
                    </div>
                    {/* Visual Bar */}
                    <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${lynisScore}%` }} />
                    </div>
                    {/* Fail2Ban list */}
                    <div className="text-[9px] text-[var(--text-secondary)] uppercase mt-2">Active Fail2Ban Jails</div>
                    <div className="flex items-center justify-between bg-black/60 border border-zinc-900 rounded p-1.5 text-[10px] text-red-400">
                      <span>IP: 198.51.100.42</span>
                      <span className="bg-red-950 px-1 rounded border border-red-900">BANNED (24h)</span>
                    </div>
                    <button
                      onClick={() => {
                        setLynisScore(94);
                      }}
                      className="mt-1 self-start px-2 py-1 rounded bg-[#10b981]/20 border border-[#10b981]/40 text-[10px] text-[#6ee7b7] hover:bg-[#10b981]/30 transition"
                    >
                      + Apply NIST 800-171 hardening policy
                    </button>
                  </div>
                )}

                {/* AI Agent log simulator */}
                {selectedNode.id === 'ai' && (
                  <div className="bg-black border border-zinc-800 rounded-lg p-3 font-mono text-[10px] text-blue-400 flex flex-col gap-1.5 h-44 overflow-y-auto">
                    <div>[Antigravity] Autonomous AI Core active.</div>
                    <div>[OpenClaw] Loading orchestration workflow...</div>
                    <div>[RAG] Querying vector db for codebase analysis...</div>
                    <div className="text-emerald-400">[Agentic] Task: 'Deploy system updates' completed successfully.</div>
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </div>

      {/* Remotion Diagnostics Player Modal */}
      {showRemotionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center">
          <div className="w-[850px] h-[550px] bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl animate__animated animate__fadeInUp">
            {/* Header */}
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-red-500 animate-pulse" />
                <span className="font-mono text-sm text-zinc-100">NOC SYSTEM ARCHITECTURE WALKTHROUGH</span>
              </div>
              <button 
                onClick={() => setShowRemotionModal(false)}
                className="p-1 rounded hover:bg-zinc-850 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Remotion video content placeholder */}
            <div className="flex-1 bg-black flex flex-col items-center justify-center p-8 text-center gap-4">
              <Cpu className="w-16 h-16 text-zinc-700 animate-spin-slow" />
              <div>
                <h4 className="text-zinc-100 font-bold">Remotion Walkthrough Canvas</h4>
                <p className="text-xs text-zinc-400 max-w-[400px] mt-1 font-mono">
                  Programmatic layout tracing active. System packets traveling along BGP nodes to hypervisor virtualization cluster.
                </p>
              </div>
              <div className="w-full max-w-[500px] bg-zinc-900 border border-zinc-800 rounded-lg p-4 font-mono text-[10px] text-zinc-400 text-left">
                <code>
                  npx remotion render WalkthroughComposition output.mp4
                </code>
                <div className="mt-2 text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Output artifact rendered successfully: dist/walkthrough.mp4
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
