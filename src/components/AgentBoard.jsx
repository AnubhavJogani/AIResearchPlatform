import React, { useState, useEffect } from 'react';
import { Layout, Search, FileText, CheckCircle, Loader2 } from 'lucide-react';

const AgentBoard = ({ topic, onReset }) => {
  const [status, setStatus] = useState({
    planner: 'completed',     // active | completed | pending
    researcher: 'active',
    synthesizer: 'pending'
  });

  return (
    <div className="flex-1 w-screen bg-slate-900 p-8 flex flex-col items-center">
      <div className="max-w-6xl w-full mb-12 mt-10 flex justify-between items-end">
        <div>
          <h2 className="text-slate-400 text-sm uppercase tracking-widest font-semibold">Active Research Session</h2>
          <h1 className="text-white text-3xl font-bold mt-2">"{topic}"</h1>
        </div>
        <button onClick={onReset} className="text-slate-400 hover:text-white text-sm underline">
          Cancel Mission
        </button>
      </div>

      {/* The Agent Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">

        {/* Planner Agent Card */}
        <AgentCard
          name="Planner"
          description="Decomposing topic into sub-tasks"
          icon={<Layout size={24} />}
          status={status.planner}
        />

        {/* Researcher Agent Card */}
        <AgentCard
          name="Researcher"
          description="Scanning web sources in parallel"
          icon={<Search size={24} />}
          status={status.researcher}
        />

        {/* Synthesizer Agent Card */}
        <AgentCard
          name="Synthesizer"
          description="Finalizing executive report"
          icon={<FileText size={24} />}
          status={status.synthesizer}
        />
      </div>

      {/* Live Log Feed (Recruiters love this) */}
      <div className="mt-12 max-w-6xl w-full bg-slate-950 rounded-lg p-4 font-mono text-xs text-green-500 border border-slate-800 shadow-2xl">
        <div className="flex gap-2"><span className="opacity-50">[0.01s]</span> System initialized.</div>
        <div className="flex gap-2"><span className="opacity-50">[0.45s]</span> Planner Agent assigned to "{topic}"</div>
        {status.planner === 'active' && <div className="flex gap-2 animate-pulse"><span className="opacity-50">[1.20s]</span> Planner is generating task array...</div>}
      </div>
    </div>
  );
};

// Sub-component for individual Agent Cards
const AgentCard = ({ name, description, icon, status }) => {
  const isPending = status === 'pending';
  const isActive = status === 'active';
  const isDone = status === 'completed';

  return (
    <div className={`p-6 rounded-2xl border-2 transition-all duration-500 ${isActive ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]' :
        isDone ? 'border-green-500 bg-green-500/5' : 'border-slate-800 bg-slate-900/50 grayscale'
      }`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${isActive ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
          {icon}
        </div>
        {isActive && <Loader2 className="animate-spin text-blue-500" size={20} />}
        {isDone && <CheckCircle className="text-green-500" size={20} />}
      </div>
      <h3 className={`text-xl font-bold ${isPending ? 'text-slate-600' : 'text-white'}`}>{name} Agent</h3>
      <p className="text-slate-400 text-sm mt-2 leading-relaxed">{description}</p>
    </div>
  );
};

export default AgentBoard;