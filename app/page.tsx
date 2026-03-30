'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are a spacecraft thermal management engineer. Generate a comprehensive thermal management system design report based on the user's input. Cover:
1. Thermal environment analysis (solar radiation, deep space cold, onboard heat sources)
2. Heat acquisition and rejection methods (radiators, heat pipes, loop heat pipes)
3. Active vs passive thermal control
4. Material selection and coatings (OSR, MLI, white paints)
5. Temperature ranges for critical components
6. Redundancy and fault tolerance
7. Mass budget estimate
Format as a detailed technical markdown report.`;

export default function SpacecraftThermalPage() {
  const [orbit, setOrbit] = useState('');
  const [mission, setMission] = useState('leo');
  const [powerSystem, setPowerSystem] = useState('solar');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!orbit.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive spacecraft thermal management system design report.\n\nOrbit / Mission Environment: ${orbit}\nMission Duration: ${mission}\nPower System: ${powerSystem}\n\nProvide detailed thermal analysis and engineering specifications.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🔥</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
              Spacecraft Thermal Management System Designer
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered thermal control system design for spacecraft, satellites, and space probes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-yellow-300 uppercase tracking-wider mb-1.5">
                Orbit / Thermal Environment
              </label>
              <input
                type="text"
                value={orbit}
                onChange={e => setOrbit(e.target.value)}
                placeholder="e.g. GEO, LEO, Lunar orbit, Mars transfer"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-yellow-300 uppercase tracking-wider mb-1.5">
                Mission Duration
              </label>
              <select
                value={mission}
                onChange={e => setMission(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              >
                <option value="leo">LEO (Low Earth Orbit) — 1-5 years</option>
                <option value="geo">GEO (Geostationary) — 15+ years</option>
                <option value="lunar">Lunar Orbit / Surface — 1-5 years</option>
                <option value="mars">Mars Mission / Surface — 2-3 years round trip</option>
                <option value="interplanetary">Interplanetary (Deep Space) — 5-15 years</option>
                <option value="outer">Outer Planets Mission — 10-20+ years</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-yellow-300 uppercase tracking-wider mb-1.5">
                Power System
              </label>
              <select
                value={powerSystem}
                onChange={e => setPowerSystem(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
              >
                <option value="solar">Solar Panels (Photovoltaic)</option>
                <option value="rtg">Radioisotope Thermoelectric Generator (RTG)</option>
                <option value="nuclear">Nuclear Fission Reactor</option>
                <option value="fuel-cell">Fuel Cells</option>
                <option value="radioisotope">Radioisotope Heating Units (RHU)</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !orbit.trim()}
              className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-yellow-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Designing...' : '🔥 Design Thermal System'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-yellow-300 uppercase tracking-wider">📄 Design Report</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-2/3" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter a mission environment and generate a complete thermal management system design.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
