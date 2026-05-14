"use client"

export const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };

export const PRIORITY_STYLES = {
  High: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  Medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
};

export const PRIORITY_DOT = {
  High: "bg-rose-400",
  Medium: "bg-amber-400",
  Low: "bg-emerald-400",
};

export const PRIORITY_ACCENT = {
  High: "bg-rose-400",
  Medium: "bg-amber-400",
  Low: "bg-emerald-400",
};

export const CATEGORY_STYLES = {
  Development: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Study: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  Personal: "bg-pink-500/15 text-pink-400 border-pink-500/30",
  Health: "bg-teal-500/15 text-teal-400 border-teal-500/30",
  Learning: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  Other: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

export const CATEGORIES = ["Development", "Study", "Personal", "Health", "Learning", "Other"];
export const PRIORITIES = ["High", "Medium", "Low"];

export const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "date-asc", label: "Date ↑ Oldest" },
  { value: "date-desc", label: "Date ↓ Newest" },
  { value: "priority-asc", label: "Priority ↑ High→Low" },
  { value: "priority-desc", label: "Priority ↓ Low→High" },
];

export const BLANK_FORM = {
  title: "",
  description: "",
  category: "Development",
  priority: "Medium",
  dueDate: "",
};


export const formatDate = (d) => {
  if (!d) return "";
  const datePart = d.split("T")[0];
  const [y, m, day] = datePart.split("-");
  return `${day}/${m}/${y}`;
};

export const isPast = (d) => {
  if (!d) return false;
  return new Date(d) < new Date(new Date().toDateString());
};
