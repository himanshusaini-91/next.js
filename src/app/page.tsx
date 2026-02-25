export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 flex items-center justify-center p-4">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[100px]" />

      {/* Main Content Card */}
      <main className="relative z-10 w-full max-w-2xl">
        <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-white/20">
          <div className="space-y-6 text-center sm:text-left">
            <div className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400 ring-1 ring-inset ring-blue-500/20">
              Project Initialized
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white sm:max-w-xl">
              <span className="block italic font-light text-blue-400">Welcome to</span>
              <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Next.js Evolution
              </span>
            </h1>

            <p className="max-w-md text-lg leading-relaxed text-slate-300">
              Your new project is successfully set up with TypeScript, Tailwind CSS, and the latest App Router. Ready to build something extraordinary?
            </p>

            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
              <button className="relative flex h-12 items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-slate-950 transition-all hover:scale-105 hover:bg-slate-100 active:scale-95">
                Start Building
              </button>
              <button className="flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-semibold text-white transition-all hover:bg-white/10 active:scale-95">
                Documentation
              </button>
            </div>
          </div>
        </div>

        {/* Floating Stats or Details */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            { label: "Design", value: "Premium" },
            { label: "Engine", value: "Next.js 16" },
            { label: "Style", value: "Tailwind 4" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 backdrop-blur-sm">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.label}</div>
              <div className="mt-1 text-lg font-semibold text-white">{stat.value}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Subtle Noise Texture Overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />
    </div>
  );
}
