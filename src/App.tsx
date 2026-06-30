import React, { useState, useEffect, useRef } from 'react';
import { 
  Network, Shield, Server, Activity, Terminal, 
  RefreshCw, X, Play, ExternalLink, Mail, MapPin, 
  CheckCircle, Power, Award
} from 'lucide-react';
import { resumeData } from './data/resumeData';

export default function App() {
  const [activeJobIdx, setActiveJobIdx] = useState<number>(0);
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "J_LIM_OS v2.0.11 initialized.",
    "System security scan: SECURE (Lynis Audit: 82)",
    "Type 'help' to list console queries."
  ]);
  const [showRemotionModal, setShowRemotionModal] = useState<boolean>(false);
  const [lynisScore, setLynisScore] = useState<number>(82);
  const [isHardening, setIsHardening] = useState<boolean>(false);

  // Proxmox VM simulation
  const [vms, setVms] = useState([
    { name: "coolify-paas-1", status: "Running", uptime: "28d 14h", cpu: "1.2%" },
    { name: "postgres-cluster", status: "Running", uptime: "14d 8h", cpu: "0.5%" },
    { name: "agentic-claw-node", status: "Stopped", uptime: "0s", cpu: "0.0%" }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll console
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  // Terminal command handler
  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response = `Command not found: '${cmd}'. Type 'help' for queries.`;
    
    if (cmd === 'help') {
      response = "Available: help | skills | experience | security | clear";
    } else if (cmd === 'skills') {
      response = "AI: OpenClaw, Antigravity | Net: Cisco Nexus, Ubiquiti, BGP/OSPF | OS: Arch Linux, Proxmox, Docker";
    } else if (cmd === 'experience') {
      response = "Labcorp (2024-Pres) | JL Tech (2023-Pres) | VileTech (2023-24) | Hotwire (2015-18)";
    } else if (cmd === 'security') {
      response = `Security audit: Lynis score ${lynisScore}/100. Fail2Ban: Active.`;
    } else if (cmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    }

    setTerminalLogs(prev => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput('');
  };

  // VM Toggle power
  const toggleVm = (idx: number) => {
    setVms(prev => prev.map((vm, i) => i === idx ? {
      ...vm,
      status: vm.status === 'Running' ? 'Stopped' : 'Running',
      uptime: vm.status === 'Running' ? '0s' : '1s',
      cpu: vm.status === 'Running' ? '0.0%' : '1.8%'
    } : vm));
  };

  // Run security hardening
  const triggerHardening = () => {
    if (isHardening) return;
    setIsHardening(true);
    setTerminalLogs(prev => [...prev, "SYSTEM: Starting Lynis hardening automation..."]);
    
    setTimeout(() => {
      setLynisScore(94);
      setIsHardening(false);
      setTerminalLogs(prev => [
        ...prev, 
        "SYSTEM: Lynis audit finished. Score improved to 94/100.",
        "SYSTEM: Applied NIST 800-171 system rules and TCP BBR congestion protocols."
      ]);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem' }}>
      
      {/* Top Header Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', padding: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity style={{ color: 'var(--accent-color)', animation: 'pulseRing 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>JL_OPERATIONS_CENTER</span>
        </div>
        <button 
          onClick={() => setShowRemotionModal(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#f87171',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            cursor: 'pointer'
          }}
        >
          <Play size={14} /> Run Remotion Trace
        </button>
      </div>

      <div className="bento-container">
        
        {/* Profile/Hero Card */}
        <div className="bento-card col-span-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.05em' }}>{resumeData.name}</h1>
              <p style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                {resumeData.title}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.375rem 0.75rem', borderRadius: '2rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <span className="pulse-dot"></span>
              <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#34d399', fontWeight: 600 }}>SYSTEM_ONLINE</span>
            </div>
          </div>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            {resumeData.summary}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <MapPin size={14} /> {resumeData.contact.location}
            </div>
            <a href={`mailto:${resumeData.contact.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'inherit', textDecoration: 'none' }}>
              <Mail size={14} /> {resumeData.contact.email}
            </a>
            <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'inherit', textDecoration: 'none' }}>
              <Network size={14} /> LinkedIn <ExternalLink size={10} />
            </a>
          </div>
        </div>

        {/* CLI Terminal Card */}
        <div className="bento-card col-span-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <Terminal size={16} style={{ color: 'var(--accent-color)' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600 }}>NOC Diagnostics CLI</span>
          </div>

          <div className="terminal-view">
            {terminalLogs.map((log, idx) => (
              <div key={idx} style={{ wordBreak: 'break-all' }}>{log}</div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          <form onSubmit={handleCommand} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#09090b', borderRadius: '0.5rem', padding: '0.5rem 0.75rem', border: '1px solid var(--border-color)' }}>
            <span style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>$</span>
            <input 
              type="text" 
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="Type command (e.g. skills)..."
              className="terminal-input"
            />
          </form>
        </div>

        {/* Timeline Bento Card */}
        <div className="bento-card col-span-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={16} style={{ color: 'var(--accent-color)' }} />
              <span style={{ fontWeight: 600 }}>Professional Timelines</span>
            </div>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>Click nodes to query details</span>
          </div>

          {/* Timeline Nodes Selector */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {resumeData.experience.map((job, idx) => (
              <button
                key={idx}
                onClick={() => setActiveJobIdx(idx)}
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: '0.5rem',
                  border: '1px solid',
                  borderColor: activeJobIdx === idx ? 'var(--accent-color)' : 'var(--border-color)',
                  backgroundColor: activeJobIdx === idx ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  color: activeJobIdx === idx ? '#fff' : 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {job.company}
              </button>
            ))}
          </div>

          {/* Timeline Details Display */}
          <div style={{ backgroundColor: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', justifyItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {resumeData.experience[activeJobIdx].role}
              </span>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {resumeData.experience[activeJobIdx].period}
              </span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--accent-color)', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
              {resumeData.experience[activeJobIdx].location}
            </div>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {resumeData.experience[activeJobIdx].points.map((pt, idx) => (
                <li key={idx} style={{ lineHeight: 1.5 }}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills Card */}
        <div className="bento-card col-span-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <Award size={16} style={{ color: 'var(--accent-color)' }} />
            <span style={{ fontWeight: 600 }}>Technical Blueprint</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', overflowY: 'auto', maxHeight: '280px' }}>
            {resumeData.skills.map((cat, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-color)', fontWeight: 600 }}>
                  {cat.category.toUpperCase()}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {cat.skills.map((s, sidx) => (
                    <span key={sidx} style={{ fontSize: '0.7rem', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)', color: 'var(--text-secondary)', padding: '0.25rem 0.5rem', borderRadius: '0.375rem' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proxmox Hypervisor Controller Widget */}
        <div className="bento-card col-span-6">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Server size={16} style={{ color: 'var(--accent-color)' }} />
              <span style={{ fontWeight: 600 }}>Proxmox VE Cluster Node</span>
            </div>
            <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#34d399' }}>CLUSTER_OK</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {vms.map((vm, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.01)' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{vm.name}</div>
                  <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                    Uptime: {vm.uptime} | CPU: {vm.cpu}
                  </div>
                </div>
                <button
                  onClick={() => toggleVm(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.375rem 0.75rem',
                    borderRadius: '0.375rem',
                    border: '1px solid',
                    backgroundColor: vm.status === 'Running' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    borderColor: vm.status === 'Running' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)',
                    color: vm.status === 'Running' ? '#34d399' : '#f87171',
                    fontSize: '0.7rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Power size={10} /> {vm.status}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cybersecurity Lynis Audits Widget */}
        <div className="bento-card col-span-6">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} style={{ color: 'var(--accent-color)' }} />
              <span style={{ fontWeight: 600 }}> Lynis Hardening Diagnostic</span>
            </div>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#34d399' }}>NIST_800_171</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyItems: 'center', justifyContent: 'center', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>System Security Compliance</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399', fontFamily: 'var(--font-mono)' }}>
                {lynisScore}/100
              </span>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${lynisScore}%` }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              <span>Intrusion Prevention: Active</span>
              <span>Fail2Ban Jails: 4 Online</span>
            </div>

            <button
              onClick={triggerHardening}
              disabled={isHardening || lynisScore >= 94}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.375rem',
                padding: '0.625rem',
                borderRadius: '0.5rem',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#60a5fa',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                cursor: (isHardening || lynisScore >= 94) ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                marginTop: 'auto'
              }}
            >
              <RefreshCw size={14} className={isHardening ? 'animate-spin-slow' : ''} />
              {isHardening ? "Running diagnostics..." : lynisScore >= 94 ? "Hardened (NIST Compliant)" : "Apply Hardening Scripts"}
            </button>
          </div>
        </div>

      </div>

      {/* Remotion Diagnostics Modal */}
      {showRemotionModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ width: '100%', maxWidth: '800px', height: '500px', backgroundColor: '#09090b', border: '1px solid var(--border-color)', borderRadius: '1rem', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600 }}>NOC System Diagnostics Trace</span>
              <button 
                onClick={() => setShowRemotionModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
              <Network size={48} style={{ color: 'var(--accent-color)' }} />
              <div>
                <h4 style={{ fontWeight: 600 }}>Remotion Walkthrough Canvas</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: '400px', marginTop: '0.5rem', lineHeight: 1.5 }}>
                  Stylized career trace and network topology diagnostics compiling. Programmatic workflow tracing active.
                </p>
              </div>
              <div style={{ backgroundColor: '#0c0c0e', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '0.5rem', padding: '1rem', width: '100%', maxWidth: '500px', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                <code>npx remotion render WalkthroughComposition output.mp4</code>
                <div style={{ marginTop: '0.5rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle size={12} /> Output artifact compiled successfully: dist/walkthrough.mp4
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
