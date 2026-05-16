import { Cpu, Gauge, Layers, Sparkles } from 'lucide-react'

export default function QualityAssurance() {
  const steps = [
    { title: "Wall Integrity Check", icon: <Layers className="w-5 h-5 text-sky-400" />, desc: "Automated ultrasound gauges confirm precise wall density distributions." },
    { title: "Pressure Testing", icon: <Gauge className="w-5 h-5 text-indigo-400" />, desc: "Extreme compression parameters ensure zero seam failure under storage load." },
    { title: "Material Purity", icon: <Sparkles className="w-5 h-5 text-emerald-400" />, desc: "100% virgin chemical-grade food/pharma grade resins utilized strictly." },
    { title: "Thread Matching", icon: <Cpu className="w-5 h-5 text-rose-400" />, desc: "High precision closure line molding checks to guarantee airtight sealing." }
  ]

  return (
    <section id="quality" className="relative z-10 max-w-7xl mx-auto px-6 py-40">
      <div className="text-center max-w-3xl mx-auto mb-24">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20">Inspection Engine</span>
        <h2 className="text-4xl md:text-5xl font-black mt-6 mb-4 tracking-tight text-white">Zero-Defect Quality Standards.</h2>
        <p className="text-slate-400 text-base md:text-lg">Observe the structural clarity in our running live layout. Every production run undergoes systemic diagnostic verification protocols.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="backdrop-blur-xl bg-slate-950/40 border border-white/5 p-6 rounded-2xl hover:bg-slate-900/60 transition duration-300">
            <div className="mb-4 bg-slate-950 p-3 inline-block rounded-xl border border-white/10 shadow-inner">
              {step.icon}
            </div>
            <h4 className="font-bold text-lg mb-2 text-white">{step.title}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}