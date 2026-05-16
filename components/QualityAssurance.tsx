import { CheckCircle2, Factory, Ruler, Activity } from 'lucide-react'

export default function QualityAssurance() {
  const metrics = [
    { label: "Automated Leak Testing", icon: <Activity className="w-5 h-5" /> },
    { label: "Wall Thickness Distribution", icon: <Ruler className="w-5 h-5" /> },
    { label: "Top-Load Crush Resistance", icon: <Factory className="w-5 h-5" /> },
    { label: "Food & Pharma Grade Resins", icon: <CheckCircle2 className="w-5 h-5" /> },
  ]

  return (
    <section id="quality" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
      <div className="backdrop-blur-xl bg-slate-950/60 border border-white/10 rounded-[2.5rem] p-8 md:p-16 overflow-hidden relative">
        {/* Background glow effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Zero-Defect Manufacturing Protocol.</h2>
            <p className="text-slate-400 leading-relaxed mb-8 text-lg">
              Since 2003, our factory floor has operated under a strict quality-first mandate. Every preform and blown container passes through automated inspection lines to ensure uniform structural integrity before it reaches your filling stations.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metrics.map((metric, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-4">
                  <div className="text-blue-400">
                    {metric.icon}
                  </div>
                  <span className="text-sm font-semibold text-slate-200">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Placeholder for an actual image or another 3D element of the testing machine */}
            <div className="aspect-square rounded-3xl border border-white/10 bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
               <div className="text-center">
                  <Factory className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-500 font-mono text-sm">Automated Inspection Array</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}