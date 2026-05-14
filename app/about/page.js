import Link from "next/link";

export const metadata = {
  title: "About – Your Todo",
  description:
    "Learn about Your Todo — the story, the mission, and the team behind your favorite productivity app.",
};

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "500K+", label: "Tasks Completed" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "Average Rating" },
];

const values = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "User-First Design",
    description:
      "Every pixel, every interaction is crafted with our users in mind. We obsess over the details so you don't have to.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Privacy & Security",
    description:
      "Your data belongs to you. We use industry-standard encryption and never sell your personal information.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Continuous Innovation",
    description:
      "We ship fast and iterate based on real feedback. New features drop regularly, driven by our community.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Built for Everyone",
    description:
      "Whether you're a student, freelancer, or a team of 100 — Your Todo scales with you every step of the way.",
  },
];

const team = [
  { name: "Alex Carter", role: "Founder & CEO", initials: "AC", color: "from-cyan-500 to-blue-600" },
  { name: "Priya Sharma", role: "Lead Designer", initials: "PS", color: "from-violet-500 to-purple-600" },
  { name: "James Liu", role: "Head of Engineering", initials: "JL", color: "from-emerald-500 to-teal-600" },
  { name: "Sofia Martinez", role: "Product Manager", initials: "SM", color: "from-rose-500 to-pink-600" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] left-[30%] w-[700px] h-[500px] bg-cyan-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-[50%] left-[-5%] w-[300px] h-[300px] bg-violet-600/8 rounded-full blur-[80px]" />
      </div>

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative z-10 text-center px-6 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm">
          Our Story
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
          Built with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            passion
          </span>
          , shipped with{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
            purpose
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/55 max-w-2xl mx-auto leading-relaxed">
          Your Todo was born from a simple frustration — existing task apps were either too complex or too bare-bones.
          We set out to build something that strikes the perfect balance.
        </p>
      </section>

      {/* ─── STATS ────────────────────────────────────────── */}
      <section className="relative z-10 px-6 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <span className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {s.value}
              </span>
              <span className="text-sm text-white/40 font-medium mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MISSION ──────────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left – text */}
          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4">Our Mission</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
              Empowering people to{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                do more
              </span>
            </h2>
            <p className="text-white/55 text-base leading-relaxed mb-5">
              We believe productivity tools should be a joy to use — not a chore. Your Todo was crafted to
              remove friction from your day so you can focus on what truly matters.
            </p>
            <p className="text-white/55 text-base leading-relaxed mb-8">
              Whether you&apos;re managing a solo project or coordinating with a team, our platform gives
              you the clarity and control you need to move fast and stay organized.
            </p>
            <Link
              id="about-start-free"
              href="/signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_20px_rgba(79,172,254,0.4)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(79,172,254,0.55)] transition-all duration-300 text-sm"
            >
              Start for free
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Right – visual card */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/15 to-blue-600/10 blur-2xl scale-90 -z-10" />
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 space-y-5">
              {[
                { label: "Tasks created", value: "500K+", icon: "✅", pct: 90 },
                { label: "Deadlines met", value: "98%", icon: "⏰", pct: 98 },
                { label: "Happy users", value: "10K+", icon: "😊", pct: 82 },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/70 font-medium">{item.icon} {item.label}</span>
                    <span className="font-bold text-cyan-400">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── VALUES ───────────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">Our Values</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            The principles that{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              guide us
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="group flex gap-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 hover:border-cyan-500/40 hover:bg-white/8 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                {v.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1.5">{v.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{v.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TEAM ─────────────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">The Team</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              The people{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                behind the product
              </span>
            </h2>
            <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
              A small but mighty team passionate about making productivity accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="group flex flex-col items-center text-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-4 text-white font-black text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {member.initials}
                </div>
                <h3 className="font-bold text-white text-sm">{member.name}</h3>
                <p className="text-xs text-white/40 mt-1 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-transparent p-12 overflow-hidden">
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_center,_rgba(79,172,254,0.15)_0%,_transparent_70%)] pointer-events-none" />
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">Join us on the journey</h2>
            <p className="text-white/50 text-base mb-8 max-w-md mx-auto">
              Be part of a growing community of people who believe that better tools lead to better lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                id="about-cta-signup"
                href="/signup"
                className="px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_4px_24px_rgba(79,172,254,0.45)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(79,172,254,0.6)] transition-all duration-300 text-sm"
              >
                Create Free Account
              </Link>
              <Link
                id="about-cta-home"
                href="/"
                className="px-8 py-3.5 rounded-xl font-semibold text-white/80 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all duration-300 text-sm"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}