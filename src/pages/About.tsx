import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, Handshake, Database, Globe, Bug, Users, Quote } from 'lucide-react'
import { IMG } from '../assets/images'

const values = [
  { Icon: Target,    title: 'Outcome-Driven',       desc: 'We measure success by your business impact — not hours billed.',           color: 'text-primary',    bg: 'bg-primary/10',       glow: 'glow-cyan' },
  { Icon: Eye,       title: 'Radical Transparency',  desc: "No surprises. You see exactly what we're building and when it ships.",     color: 'text-secondary',  bg: 'bg-secondary/10',     glow: 'glow-violet' },
  { Icon: Handshake, title: 'Long-Term Partnership', desc: 'Most clients come back. We build relationships, not just software.',      color: 'text-emerald-400',bg: 'bg-emerald-500/10',   glow: 'glow-cyan' },
]

const team = [
  { Icon: Database, role: 'Data Engineers',   count: '8+' },
  { Icon: Globe,    role: 'Full Stack Devs',  count: '12+' },
  { Icon: Bug,      role: 'QA Specialists',   count: '6+' },
  { Icon: Users,    role: 'Project Managers', count: '4+' },
]

export default function About() {
  return (
    <div className="dark">

      {/* Header with image */}
      <section className="relative pt-40 pb-24 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMG.globalDataNetwork} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="max-w-container mx-auto text-center relative z-10">
          <div className="badge mx-auto mb-6">Our Story</div>
          <h1 className="text-h1 font-black text-white tracking-tighter">About TechBroz</h1>
          <p className="text-body-lg text-slate-400 mt-4 max-w-2xl mx-auto">
            A Canadian IT firm built on the belief that great technology starts with understanding people.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-8">
        <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-label-sm text-primary uppercase tracking-widest block mb-4">Who We Are</span>
            <h2 className="text-h2 font-bold text-white tracking-tighter mb-6">We Build Technology That Actually Works</h2>
            <div className="space-y-4 text-body-md text-slate-400 leading-relaxed">
              <p>TechBroz was founded with a simple frustration: too many projects fail not because of technical challenges, but because of poor communication and misaligned expectations.</p>
              <p>We set out to do it differently. Every engagement starts with deep listening — understanding your business goals before writing a single line of code.</p>
              <p>Based in Canada, our team brings enterprise-grade expertise across data engineering, software development, and QA to businesses of all sizes.</p>
            </div>
          </div>

          {/* Quote card with image bg */}
          <div className="group relative overflow-hidden rounded-2xl glass glow-cyan transition-all duration-500">
            <div className="absolute inset-0">
              <img src={IMG.networkMesh} alt="" className="w-full h-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-slate-950/60" />
            </div>
            <div className="relative z-10 p-12">
              <Quote size={48} className="text-primary/40 mb-6" />
              <blockquote className="text-2xl font-bold text-white leading-tight">
                "Great technology starts with understanding people — not platforms."
              </blockquote>
              <p className="text-primary mt-6 text-sm font-semibold">— TechBroz Founding Principle</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-8 border-y border-white/5 bg-slate-950/20">
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map(({ Icon, role, count }) => (
              <div key={role} className="glass glow-cyan rounded-2xl p-6 text-center group transition-all duration-300">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-black text-grad-cyan">{count}</div>
                <div className="text-label-sm text-slate-500 uppercase tracking-widest mt-1">{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-8">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <span className="text-label-sm text-primary uppercase tracking-widest block mb-4">What We Stand For</span>
            <h2 className="text-h2 font-bold text-white tracking-tighter">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ Icon, title, desc, color, bg, glow }) => (
              <div key={title} className={`glass ${glow} rounded-2xl p-8 text-center group transition-all duration-300`}>
                <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon size={28} className={color} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
                <p className="text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with image */}
      <section className="relative py-24 px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.serverRackIsometric} alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-slate-950/80" />
        </div>
        <div className="max-w-container mx-auto relative z-10">
          <div className="glass glow-cyan rounded-2xl p-16 text-center border border-white/10">
            <h2 className="text-h2 font-bold text-white tracking-tighter mb-6">Let's Build Something Together</h2>
            <p className="text-body-lg text-slate-400 mb-10">Whether you need a data strategy, a new product, or bulletproof QA — we're ready.</p>
            <Link to="/contact" className="btn-glow inline-flex text-base px-10 py-4">
              Get in Touch <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
