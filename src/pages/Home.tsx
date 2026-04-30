import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { ArrowRight, BarChart3, Code2, ShieldCheck, CheckCircle, Zap, Lock, Headphones } from 'lucide-react'
import { IMG } from '../assets/images'

const stats = [
  { value: '98%',  label: 'Client Retention' },
  { value: '50+',  label: 'Projects Delivered' },
  { value: '7+',   label: 'Years Experience' },
  { value: '100%', label: 'On-Time Delivery' },
]

const services = [
  {
    Icon: BarChart3,
    title: 'Data Analytics',
    desc: 'End-to-end data pipelines, BI dashboards, and predictive models that turn raw data into revenue.',
    tag: 'Data & AI',
    tagColor: 'text-primary',
    tagBg: 'bg-cyan-500',
    img: IMG.dataCenter,
    glow: 'glow-cyan',
    stat: { val: '43%', label: 'Avg. Revenue Lift' },
    link: '/services',
  },
  {
    Icon: Code2,
    title: 'Full Stack Dev',
    desc: 'React, Node.js, and cloud-native architecture — shipped clean, on time, every time.',
    tag: 'Engineering',
    tagColor: 'text-secondary',
    tagBg: 'bg-violet-500',
    img: IMG.hardwareCloseup,
    glow: 'glow-violet',
    stat: { val: '99.9%', label: 'Avg. Uptime SLA' },
    link: '/services',
  },
  {
    Icon: ShieldCheck,
    title: 'QA & Testing',
    desc: 'Automated test suites, CI/CD quality gates, and load testing so nothing breaks in production.',
    tag: 'Quality',
    tagColor: 'text-emerald-400',
    tagBg: 'bg-emerald-500',
    img: IMG.processorChip,
    glow: 'glow-cyan',
    stat: { val: '247', label: 'Tests Per Deploy' },
    link: '/services',
  },
]

