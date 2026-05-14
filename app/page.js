import Link from "next/link";

export const metadata = {
  title: "Your Todo – Organize Your Life Seamlessly",
  description:
    "A beautifully crafted todo app to help you manage tasks, stay focused, and boost your productivity every single day.",
};

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Smart Task Management",
    description:
      "Create, organize, and prioritize your tasks with an intuitive interface that adapts to your workflow.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Lightning Fast",
    description:
      "Built with Next.js for blazing-fast performance. Add and check off tasks without any delay.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Secure & Private",
    description:
      "Your tasks are yours alone. Secure authentication ensures your data stays private and protected.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    title: "Organized Categories",
    description:
      "Group your todos into categories for a cleaner view. Filter by status and keep things tidy.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Due Dates & Reminders",
    description:
      "Never miss a deadline. Set due dates on tasks and stay on top of your schedule effortlessly.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Progress Tracking",
    description:
      "Visualize your productivity with task completion stats. See how much you've accomplished.",
  },
];

const steps = [
  { number: "01", title: "Create an Account", desc: "Sign up in seconds and get your personal workspace ready." },
  { number: "02", title: "Add Your Todos", desc: "Start adding tasks with titles, descriptions, and priorities." },
  { number: "03", title: "Stay on Track", desc: "Check off tasks as you complete them and watch your progress grow." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 pb-24 md:pt-36 md:pb-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Now Live — Start for Free
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight max-w-4xl">
          Organize your life{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            seamlessly
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed">
          Your Todo is a beautifully crafted task manager designed to help you
          stay focused, meet deadlines, and crush your goals — one task at a time.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
          <Link
            id="hero-get-started"
            href="/signup"
            className="px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_24px_rgba(79,172,254,0.45)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(79,172,254,0.6)] transition-all duration-300 text-base"
          >
            Get Started — It&apos;s Free
          </Link>
          <Link
            id="hero-view-todos"
            href="/create"
            className="px-8 py-3.5 rounded-xl font-semibold text-white/80 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all duration-300 text-base"
          >
            View My Todos →
          </Link>
        </div>

        {/* Hero card mockup */}
        <div className="relative mt-20 w-full max-w-2xl mx-auto">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-cyan-500/20 to-blue-600/10 blur-2xl -z-10 scale-95" />
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-left shadow-2xl">
            <div className="flex items-center gap-2 mb-5">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs text-white/30 font-mono">your-todo.app/create</span>
            </div>
            {[
              { text: "Design the new landing page 🎨", done: true },
              { text: "Review pull requests for backend", done: true },
              { text: "Write unit tests for auth module", done: false },
              { text: "Schedule team standup meeting 📅", done: false },
              { text: "Ship v1.0 to production 🚀", done: false },
            ].map((task, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 py-3 border-b border-white/5 last:border-0 group cursor-pointer`}
              >
                <div
                  className={`h-5 w-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-300 ${
                    task.done
                      ? "border-cyan-400 bg-cyan-400/20"
                      : "border-white/20 group-hover:border-cyan-400/50"
                  }`}
                >
                  {task.done && (
                    <svg className="h-3 w-3 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm font-medium ${task.done ? "line-through text-white/30" : "text-white/80"}`}>
                  {task.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────────────── */}
      <section id="features" className="relative z-10 px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">Features</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              stay productive
            </span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            Packed with powerful features to make task management feel effortless and enjoyable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 hover:border-cyan-500/40 hover:bg-white/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(79,172,254,0.12)] cursor-default"
            >
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Up and running in{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                3 simple steps
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="relative flex flex-col items-center text-center px-4">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] w-[calc(100%-3rem)] h-px bg-gradient-to-r from-cyan-500/40 to-transparent" />
                )}
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center mb-5">
                  <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{s.number}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent p-12 md:p-16 overflow-hidden">
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_center,_rgba(79,172,254,0.15)_0%,_transparent_70%)] pointer-events-none" />
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Ready to get things done?
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of people who use Your Todo to organize their day and supercharge their productivity.
            </p>
            <Link
              id="cta-signup"
              href="/signup"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_30px_rgba(79,172,254,0.5)] hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(79,172,254,0.65)] transition-all duration-300"
            >
              Start for Free
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
