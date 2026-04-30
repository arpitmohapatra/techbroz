import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]' : 'bg-slate-950/40'} backdrop-blur-xl border-b border-white/10`}>
      <nav className="max-w-container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-white uppercase">
          Tech<span className="text-primary">Broz</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`text-sm font-medium transition-all duration-200 hover:text-primary hover:drop-shadow-[0_0_8px_rgba(76,215,246,0.6)] ${
                  location.pathname === to ? 'text-primary border-b border-primary pb-0.5' : 'text-on-surface-var'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold text-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(76,215,246,0.5)] active:scale-95"
          style={{ background: 'linear-gradient(135deg, #4cd7f6, #7c3aed)' }}
        >
          Get Started
        </Link>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-on-surface-var hover:text-primary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface-container border-t border-white/10">
          <ul className="flex flex-col">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`block px-6 py-4 text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === to ? 'text-primary' : 'text-on-surface-var'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="p-4">
              <Link
                to="/contact"
                className="block text-center py-3 rounded-full text-sm font-semibold text-background"
                style={{ background: 'linear-gradient(135deg, #4cd7f6, #7c3aed)' }}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
