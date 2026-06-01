"use client";



export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>Skills</span>
          <h2 className="text-4xl font-bold text-white">My Skills</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          
        <div key={0} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">P</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Photography</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>

        <div key={1} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">T</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Teaching</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>

        <div key={2} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">L</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Leadership</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>

        <div key={3} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">W</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Writing</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>

        <div key={4} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">D</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Design</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>

        <div key={5} className="group p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1" style={{ background: "var(--color-card-bg)" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)20)" }}>
            <div className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-white/10 rounded">P</div>
          </div>
          <h3 className="font-semibold text-white mb-1">Photo and Video Editing</h3>
          <p className="text-xs text-gray-500 capitalize">intermediate</p>
        </div>
        </div>
      </div>
    </section>
  );
}