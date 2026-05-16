import { Droplet, Bug, ArrowRight } from 'lucide-react'

export default function ProductShowcase() {
  const categories = [
    {
      title: "Pesticide Containers",
      icon: <Bug className="w-8 h-8 text-emerald-400" />,
      description: "Heavy-duty, chemically resistant PET packaging designed to safely store and transport agricultural pesticides without degradation.",
      specs: ["Available in 100ml to 5L", "Child-resistant caps", "UV protective tinting"],
      color: "from-emerald-500/20 to-transparent"
    },
    {
      title: "Industrial Oil Containers",
      icon: <Droplet className="w-8 h-8 text-amber-400" />,
      description: "High-tensile strength containers engineered for lubricants, engine oils, and edible oils, ensuring zero leakage during transit.",
      specs: ["Available in 500ml to 20L", "Tamper-evident sealing", "Ergonomic heavy-pour handles"],
      color: "from-amber-500/20 to-transparent"
    }
  ]

  return (
    <section id="products" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-black mb-4">Precision-Engineered Lines</h2>
        <p className="text-slate-400 max-w-2xl">Dominating the UP supply chain with standardized and custom volume runs tailored for specific chemical and liquid viscosities.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {categories.map((cat, index) => (
          <div key={index} className={`backdrop-blur-md bg-slate-900/40 border border-white/10 rounded-3xl p-8 hover:bg-slate-800/50 transition duration-300 bg-gradient-to-br ${cat.color}`}>
            <div className="mb-6 p-4 bg-slate-950/50 inline-block rounded-2xl border border-white/5">
              {cat.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{cat.title}</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">{cat.description}</p>
            
            <ul className="space-y-3 mb-8">
              {cat.specs.map((spec, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  {spec}
                </li>
              ))}
            </ul>

            <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-blue-400 transition-colors">
              View Technical Specs <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}