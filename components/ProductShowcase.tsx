import { Droplet, Bug, ShieldAlert, Layers } from 'lucide-react'

export default function ProductShowcase() {
  return (
    <section id="products" className="relative z-10 max-w-7xl mx-auto px-6 py-32 mix-blend-screen">
      <div className="mb-20 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">UP Supply Leadership</h2>
        <p className="text-slate-400 max-w-2xl text-base md:text-lg">
          Powering agricultural and chemical packaging distribution networks across Uttar Pradesh since 2003 with zero-leakage configurations.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left Card: Pesticide Containers */}
        <div className="backdrop-blur-xl bg-slate-950/50 border border-white/10 rounded-[2rem] p-8 md:p-12 hover:border-blue-500/30 transition duration-500 shadow-2xl">
          <div className="p-4 bg-blue-500/10 inline-block rounded-2xl border border-blue-500/20 mb-6">
            <Bug className="w-8 h-8 text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-white">Pesticide Containers</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Engineered with reinforced high-density cross-sections. Specifically treated to handle reactive agrochemicals, preventing chemical degradation and structural distortion under varied pressure profiles.
          </p>
          <div className="space-y-3 border-t border-white/5 pt-6">
            <div className="flex items-center gap-3 text-sm text-slate-300"><ShieldAlert className="w-4 h-4 text-blue-400"/> Permeation resistant polymers</div>
            <div className="flex items-center gap-3 text-sm text-slate-300"><Layers className="w-4 h-4 text-blue-400"/> Customized child-resistant closure lines</div>
          </div>
        </div>

        {/* Right Card: Oil Containers */}
        <div className="backdrop-blur-xl bg-slate-950/50 border border-white/10 rounded-[2rem] p-8 md:p-12 hover:border-amber-500/30 transition duration-500 shadow-2xl">
          <div className="p-4 bg-amber-500/10 inline-block rounded-2xl border border-amber-500/20 mb-6">
            <Droplet className="w-8 h-8 text-amber-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-white">Industrial Oil Packaging</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Molded with ergonomic handles and wide mouth openings to ensure effortless flow mechanics. Designed for severe transport friction across bulk logistics fleets without losing dimensional stability.
          </p>
          <div className="space-y-3 border-t border-white/5 pt-6">
            <div className="flex items-center gap-3 text-sm text-slate-300"><ShieldAlert className="w-4 h-4 text-amber-400"/> Advanced anti-glug neck architecture</div>
            <div className="flex items-center gap-3 text-sm text-slate-300"><Layers className="w-4 h-4 text-amber-400"/> Induction heat seal compatibility</div>
          </div>
        </div>
      </div>
    </section>
  )
}