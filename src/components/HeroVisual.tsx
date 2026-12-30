import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

interface TerminalTab {
  id: 'whoami' | 'stack' | 'focus';
  label: string;
  command: string;
  lines: { key: string; value: string; accent?: boolean }[];
}

const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'whoami',
    label: 'whoami',
    command: '$ whoami --profile',
    lines: [
      { key: 'name', value: 'Dayanandan Murugesan' },
      { key: 'degree', value: 'B.E. CSE (1st Year)' },
      { key: 'campus', value: 'KIT Coimbatore' },
      { key: 'base', value: 'Namakkal, Tamil Nadu' },
      { key: 'motto', value: '"Code. Create. Innovate. Secure."', accent: true },
    ],
  },
  {
    id: 'stack',
    label: 'stack',
    command: '$ cat skills.json',
    lines: [
      { key: 'languages', value: '["Python", "C++"]' },
      { key: 'frontend', value: '["HTML5", "CSS3", "JavaScript"]' },
      { key: 'backend', value: '["Python Flask"]' },
      { key: 'tools', value: '["VS Code", "GitHub", "Netlify"]' },
      { key: 'status', value: '"always learning"', accent: true },
    ],
  },
  {
    id: 'focus',
    label: 'focus',
    command: '$ ls ./interests',
    lines: [
      { key: '01', value: 'Cybersecurity & Web Safety', accent: true },
      { key: '02', value: 'Software & Web Development' },
      { key: '03', value: 'Artificial Intelligence' },
      { key: '04', value: 'Blockchain Identity Concepts' },
      { key: '05', value: 'Hackathons & Prototyping' },
    ],
  },
];

export function HeroVisual() {
  const [activeTab, setActiveTab] = useState<'whoami' | 'stack' | 'focus'>('whoami');
  const currentTab = TERMINAL_TABS.find((t) => t.id === activeTab) ?? TERMINAL_TABS[0];

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center justify-center">
      {/* Interactive minimal terminal card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel w-full rounded-[28px] p-5 sm:p-6"
      >
        {/* Terminal top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
            <span className="ml-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Terminal className="h-3 w-3 text-cyan-400" />
              dayanandan.sh
            </span>
          </div>

          <div className="flex items-center gap-1">
            {TERMINAL_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                  activeTab === tab.id
                    ? 'liquid-chip border-cyan-200/40 bg-white/15 text-cyan-200'
                    : 'border border-transparent text-slate-300/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal content */}
        <div className="font-mono text-xs leading-relaxed sm:text-[13px]">
          <p className="mb-2.5 text-cyan-300">
            {currentTab.command}
            <span className="animate-cursor ml-1 inline-block h-3.5 w-1.5 bg-cyan-400 align-middle" />
          </p>
          <div className="space-y-1.5">
            {currentTab.lines.map((line) => (
              <div key={line.key} className="flex gap-3">
                <span className="w-20 shrink-0 text-slate-500">{line.key}:</span>
                <span className={line.accent ? 'text-cyan-300' : 'text-slate-200'}>
                  {line.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
