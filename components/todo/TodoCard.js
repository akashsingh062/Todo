import {
  PRIORITY_ACCENT,
  PRIORITY_STYLES,
  PRIORITY_DOT,
  CATEGORY_STYLES,
  formatDate,
  isPast,
} from "./todoConstants";

export default function TodoCard({ todo, onToggle, onEdit, onDelete }) {
  return (
    <div
      className={`group relative rounded-2xl border backdrop-blur-sm p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] ${
        todo.completed
          ? "border-white/8 bg-white/[0.03] opacity-70"
          : "border-white/10 bg-white/5 hover:border-cyan-500/30"
      }`}
    >
      <div className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full ${PRIORITY_ACCENT[todo.priority]}`} />

      <div className="pl-4">
        <div className="flex items-start gap-3">
          <button
            id={`toggle-${todo._id || todo.id}`}
            onClick={() => onToggle(todo._id || todo.id)}
            className={`flex-shrink-0 mt-0.5 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
              todo.completed
                ? "border-cyan-400 bg-cyan-400/20"
                : "border-white/25 hover:border-cyan-400/60"
            }`}
          >
            {todo.completed && (
              <svg className="h-3 w-3 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h2 className={`font-bold text-base leading-snug ${todo.completed ? "line-through text-white/35" : "text-white"}`}>
              {todo.title}
            </h2>
            {todo.description && (
              <p className="text-white/45 text-sm mt-1 leading-relaxed">{todo.description}</p>
            )}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              id={`edit-${todo._id || todo.id}`}
              onClick={() => onEdit(todo)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-white/30 hover:text-cyan-400 hover:bg-cyan-500/15 transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              id={`delete-${todo._id || todo.id}`}
              onClick={() => onDelete(todo._id || todo.id)}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-white/30 hover:text-rose-400 hover:bg-rose-500/15 transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${CATEGORY_STYLES[todo.category] || CATEGORY_STYLES.Other}`}>
            {todo.category}
          </span>

          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg border ${PRIORITY_STYLES[todo.priority]}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOT[todo.priority]}`} />
            {todo.priority}
          </span>

          {todo.dueDate && (
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${
              !todo.completed && isPast(todo.dueDate)
                ? "bg-rose-500/10 text-rose-400 border-rose-500/25"
                : "bg-white/5 text-white/40 border-white/10"
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(todo.dueDate)}
            </span>
          )}

          <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-lg border ${
            todo.completed
              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
              : "bg-white/5 text-white/35 border-white/10"
          }`}>
            {todo.completed ? "✓ Done" : "Pending"}
          </span>
        </div>
      </div>
    </div>
  );
}
