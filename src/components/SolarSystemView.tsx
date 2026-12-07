import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, MessageSquare, Sparkles } from 'lucide-react';
import { CELESTIAL_BODIES, type CelestialBody } from '../data/solarSystemData';

interface SolarSystemViewProps {
  onAskChatbot: (question: string) => void;
}

type FilterGroup = 'all' | 'planet' | 'dwarf' | 'moon';

const PlanetVisualSphere: React.FC<{ body: CelestialBody; size?: 'sm' | 'lg' }> = ({
  body,
  size = 'lg',
}) => {
  const dimClass = size === 'lg' ? 'h-32 w-32 sm:h-40 sm:w-40' : 'h-12 w-12';
  const { primaryColor, secondaryColor, glowColor, hasRing, ringColor, banded } = body.visual;

  return (
    <div className="relative flex items-center justify-center shrink-0">
      <div
        className={`${dimClass} relative rounded-full transition-transform duration-300`}
        style={{
          background: banded
            ? `repeating-linear-gradient(165deg, ${primaryColor} 0%, ${secondaryColor} 18%, ${primaryColor} 34%)`
            : `radial-gradient(circle at 32% 30%, ${primaryColor}, ${secondaryColor} 80%)`,
          boxShadow: `inset -10px -10px 22px rgba(0, 0, 0, 0.55), 0 0 ${
            size === 'lg' ? '36px' : '14px'
          } ${glowColor}`,
        }}
      />
      {hasRing && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute rounded-full border-2 ${
            size === 'lg' ? 'h-14 w-52 sm:h-16 sm:w-64' : 'h-5 w-20'
          }`}
          style={{
            borderColor: ringColor || '#FDE68A',
            transform: 'rotate(-18deg)',
            opacity: 0.72,
          }}
        />
      )}
    </div>
  );
};

export const SolarSystemView: React.FC<SolarSystemViewProps> = ({ onAskChatbot }) => {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [selectedId, setSelectedId] = useState<string>('earth');
  const [compareA, setCompareA] = useState<string>('earth');
  const [compareB, setCompareB] = useState<string>('mars');

  const filteredBodies = useMemo(() => {
    if (filter === 'all') return CELESTIAL_BODIES;
    if (filter === 'planet') {
      return CELESTIAL_BODIES.filter(
        (b) => b.categoryGroup === 'star' || b.categoryGroup === 'planet'
      );
    }
    return CELESTIAL_BODIES.filter((b) => b.categoryGroup === filter);
  }, [filter]);

  const selectedBody = useMemo(
    () => CELESTIAL_BODIES.find((b) => b.id === selectedId) ?? CELESTIAL_BODIES[3],
    [selectedId]
  );

  const bodyA = useMemo(
    () => CELESTIAL_BODIES.find((b) => b.id === compareA) ?? CELESTIAL_BODIES[3],
    [compareA]
  );
  const bodyB = useMemo(
    () => CELESTIAL_BODIES.find((b) => b.id === compareB) ?? CELESTIAL_BODIES[4],
    [compareB]
  );

  const maxCompareDiameter = Math.max(bodyA.diameterKm, bodyB.diameterKm, 1);
  const maxCompareGravity = Math.max(bodyA.gravityMs2, bodyB.gravityMs2, 1);

  return (
    <div className="space-y-8">
      {/* Header & Solar System Panorama */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="p-6 sm:p-8 lg:col-span-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Solar System Explorer · 19 Cataloged Bodies
              </p>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                Explore the Sun, Eight Planets, Moons, and Dwarf Worlds
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Inspect orbital mechanics, surface temperatures, gravitational pull, and atmospheric
                composition across our Solar System—then compare any two worlds side by side.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-[#070B18]">
              {(
                [
                  { id: 'all', label: 'All Bodies (19)' },
                  { id: 'planet', label: 'Sun & Planets (9)' },
                  { id: 'dwarf', label: 'Dwarf Planets (5)' },
                  { id: 'moon', label: 'Major Moons (5)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[220px] lg:col-span-6 bg-slate-900">
            <img
              src="/src/assets/images/solar_system_panorama_1796645508253.jpg"
              alt="Scientific panorama of the Sun and eight planets of our Solar System"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-5">
              <p className="text-xs font-mono text-slate-200">
                Scale reference: Sun diameter 1,392,700 km · 1 AU = 149.6M km
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selector Strip + Detailed Inspector */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List of Celestial Bodies */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-indigo-900/60 dark:bg-[#0D1326]">
          <h2 className="px-2 pb-3 text-sm font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-indigo-950">
            Select a Celestial Body
          </h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[540px] overflow-y-auto pr-1">
            {filteredBodies.map((body) => {
              const active = body.id === selectedBody.id;
              return (
                <button
                  key={body.id}
                  type="button"
                  onClick={() => setSelectedId(body.id)}
                  className={`flex items-center gap-3.5 rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer ${
                    active
                      ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/50'
                      : 'border-slate-200/80 hover:border-indigo-300 hover:bg-slate-50 dark:border-indigo-950/70 dark:hover:border-indigo-800 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <PlanetVisualSphere body={body} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold text-slate-900 dark:text-white truncate">
                        {body.name}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                        {body.diameterKm.toLocaleString()} km
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                      {body.type}
                      {body.parentBody ? ` · Orbits ${body.parentBody}` : ''} · {body.distanceLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detailed Scientific Inspector */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-200 dark:border-indigo-950">
            <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl bg-slate-950 dark:bg-[#060913] border border-slate-800">
              <PlanetVisualSphere body={selectedBody} size="lg" />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {selectedBody.type}
                {selectedBody.parentBody ? ` · Satellite of ${selectedBody.parentBody}` : ''} ·{' '}
                {selectedBody.distanceLabel}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
                {selectedBody.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedBody.summary}
              </p>
              <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onAskChatbot(`Tell me about ${selectedBody.name}`)}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Ask Astronex about {selectedBody.name}
                </button>
              </div>
            </div>
          </div>

          {/* Tabular Scientific Metrics Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Diameter', value: `${selectedBody.diameterKm.toLocaleString()} km` },
              { label: 'Mass', value: selectedBody.massLabel },
              { label: 'Surface Gravity', value: `${selectedBody.gravityMs2.toFixed(2)} m/s²` },
              { label: 'Orbital Period', value: selectedBody.orbitalPeriodLabel },
              { label: 'Rotation Period', value: selectedBody.rotationPeriodLabel },
              { label: 'Mean Temperature', value: `${selectedBody.meanTempC} °C` },
              { label: 'Confirmed Moons', value: `${selectedBody.moonsCount}` },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-indigo-950 dark:bg-[#080C1B]"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
                <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                  {metric.value}
                </p>
              </div>
            ))}

            <div className="col-span-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-indigo-950 dark:bg-[#080C1B]">
              <p className="text-xs text-slate-500 dark:text-slate-400">Atmosphere</p>
              <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                {selectedBody.atmosphere}
              </p>
            </div>
          </div>

          {/* Scientific Facts */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-indigo-950">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              Key Scientific Highlights
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {selectedBody.facts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Planet & World Comparison Tool */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-indigo-950">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Planetary Comparator
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Compare Any Two Worlds Side by Side
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400">
              <span>World A</span>
              <select
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:border-indigo-800 dark:bg-[#070B18] dark:text-white"
              >
                {CELESTIAL_BODIES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              aria-label="Swap compared worlds"
              onClick={() => {
                setCompareA(compareB);
                setCompareB(compareA);
              }}
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 dark:border-indigo-800 dark:text-slate-200 dark:hover:bg-indigo-950 cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <label className="flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400">
              <span>World B</span>
              <select
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:border-indigo-800 dark:bg-[#070B18] dark:text-white"
              >
                {CELESTIAL_BODIES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Comparison Visual Bars & Data Table */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Visual Scale Bars */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>Diameter Comparison (km)</span>
                <span className="font-mono tabular-nums">
                  Ratio: {(bodyA.diameterKm / Math.max(bodyB.diameterKm, 1)).toFixed(2)}×
                </span>
              </div>
              <div className="mt-2 space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">{bodyA.name}</span>
                    <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {bodyA.diameterKm.toLocaleString()} km
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-300"
                      style={{
                        width: `${Math.max(4, (bodyA.diameterKm / maxCompareDiameter) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">{bodyB.name}</span>
                    <span className="font-mono tabular-nums text-violet-600 dark:text-violet-400">
                      {bodyB.diameterKm.toLocaleString()} km
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-500 transition-all duration-300"
                      style={{
                        width: `${Math.max(4, (bodyB.diameterKm / maxCompareDiameter) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>Surface Gravity Comparison (m/s²)</span>
                <span className="font-mono tabular-nums">
                  Earth = 9.81 m/s²
                </span>
              </div>
              <div className="mt-2 space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">{bodyA.name}</span>
                    <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {bodyA.gravityMs2.toFixed(2)} m/s²
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-300"
                      style={{
                        width: `${Math.max(4, (bodyA.gravityMs2 / maxCompareGravity) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-900 dark:text-white">{bodyB.name}</span>
                    <span className="font-mono tabular-nums text-violet-600 dark:text-violet-400">
                      {bodyB.gravityMs2.toFixed(2)} m/s²
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-500 transition-all duration-300"
                      style={{
                        width: `${Math.max(4, (bodyB.gravityMs2 / maxCompareGravity) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-indigo-950">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 dark:bg-[#080C1B] dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Parameter</th>
                  <th className="px-4 py-3 font-semibold text-blue-600 dark:text-blue-400">
                    {bodyA.name}
                  </th>
                  <th className="px-4 py-3 font-semibold text-violet-600 dark:text-violet-400">
                    {bodyB.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-indigo-950">
                <tr>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Classification</td>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">{bodyA.type}</td>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">{bodyB.type}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Mean Temp</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyA.meanTempC} °C
                  </td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyB.meanTempC} °C
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Orbital Period</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyA.orbitalPeriodLabel}
                  </td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyB.orbitalPeriodLabel}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Rotation</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyA.rotationPeriodLabel}
                  </td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyB.rotationPeriodLabel}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Known Moons</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyA.moonsCount}
                  </td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900 dark:text-white">
                    {bodyB.moonsCount}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
