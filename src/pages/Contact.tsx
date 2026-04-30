import { useState, useRef, FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Send } from 'lucide-react'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  ?? ''
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? ''
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  ?? ''

type Status = 'idle' | 'sending' | 'success' | 'error'

const contactInfo = [
  { Icon: Mail,    label: 'Email',    value: 'info@techbroz.ca',  href: 'mailto:info@techbroz.ca' },
  { Icon: Phone,   label: 'Phone',    value: '+1 (000) 000-0000', href: 'tel:+10000000000' },
  { Icon: MapPin,  label: 'Location', value: 'Canada',            href: null },
]

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formRef.current) return
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, { publicKey: EMAILJS_PUBLIC_KEY })
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="dark">
      {/* Header */}
      <section className="relative bg-background pt-40 pb-20 overflow-hidden">
        <div className="blob-cyan w-[400px] h-[400px] top-0 left-0 opacity-50" />
        <div className="blob-violet w-[400px] h-[400px] bottom-0 right-0 opacity-40" />
        <div className="max-w-container mx-auto px-6 text-center relative z-10">
          <div className="badge mx-auto mb-6">Get In Touch</div>
          <h1 className="text-h1 font-black text-on-surface">Contact Us</h1>
          <p className="text-body-lg text-on-surface-var mt-4 max-w-2xl mx-auto">
            Tell us about your project. We'll respond within one business day.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-h3 font-bold text-on-surface">Let's Talk</h2>
                <p className="text-body-md text-on-surface-var mt-3 leading-relaxed">
                  Whether you're exploring options or ready to start, we'd love to hear from you.
                </p>
              </div>

              {contactInfo.map(({ Icon, label, value, href }) => (
                <div key={label} className="glass rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface-var uppercase tracking-widest">{label}</p>
                    {href ? (
                      <a href={href} className="text-on-surface text-sm font-medium hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="text-on-surface text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass rounded-2xl p-5 flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 animate-pulse shrink-0" />
                <p className="text-sm text-on-surface-var">
                  <span className="text-emerald-400 font-semibold">Typically responds within 4 hours</span>
                  {' '}during business days (Mon–Fri, 9am–6pm ET).
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 glass rounded-2xl p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-emerald-400" />
                  </div>
                  <h3 className="text-h3 text-on-surface">Message Sent!</h3>
                  <p className="text-on-surface-var mt-2 text-body-md">We'll get back to you within one business day.</p>
                  <button onClick={() => setStatus('idle')} className="btn-glow mt-8 text-sm">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-label-sm text-on-surface-var uppercase tracking-widest mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text" name="from_name" required placeholder="Jane Smith"
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-on-surface placeholder:text-on-surface-var/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(76,215,246,0.1)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-label-sm text-on-surface-var uppercase tracking-widest mb-2">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email" name="from_email" required placeholder="jane@company.com"
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-on-surface placeholder:text-on-surface-var/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(76,215,246,0.1)] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-label-sm text-on-surface-var uppercase tracking-widest mb-2">Company</label>
                      <input
                        type="text" name="company" placeholder="Acme Corp"
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-on-surface placeholder:text-on-surface-var/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(76,215,246,0.1)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-label-sm text-on-surface-var uppercase tracking-widest mb-2">Service</label>
                      <select
                        name="service"
                        className="w-full px-4 py-3.5 bg-surface-container border border-white/10 rounded-xl text-sm text-on-surface focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(76,215,246,0.1)] transition-all"
                      >
                        <option value="">Select a service</option>
                        <option value="Data Analytics">Data Analytics</option>
                        <option value="Full Stack Development">Full Stack Development</option>
                        <option value="QA & Testing">QA &amp; Testing</option>
                        <option value="Multiple Services">Multiple Services</option>
                        <option value="Not Sure">Not Sure — Need Advice</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-label-sm text-on-surface-var uppercase tracking-widest mb-2">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message" required rows={5}
                      placeholder="Tell us about your project, timeline, and goals..."
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-on-surface placeholder:text-on-surface-var/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(76,215,246,0.1)] transition-all resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl">
                      <AlertCircle size={16} />
                      Failed to send. Try again or email us at info@techbroz.ca
                    </div>
                  )}

                  <button
                    type="submit" disabled={status === 'sending'}
                    className="btn-glow w-full justify-center text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>Send Message <Send size={16} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
