

export default function TodoProgressBar({ completed, total }) {
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
      <div className="flex justify-between items-center mb-3 text-sm">
        <span className="text-white/60 font-medium">Overall Progress</span>
        <span className="font-bold text-cyan-400">{progress}%</span>
      </div>

      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex gap-5 mt-4 text-xs text-white/40 font-medium">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          {completed} Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          {total - completed} Pending
        </span>
      </div>
    </div>
  );
}
