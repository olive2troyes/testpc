import React from "react";
import { useGameStore } from "../../store/useGameStore";

export const TeamTabs = () => {
  const { teams, activeTeamId, setActiveTeam } = useGameStore();

  // On ne montre que les équipes actives
  const activeTeamsList = teams.filter((t) => t.isActive);

  return (
    <div
      className="
        flex items-center gap-2 overflow-x-auto 
        /* Cache la scrollbar sur Firefox */
        [scrollbar-width:none] 
        /* Cache la scrollbar sur IE/Edge */
        [-ms-overflow-style:none] 
        /* Cache la scrollbar sur Chrome/Safari */
        [&::-webkit-scrollbar]:hidden
      "
    >
      {activeTeamsList.map((team) => {
        const isActive = team.id === activeTeamId;
        return (
          <button
            key={team.id}
            onClick={() => setActiveTeam(team.id)}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap border
              ${
                isActive
                  ? "bg-white text-slate-900 border-white shadow-md scale-105"
                  : "bg-slate-800/50 text-slate-400 border-transparent hover:bg-slate-700 hover:text-slate-200"
              }
            `}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                isActive ? "animate-pulse" : ""
              }`}
              style={{ backgroundColor: team.color }}
            />
            {team.name}
          </button>
        );
      })}
    </div>
  );
};
