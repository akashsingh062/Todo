

import { CATEGORIES, PRIORITIES } from "./todoConstants";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-cyan-500/60 focus:bg-white/[0.08] transition-all duration-200";
const labelCls =
  "block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider";
const selectCls = `${inputCls} appearance-none cursor-pointer`;

export default function TodoForm({ form, onChange, formError }) {
  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <label className={labelCls}>
          Title <span className="text-rose-400">*</span>
        </label>
        <input
          name="title"
          value={form.title}
          onChange={onChange}
          placeholder="What needs to be done?"
          className={inputCls}
        />
        {formError && (
          <p className="text-rose-400 text-xs mt-1.5 font-medium">{formError}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className={labelCls}>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Add some details (optional)…"
          rows={3}
          className={`${inputCls} resize-none`}
        />
      </div>

      {/* Category + Priority */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Category</label>
          <select name="category" value={form.category} onChange={onChange} className={selectCls}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-[#1a1a1a] text-white">{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Priority</label>
          <select name="priority" value={form.priority} onChange={onChange} className={selectCls}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p} className="bg-[#1a1a1a] text-white">{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div>
        <label className={labelCls}>Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={onChange}
          className={`${inputCls} [color-scheme:dark]`}
        />
      </div>
    </div>
  );
}
