import { Mail, Briefcase, FileText, Send } from 'lucide-react'

export default function OrderForm() {
  return (
    <section id="quote" className="relative z-10 max-w-4xl mx-auto px-6 py-32">
      <div className="backdrop-blur-2xl bg-slate-950/60 border border-white/10 rounded-[2.5rem] p-8 md:p-16 shadow-2xl relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent rounded-[2.5rem] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">Initiate Factory Run</h2>
          <p className="text-slate-400 text-sm md:text-base">Connect with our distribution managers to align volume quotas, customized colors, and secure delivery logistics across UP.</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="relative z-10 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company Name</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="e.g. AgriChemicals Corp" className="w-full bg-slate-900 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition text-sm font-medium" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Corporate Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                <input type="email" placeholder="procurement@company.com" className="w-full bg-slate-900 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition text-sm font-medium" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Product Category</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-blue-500 transition text-sm font-medium appearance-none cursor-pointer">
                <option value="pesticide">Pesticide Containers Line</option>
                <option value="oil">Industrial Oil Containers Line</option>
                <option value="custom">Custom Preform Engineering</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Expected Order Volume</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-blue-500 transition text-sm font-medium appearance-none cursor-pointer">
                <option value="tier1">10,000 – 50,000 units</option>
                <option value="tier2">50,000 – 200,000 units</option>
                <option value="tier3">200,000+ units (Bulk Run)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Custom Specifications / Notes</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 w-4 h-4 text-slate-500" />
              <textarea rows={4} placeholder="Specify neck sizing, color requirements, or wall thickness adjustments..." className="w-full bg-slate-900 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition text-sm font-medium resize-none"></textarea>
            </div>
          </div>

          <button type="submit" className="w-full bg-white text-slate-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 transition shadow-xl font-semibold">
            Submit RFQ to Procurement <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  )
}