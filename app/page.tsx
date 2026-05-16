'use client'
import dynamic from 'next/dynamic'
import ProductShowcase from '@/components/ProductShowcase'
import QualityAssurance from '@/components/QualityAssurance'
import { ShieldCheck, Factory, Truck, Layers, ArrowRight } from 'lucide-react'

// Defer canvas rendering to client-side to prevent SSR mismatch errors
const FloatingScene = dynamic(() => import('@/components/FloatingScene'), { ssr: false })

export default function Home() {
  return (
    <main className="relative min-h-screen text-white overflow-x-hidden selection:bg-blue-500/30">
      {/* 3D Visual Layer */}
      <FloatingScene />

      {/* Glassmorphic Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div>
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              SHRI SAI PET
            </span>
            <span className="block text-[10px] tracking-[0.25em] text-blue-400 font-bold uppercase">
              Industries
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-white transition">Legacy</a>
            <a href="#products" className="hover:text-white transition">Products</a>
            <a href="#quality" className="hover:text-white transition">Quality Control</a>
          </div>
          <button className="bg-white text-slate-950 px-5 py-2.5 rounded-full font-bold text-sm hover:bg-slate-200 transition-all shadow-lg shadow-white/5">
            Request Bulk Quote
          </button>
        </div>
      </nav>

      {/* Hero Content Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-20 min-h-screen flex flex-col justify-between pointer-events-none">
        <div className="max-w-2xl pt-12 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6">
            <Factory className="w-3.5 h-3.5" /> ESTD. 2003 — Over Two Decades of Manufacturing Excellence
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            Next-Gen Liquid <br />
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Packaging Products
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg mb-8 leading-relaxed">
            High-precision PET preforms, heavy-duty pesticide containers, and premium industrial oil packaging engineered to flawless global quality standards. 
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-blue-500/20">
              Explore Catalog <ArrowRight className="w-4 h-4" />
            </button>
            <button className="backdrop-blur-md bg-white/5 border border-white/10 px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition">
              Download Technical Specifications
            </button>
          </div>
        </div>

        {/* Footprint / Trust Anchors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pointer-events-auto">
          <div className="backdrop-blur-md bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
            <Truck className="w-6 h-6 text-blue-400 mb-4" />
            <h3 className="font-bold text-lg mb-1">UP Dominance</h3>
            <p className="text-sm text-slate-400">Robust supply chain network serving as the prime logistics backbone across Uttar Pradesh.</p>
          </div>
          <div className="backdrop-blur-md bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mb-4" />
            <h3 className="font-bold text-lg mb-1">Zero-Defect Quality</h3>
            <p className="text-sm text-slate-400">Strict automated cross-sectional thickness and pressure tests for zero leakages.</p>
          </div>
          <div className="backdrop-blur-md bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
            <Layers className="w-6 h-6 text-amber-400 mb-4" />
            <h3 className="font-bold text-lg mb-1">Custom Volume Runs</h3>
            <p className="text-sm text-slate-400">Specialized sizing and color matching for Pesticide & Industrial Oil containers.</p>
          </div>
        </div>
      </section>
      <ProductShowcase />
<QualityAssurance />
    </main>
  )
}