import { Link } from 'react-router-dom'
import { BarChart3, Code2, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react'
import { IMG } from '../assets/images'

const services = [
  {
    num: '01', Icon: BarChart3,
    title: 'Data Analytics',
    tagline: 'From raw data to revenue',
    tag: 'Data & AI', tagBg: 'bg-cyan-500',
    accentClass: 'text-primary', btnColor: '#4cd7f6',
    img: IMG.dataCenter,
    imgAlt: 'Data center with cyan server racks',
    glow: 'glow-cyan',
    desc: 'We build end-to-end data solutions — from strategy and ETL pipelines to BI dashboards and ML-powered forecasting. If your business runs on data, we make it run faster.',
    features: ['Data strategy & architecture', 'ETL pipelines (dbt, Airflow, Spark)', 'BI dashboards (Power BI, Tableau, Looker)', 'Predictive analytics & ML models', 'Real-time streaming (Kafka, Kinesis)', 'Data governance & compliance'],
  },
  {
    num: '02', Icon: Code2,
    title: 'Full Stack Development',
    tagline: 'Modern apps, delivered on time',
    tag: 'Engineering', tagBg: 'bg-violet-500',
    accentClass: 'text-secondary', btnColor: '#d2bbff',
    img: IMG.hardwareCloseup,
    imgAlt: 'Technical hardware close-up',
    glow: 'glow-violet',
    desc: 'From greenfield products to legacy modernization — we engineer scalable web and cloud applications using React, Node.js, and cloud-native architecture. Clean code, every sprint.',
    features: ['React, Next.js, Vue.js frontends', 'Node.js, Python, Go backends', 'REST & GraphQL APIs', 'AWS, Azure, GCP deployments', 'Microservices & serverless', 'PostgreSQL, MongoDB, Redis'],
  },
  {
    num: '03', Icon: ShieldCheck,
    title: 'QA & Testing',
    tagline: 'Ship with confidence',
    tag: 'Quality', tagBg: 'bg-emerald-500',
    accentClass: 'text-emerald-400', btnColor: '#34d399',
    img: IMG.processorChip,
    imgAlt: 'Dark processor chip',
    glow: 'glow-cyan',
    desc: 'Quality built in — not bolted on. Our QA engineers embed in your team to build automation frameworks and CI/CD quality gates that catch every issue before production.',
    features: ['Test strategy & planning', 'UI automation (Playwright, Cypress)', 'API testing (Postman, RestAssured)', 'Load testing (k6, JMeter)', 'Security & accessibility (WCAG)', 'CI/CD quality gate integration'],
  },
]

export default function Services() {
  return (
    <div className="dark">

      {/* Header */}
      <section className="relative pt-40 pb-24 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMG.heroCircuitBoard} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="blob-cyan w-96 h-96 top-0 right-0 opacity-40" />
        <div className="max-w-container mx-auto text-center relative z-10">
          <div className="badge mx-auto mb-6">What We Do</div>
          <h1 className="text-h1 font-black text-white tracking-tighter">Our Services</h1>
          <p className="text-body-lg text-slate-400 mt-4 max-w-2xl mx-auto">
            Three practice areas. One goal: measurable outcomes for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Data Analytics', 'Full Stack Dev', 'QA & Testing'].map(chip => (
              <span key={chip} className="badge">{chip}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services alternating */}
      <section className="bg-background">
        {services.map(({ num, Icon, title, tagline, tag, tagBg, accentClass, btnColor, img, imgAlt, glow, desc, features }, i) => (
          <div key={title} className={`py-24 relative overflow-hidden ${i % 2 === 1 ? 'bg-slate-950/40' : ''}`}>
            {i % 2 === 0
              ? <div className="blob-cyan w-96 h-96 top-0 right-0 opacity-30" />
              : <div className="blob-violet w-96 h-96 top-0 left-0 opacity-20" />
            }
            <div className="max-w-container mx-auto px-8 relative z-10">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}>

                {/* Content */}
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`inline-flex items-center gap-2 text-label-sm ${accentClass} uppercase tracking-widest mb-3`}>
                    <Icon size={14} /> {num} / {title.toUpperCase()}
                  </div>
                  <p className={`text-sm font-semibold ${accentClass} mb-2`}>{tagline}</p>
                  <h2 className="text-h2 font-bold text-white tracking-tighter mb-4">{title}</h2>
                  <p className="text-body-md text-slate-400 leading-relaxed">{desc}</p>
                  <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-400">
                        <CheckCircle size={14} className={`${accentClass} shrink-0 mt-0.5`} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-xl font-bold text-slate-950 transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                    style={{ background: btnColor }}
                  >
                    Discuss Your Project <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Image card */}
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''} group relative overflow-hidden rounded-2xl glass ${glow} transition-all duration-500`}>
                  <div className="relative h-96 overflow-hidden">
                    <img src={img} alt={imgAlt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="img-overlay-bottom absolute inset-0" />
                    <div className="absolute top-6 left-6">
                      <span className={`px-3 py-1 ${tagBg} text-slate-950 text-xs font-bold rounded uppercase`}>{tag}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-24 px-8 text-center relative overflow-hidden">
        <div className="blob-cyan w-80 h-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-2xl mx-auto relative z-10 space-y-6">
          <h2 className="text-h2 font-bold text-white tracking-tighter">Not Sure Where to Start?</h2>
          <p className="text-body-lg text-slate-400">Book a free 30-minute consultation. No commitment required.</p>
          <Link to="/contact" className="btn-glow inline-flex text-base px-10 py-4">
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  )
}