const whyUs = [
  { Icon: CheckCircle, title: 'Local Expertise',     desc: 'Deep understanding of Canadian compliance and business landscapes.' },
  { Icon: Zap,         title: 'Agile Delivery',      desc: 'Iterative development cycles ensuring rapid time-to-market.' },
  { Icon: Lock,        title: 'Enterprise Security', desc: 'Bank-grade security protocols integrated into every layer.' },
  { Icon: Headphones,  title: '24/7 Support',        desc: 'Dedicated SLA-backed maintenance and operational support.' },
]

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)' }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={className} style={{ opacity: 0, transform: 'translateY(28px)', transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <div className="dark">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-8 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img src={IMG.heroCircuitBoard} alt="" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        {/* Radial glow */}
        <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(6,182,212,0.12) 0%, rgba(11,19,38,0) 70%)' }} />

        <div className="relative z-10 max-w-container mx-auto text-center">
          <div className="badge mx-auto mb-6">🇨🇦 Canadian IT Solutions</div>

          <h1 className="text-5xl md:text-h1 font-black text-white tracking-tighter leading-tight max-w-4xl mx-auto mb-8">
            Architecting the{' '}
            <span className="text-primary">Next Generation</span>{' '}
            of Canadian IT.
          </h1>

          <p className="text-body-lg text-slate-400 max-w-2xl mx-auto mb-12">
            TechBroz delivers data analytics, full-stack development, and QA solutions
            engineered for modern enterprises. Real results. Measurable outcomes.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services" className="btn-glow text-base px-10 py-4 flex items-center gap-2">
              Explore Services <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-dark text-base px-10 py-4">
              Talk to an Expert
            </Link>
          </div>

          {/* Floating stat chips */}
          <div className="flex flex-wrap justify-center gap-4 mt-16">
            {stats.map(({ value, label }) => (
              <div key={label} className="glass rounded-xl px-6 py-3 text-center">
                <div className="text-2xl font-black text-grad-cyan">{value}</div>
                <div className="text-label-sm text-slate-500 uppercase tracking-widest mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES BENTO ── */}
      <section className="max-w-container mx-auto px-8 py-24">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-label-sm text-primary uppercase tracking-widest block mb-4">What We Do</span>
            <h2 className="text-h2 font-bold text-white tracking-tighter">Premium Digital Capabilities</h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((svc, i) => {
            const SvcIcon = svc.Icon
            const isLarge = i === 0
            return (
              <Reveal
                key={svc.title}
                delay={i * 100}
                className={isLarge ? 'md:col-span-7 flex flex-col' : 'md:col-span-5 flex flex-col'}
              >
                <div className={`group relative overflow-hidden rounded-2xl glass ${svc.glow} transition-all duration-500 flex flex-col flex-1`}>
                  <div className={`relative overflow-hidden ${isLarge ? 'h-72' : 'h-52'}`}>
                    <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="img-overlay-bottom absolute inset-0" />
                    <div className="absolute top-6 left-6">
                      <span className={`px-3 py-1 ${svc.tagBg} text-slate-950 text-xs font-bold rounded uppercase`}>{svc.tag}</span>
                    </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <SvcIcon size={isLarge ? 22 : 18} className={svc.tagColor} />
                        <h3 className={`font-bold text-white ${isLarge ? 'text-h3' : 'text-xl'}`}>{svc.title}</h3>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{svc.desc}</p>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div>
                        <p className={`font-bold text-2xl ${svc.tagColor}`}>{svc.stat.val}</p>
                        <p className="text-slate-500 text-xs uppercase tracking-widest">{svc.stat.label}</p>
                      </div>
                      <Link to={svc.link} className={`w-10 h-10 rounded-xl glass flex items-center justify-center ${svc.tagColor} group-hover:scale-110 transition-all duration-300`}>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ── METRICS BAR ── */}
      <section className="w-full py-20 border-y border-white/5 bg-slate-950/20">
        <div className="max-w-container mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { val: '50+',  label: 'Projects Delivered',   color: 'text-primary' },
            { val: '98%',  label: 'Client Retention',     color: 'text-secondary' },
            { val: '7+',   label: 'Years Experience',     color: 'text-primary' },
            { val: '100%', label: 'On-Time Delivery',     color: 'text-secondary' },
          ].map(({ val, label, color }) => (
            <div key={label} className="text-center">
              <p className={`text-h2 font-black mb-2 tracking-tighter ${color}`}>{val}</p>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY TECHBROZ ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="blob-cyan w-96 h-96 -top-20 -right-20 opacity-50" />
        <div className="max-w-container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <Reveal>
            <div>
              <span className="text-label-sm text-primary uppercase tracking-widest block mb-4">Why TechBroz</span>
              <h2 className="text-h2 font-bold text-white tracking-tighter mb-6">
                Why Canadian Businesses Choose TechBroz
              </h2>
              <p className="text-body-lg text-slate-400 mb-8">
                We combine local market understanding with world-class technical execution.
                Every engagement delivers measurable ROI — not just deliverables.
              </p>
              <Link to="/about" className="btn-dark inline-flex">
                Our Story <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyUs.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="glass glow-cyan rounded-2xl p-6 flex gap-4 h-full transition-all duration-300">
                  <Icon size={20} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white mb-1.5">{title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-container mx-auto px-8 pb-32">
        <Reveal>
          <div className="glass glow-cyan rounded-2xl p-16 text-center relative overflow-hidden border border-white/10">
            <div className="blob-cyan w-80 h-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10">
              <h2 className="text-h1 font-black text-white tracking-tighter mb-8">
                Ready to <span className="italic text-primary">Transform</span> Your Business?
              </h2>
              <p className="text-body-lg text-slate-400 max-w-xl mx-auto mb-12">
                Our architects are ready to evaluate your needs and propose a roadmap to the future.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <Link to="/contact" className="btn-glow text-lg px-12 py-5">
                  Get Free Consultation
                </Link>
                <Link to="/services" className="btn-dark text-lg px-12 py-5 border border-white/20">
                  View Services
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

    </div>
  )
}
