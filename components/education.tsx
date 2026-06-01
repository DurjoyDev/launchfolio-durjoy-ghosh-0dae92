"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-mono mb-4" style={{ color: "var(--color-primary)" }}>// education</p>
        <h2 className="text-3xl font-bold text-white mb-8">Education</h2>
        <div>
          
        <div key={0} className="flex items-start justify-between py-6 border-b border-white/5">
          <div>
            <h3 className="font-semibold text-white">B.Sc in Computer Science and Engineering</h3>
            <p className="text-sm mt-1" style={{ color: "var(--color-primary)" }}>Jashore University of Science and Technology</p>
            <p className="text-sm text-gray-500 mt-2 max-w-lg">Lot of memories, lot of add's. lot of stories and lot of struggles....</p>
          </div>
          <span className="text-sm text-gray-600 whitespace-nowrap ml-4">2022 — 2026</span>
        </div>
        </div>
      </div>
    </section>
  );
}