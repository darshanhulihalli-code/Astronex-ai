import React, { useMemo, useState } from 'react';
import { MessageSquare, Rocket } from 'lucide-react';
import { SPACE_MISSIONS, type SpaceMission } from '../data/missionsData';

interface MissionsViewProps {
  onAskChatbot: (question: string) => void;
}

type AgencyFilter = 'All' | 'NASA' | 'ISRO';

export const MissionsView: React.FC<MissionsViewProps> = ({ onAskChatbot }) => {
  const [agencyFilter, setAgencyFilter] = useState<AgencyFilter>('All');
  const [selectedMissionId, setSelectedMissionId] = useState<string>(SPACE_MISSIONS[0].id);

  const filteredMissions = useMemo(() => {
    if (agencyFilter === 'All') return SPACE_MISSIONS;
    return SPACE_MISSIONS.filter((m) => m.agency.includes(agencyFilter));
  }, [agencyFilter]);

  const activeMission: SpaceMission = useMemo(
    () =>
      filteredMissions.find((m) => m.id === selectedMissionId) ??
      filteredMissions[0] ??
      SPACE_MISSIONS[0],
    [filteredMissions, selectedMissionId]
  );

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Space Mission Explorer · Historic & Active Expeditions
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Landmarks of Human & Robotic Space Exploration
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Explore mission architectures, scientific instruments, and milestones from Apollo 11
              and Voyager to JWST, Chandrayaan, Mangalyaan, Aditya-L1, and Gaganyaan.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-[#070B18] shrink-0">
            {(['All', 'NASA', 'ISRO'] as const).map((agency) => (
              <button
                key={agency}
                type="button"
                onClick={() => {
                  setAgencyFilter(agency);
                  const nextList =
                    agency === 'All'
                      ? SPACE_MISSIONS
                      : SPACE_MISSIONS.filter((m) => m.agency.includes(agency));
                  if (nextList[0]) {
                    setSelectedMissionId(nextList[0].id);
                  }
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  agencyFilter === agency
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {agency === 'All' ? 'All Missions (7)' : agency}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Selection Grid + Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Mission Selector Cards */}
        <div className="lg:col-span-5 space-y-3">
          {filteredMissions.map((mission) => {
            const isSelected = mission.id === activeMission.id;
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => setSelectedMissionId(mission.id)}
                className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/50'
                    : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-indigo-900/60 dark:bg-[#0D1326] dark:hover:border-indigo-700'
                }`}
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {mission.agency} · {mission.launchDate} · {mission.status}
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {mission.name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                  {mission.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Full Mission Dossier */}
        <article className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326]">
          {/* Banner Visual */}
          <div className={`relative h-56 sm:h-64 bg-gradient-to-br ${activeMission.accentGradient}`}>
            {activeMission.imageUrl ? (
              <img
                src={activeMission.imageUrl}
                alt={activeMission.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-indigo-200/80">
                  <Rocket className="h-12 w-12" />
                  <span className="font-mono text-xs tracking-wider uppercase">
                    {activeMission.launchVehicle} · {activeMission.destination}
                  </span>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
              <p className="text-xs font-medium text-indigo-200">
                {activeMission.agency} · Launched {activeMission.launchDate} · {activeMission.status}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                {activeMission.name}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {activeMission.summary}
            </p>

            {/* Key Mission Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeMission.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-indigo-950 dark:bg-[#080C1B]"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-indigo-950">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Primary Objectives
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {activeMission.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Mission Timeline & Milestones
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {activeMission.milestones.map((ms, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                      <span>{ms}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-indigo-950 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Launch Vehicle: <span className="font-mono font-medium text-slate-700 dark:text-slate-200">{activeMission.launchVehicle}</span> · Destination:{' '}
                <span className="font-medium text-slate-700 dark:text-slate-200">{activeMission.destination}</span>
              </div>

              <button
                type="button"
                onClick={() => onAskChatbot(`Tell me about ${activeMission.name}`)}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Ask Chatbot about {activeMission.name}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
