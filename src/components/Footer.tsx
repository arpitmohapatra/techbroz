import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface-lowest border-t border-white/5 py-16">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-black tracking-tighter text-white uppercase">
              Tech<span className="text-primary">Broz</span>
            </Link>
            <p className="mt-4 text-on-surface-var text-sm leading-relaxed max-w-sm">
              Delivering enterprise-grade IT solutions across data analytics, full stack
              development, and quality assurance — engineered for Canadian businesses.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://twitter.com',  icon: Twitter,  label: 'Twitter' },
                { href: 'https://github.com',   icon: Github,   label: 'GitHub' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-on-surface-var hover:text-primary hover:shadow-[0_0_15px_rgba(76,215,246,0.3)] transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-label-sm text-on-surface-var uppercase tracking-widest mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-on-surface-var">
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-primary transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-label-sm text-on-surface-var uppercase tracking-widest mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-on-surface-var">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary shrink-0" />
                <a href="mailto:info@techbroz.ca" className="hover:text-primary transition-colors">info@techbroz.ca</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-primary shrink-0" />
                <a href="tel:+10000000000" className="hover:text-primary transition-colors">+1 (000) 000-0000</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-primary shrink-0" />
                <span>Canada</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-surface-var">
          <p>© {new Date().getFullYear()} TechBroz IT Solutions Canada.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
