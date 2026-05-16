'use client'
import { MapPin, Truck, ShieldCheck, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Component for the little roaming fleet trucks
const RoamingTruck = ({ delay }: { delay: number }) => {
  const [target, setTarget] = useState({ x: '50%', y: '50%' })

  // Pick a random location within the central mass of the map every 8 seconds
  useEffect(() => {
    const moveTruck = () => {
      // Keeping coordinates roughly within the UP state SVG boundaries
      const randomX = Math.floor(Math.random() * 60) + 20 // 20% to 80%
      const randomY = Math.floor(Math.random() * 50) + 20 // 20% to 70%
      setTarget({ x: `${randomX}%`, y: `${randomY}%` })
    }
    
    moveTruck() // Initial move
    const interval = setInterval(moveTruck, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ x: '50%', y: '50%', opacity: 0 }}
      animate={{ x: target.x, y: target.y, opacity: 1 }}
      transition={{ duration: 7, ease: "linear", delay: delay }}
      className="absolute w-8 h-8 flex flex-col items-center justify-center -ml-4 -mt-4 z-20 pointer-events-none drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
    >
      <div className="bg-slate-900 border border-blue-400 rounded p-1 shadow-lg">
        <Truck className="w-3 h-3 text-blue-400" />
      </div>
      <span className="text-[8px] font-black tracking-widest text-white mt-1 bg-slate-950/80 px-1 rounded">SSP</span>
    </motion.div>
  )
}

export default function LogisticsMap() {
  const hubs = [
    { city: "Bareilly", type: "HQ & Main Factory", pos: "top-[35%] left-[38%]", main: true },
    { city: "Lucknow", type: "Central Dist. Hub", pos: "top-[52%] left-[55%]", main: false },
    { city: "Kanpur", type: "Industrial Supply", pos: "top-[65%] left-[50%]", main: false },
    { city: "Noida", type: "Western Dist.", pos: "top-[30%] left-[15%]", main: false },
    { city: "Varanasi", type: "Eastern Node", pos: "top-[75%] left-[82%]", main: false },
  ]

  return (
    <section id="logistics" className="relative z-10 max-w-7xl mx-auto px-6 py-32 border-t border-white/5">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-wider mb-6 uppercase">
            <Truck className="w-4 h-4" /> Live UP Fleet Logistics
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            Dominating the UP Supply Chain.
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Operating from our primary manufacturing facility in Bareilly, our active fleet maintains a highly optimized routing network. This ensures heavy-volume runs reach filling plants across Uttar Pradesh with zero delays.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/10"><Clock className="w-6 h-6 text-blue-400"/></div>
              <div>
                <h4 className="font-bold text-white mb-1">Rapid Turnaround Windows</h4>
                <p className="text-sm text-slate-400">Standardized delivery routing minimizes transit time for reactive chemical packaging.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/10"><ShieldCheck className="w-6 h-6 text-emerald-400"/></div>
              <div>
                <h4 className="font-bold text-white mb-1">Secure Transit Protocols</h4>
                <p className="text-sm text-slate-400">Palletized shrink-wrapping ensures heavy-duty containers arrive uncompressed and sterile.</p>
              </div>
            </div>
          </div>
        </div>

        {/* The Living Map Interface */}
        <div className="relative w-full aspect-[4/3] rounded-[2rem] bg-slate-950 border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center p-4">
          
          {/* Tech Grid Background */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          {/* Stylized Vector Map of Uttar Pradesh */}
          <svg viewBox="0 0 800 600" className="absolute w-full h-full p-8 opacity-40 drop-shadow-2xl pointer-events-none">
            <path 
              d="M180,100 L250,50 L320,80 L380,150 L450,180 L520,160 L600,200 L680,280 L720,350 L700,420 L650,450 L580,500 L500,480 L450,550 L380,520 L320,480 L250,500 L200,450 L150,380 L180,300 L120,250 L100,180 Z" 
              fill="#0f172a" 
              stroke="#3b82f6" 
              strokeWidth="4" 
              strokeLinejoin="round"
            />
            {/* Inner Topographic Lines for tech-feel */}
            <path d="M220,150 L280,110 L350,160 M550,220 L620,280 L650,350 M250,400 L300,350 L380,380" stroke="#1e293b" strokeWidth="2" fill="none" />
          </svg>

          {/* Roaming Fleet (SSP Trucks) */}
          <RoamingTruck delay={0} />
          <RoamingTruck delay={2.5} />
          <RoamingTruck delay={5} />
          <RoamingTruck delay={7.5} />

          {/* Hub Nodes (Cities) */}
          {hubs.map((hub, idx) => (
            <div key={idx} className={`absolute ${hub.pos} group cursor-pointer z-30`}>
              <div className={`relative flex items-center justify-center ${hub.main ? 'w-6 h-6' : 'w-3 h-3'} rounded-full ${hub.main ? 'bg-blue-500' : 'bg-slate-500'}`}>
                {hub.main && <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>}
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-lg border border-white/10 shadow-xl">
                  {hub.city}
                  <span className="block text-[10px] text-slate-400 font-normal mt-0.5">{hub.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}