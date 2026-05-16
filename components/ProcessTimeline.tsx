import { Flame, Droplet, Box, Activity } from 'lucide-react'

export default function ProcessTimeline() {
  const processes = [
    {
      title: "Resin Dehumidification",
      desc: "Raw PET and HDPE polymers are strictly dehumidified to remove moisture, preventing structural weaknesses in the final mold.",
      icon: <Droplet className="w-5 h-5 text-amber-400" />,
      color: "border-amber-500/30 bg-amber-500/5"
    },
    {
      title: "Injection Molding (Preforms)",
      desc: "Melted polymer is injected into high-cavity molds under extreme pressure to create the preform—locking in exact thread geometries.",
      icon: <Flame className="w-5 h-5 text-orange-400" />,
      color: "border-orange-500/30 bg-orange-500/5"
    },
    {
      title: "Stretch Blow Molding",
      desc: "Preforms are reheated and stretched using pressurized air to form the final shape of the pesticide or oil container, ensuring even wall thickness.",
      icon: <Box className="w-5 h-5 text-blue-400" />,
      color: "border-blue-500/30 bg-blue-500/5"
    },
    {
      title: "Automated QA & Palletizing",
      desc: "Every batch passes through leak detection and crush-resistance testing before being shrink-wrapped for sterile bulk transit.",
      icon: <Activity className="w-5 h-5 text-emerald-400" />,
      color: "border-emerald-500/30 bg-emerald-500/5"
    }
  ]

  return (
    <section id="process" className="relative z-10 max-w-5xl mx-auto px-6 py-32">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-black mb-4 tracking-tight">Factory Floor Pipeline</h2>
        <p className="text-slate-400">An end-to-end proprietary manufacturing cycle.</p>
      </div>

      <div className="relative">
        {/* Central Line */}
        <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2"></div>

        <div className="space-y-12">
          {processes.map((step, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center justify-between group ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Spacer for alternating sides */}
              <div className="hidden md:block w-5/12"></div>
              
              {/* Center Timeline Node */}
              <div className="absolute left-[27px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-950 border-2 border-white/30 group-hover:border-blue-500 group-hover:scale-125 transition-all duration-300 z-10"></div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}>
                <div className={`p-6 rounded-2xl border ${step.color} backdrop-blur-sm transition duration-300 group-hover:bg-slate-900/60`}>
                  <div className={`mb-4 inline-flex p-3 rounded-xl bg-slate-950 border border-white/5 ${idx % 2 === 0 ? 'md:ml-auto' : ''}`}>
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}