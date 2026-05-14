

import { SORT_OPTIONS } from "./todoConstants";

export default function TodoControls({ filter, onFilterChange, sortBy, onSortChange }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Status filter tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
          {["All", "Active", "Completed"].map((tab) => (
            <button
              key={tab}
              id={`filter-${tab.toLowerCase()}`}
              onClick={() => onFilterChange(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                filter === tab
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-[0_2px_12px_rgba(79,172,254,0.35)]"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <div className="relative ml-auto">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
          </div>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="pl-8 pr-4 py-2 rounded-xl border border-white/10 bg-white/5 text-sm text-white/70 outline-none focus:border-cyan-500/50 transition-all duration-200 appearance-none cursor-pointer [color-scheme:dark]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#1a1a1a] text-white">
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active sort badge */}
      {sortBy !== "default" && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs text-white/40 font-medium">Sorted by:</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
            {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
            <button onClick={() => onSortChange("default")} className="hover:text-white transition-colors">
              ×
            </button>
          </span>
        </div>
      )}
    </>
  );
}
