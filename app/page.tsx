'use client'
import dynamic from 'next/dynamic'
import { Factory } from 'lucide-react'
import ProductShowcase from '@/components/ProductShowcase'
import QualityAssurance from '@/components/QualityAssurance'
import OrderForm from '@/components/OrderForm'

// Defer canvas construction dynamically away from server hydration pipelines
const FloatingScene = dynamic(() => import('@/components/FloatingScene'), { ssr: false })

export default function Home() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="relative min-h-screen text-white select-none overflow-x-hidden antialiased bg-slate-950">
      {/* Absolute background tracking layer */}
      <FloatingScene />

      {/* Global Glassmorphic Nav Array */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              SHRI SAI PET
            </span>
            <span className="block text-[10px] tracking-[0.27em] text-blue-400 font-extrabold uppercase">
              Industries
            </span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-widest text-slate-400 uppercase">
            <button onClick={() => scrollToSection('products')} className="hover:text-white transition">Product Lines</button>
            <button onClick={() => scrollToSection('quality')} className="hover:text-white transition">Quality Testing</button>
          </div>
          <button onClick={() => scrollToSection('quote')} className="bg-white text-slate-950 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-200 transition shadow-lg">
            Request Quote
          </button>
        </div>
      </nav>

      {/* Section 1: Hero Entry Content Overlay */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-44 pb-32 min-h-screen flex flex-col justify-center pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wider mb-8 uppercase">
            <Factory className="w-3.5 h-3.5" /> ESTD. 2003 | Bulk Factory Operations
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-8">
            High-Precision <br />
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Liquid Packaging
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg mb-10 max-w-lg leading-relaxed font-medium">
            Molding industrial oil and heavy-duty pesticide containers with absolute dimensional consistency. Dominating industrial output across Uttar Pradesh.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => scrollToSection('products')} className="bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-4 rounded-xl font-bold text-sm tracking-wider hover:opacity-90 transition shadow-xl shadow-blue-600/10">
              Analyze Product Lines
            </button>
            <button onClick={() => scrollToSection('quote')} className="backdrop-blur-md bg-white/5 border border-white/10 px-7 py-4 rounded-xl font-bold text-sm tracking-wider hover:bg-white/10 transition">
              Bulk Inquiry Portal
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Sequential Core Component Blocks */}
      <ProductShowcase />
      <QualityAssurance />
      <OrderForm />

      {/* Utility Footer Block */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-950/80 backdrop-blur-md py-12 text-center text-xs font-semibold tracking-wider text-slate-600">
        &copy; {new Date().getFullYear()} Shri Sai Pet Industries. All Rights Reserved. Heavy-Volume B2B Logistics Ecosystem.
      </footer>
    </main>
  )
}