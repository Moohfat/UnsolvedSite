import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SERVICES = [
  { id: 1, title: 'Content Creation', desc: 'Engaging posts, reels, and long-form content that convert.' },
  { id: 2, title: 'Social Media Handling', desc: 'Strategy, scheduling & community management.' },
  { id: 3, title: 'Logo & Graphic Design', desc: 'Brand identities and visual systems.' },
  { id: 4, title: 'Visiting Card Design', desc: 'Print-ready, classy visiting card designs.' },
  { id: 5, title: 'Website Design', desc: 'Modern, responsive websites with UX focus.' },
  { id: 6, title: 'Website Maintenance', desc: 'Security, updates and uptime monitoring.' },
];

const PORTFOLIO = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Project ${i + 1}`,
  thumb: `https://picsum.photos/seed/unsolved${i + 1}/800/600`,
  category: i % 2 ? 'Web' : 'Design',
  description: 'Concept, design and delivery for a modern digital brand.'
}));

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const cardHover = { scale: 1.03, boxShadow: '0 12px 30px rgba(0,0,0,0.35)' };

export default function UnsolvedSite() {
  const [selected, setSelected] = useState(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1724] via-[#111827] to-[#081021] text-white antialiased">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/30 border-b border-black/20">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4 md:p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center font-bold">U</div>
            <div>
              <div className="text-lg font-semibold tracking-wide">Unsolved IT Solutions</div>
              <div className="text-xs text-cyan-200/70">Creative Minds. Smart Digital Solutions.</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Primary navigation">
            <a href="#services" className="hover:text-cyan-300">Services</a>
            <a href="#portfolio" className="hover:text-cyan-300">Portfolio</a>
            <a href="#testimonials" className="hover:text-cyan-300">Testimonials</a>
            <a href="#contact" className="hover:text-cyan-300">Contact</a>
            <button onClick={() => setQuoteOpen(true)} className="ml-2 px-4 py-2 rounded-2xl bg-cyan-500/90 hover:bg-cyan-400 transition" aria-label="Open quote form">Get a Quote</button>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setQuoteOpen(true)} className="px-3 py-2 rounded-lg bg-cyan-500/90" aria-label="Open quote form">Quote</button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.25, 0] }}
            transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute -left-40 -top-40 w-[480px] h-[480px] rounded-full bg-cyan-500 blur-3xl mix-blend-screen"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.14, 0] }}
            transition={{ duration: 7, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute -right-40 -bottom-40 w-[420px] h-[420px] rounded-full bg-cyan-300 blur-3xl mix-blend-screen"
          />
        </div>

        <div className="max-w-6xl mx-auto py-20 px-6 md:px-0 flex flex-col md:flex-row items-center gap-10">
          <motion.div initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="flex-1">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-cyan-400">Creative Minds. Smart Digital Solutions.</h1>
            <p className="mt-4 text-cyan-100/80 max-w-xl">We craft meaningful digital experiences — from eye-catching logos and visiting cards to fully responsive websites and continuous maintenance. Let us transform your brand story into tangible results.</p>
            <div className="mt-6 flex items-center gap-4">
              <button onClick={() => setQuoteOpen(true)} className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400/90 transition font-semibold" aria-label="Get a quote">Get a Quote</button>
              <a href="#portfolio" className="px-4 py-3 rounded-2xl border border-cyan-600/40 hover:bg-white/3 transition">View Portfolio</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-sm">
              <div className="text-xs text-cyan-200/70">Fast Delivery</div>
              <div className="text-xs text-cyan-200/70">Dedicated Support</div>
              <div className="text-xs text-cyan-200/70">Scalable Solutions</div>
            </div>
          </motion.div>

          <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="flex-1 w-full max-w-md bg-gradient-to-br from-[#041018]/40 via-transparent to-transparent border border-cyan-500/10 rounded-3xl p-4 backdrop-blur-sm shadow-2xl">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="w-full h-64 flex items-center justify-center bg-[#071021] text-5xl font-bold text-cyan-300">U</div>
              <div className="absolute left-4 bottom-4 bg-black/40 px-3 py-2 rounded-lg text-sm">Based in Udaipur</div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {SERVICES.slice(0, 4).map((s) => (
                <motion.div key={s.id} whileHover={cardHover} className="p-3 rounded-xl bg-black/20 border border-white/6">
                  <div className="text-sm font-semibold">{s.title}</div>
                  <div className="text-xs text-cyan-100/60 mt-1">{s.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-center">Our Services</motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center text-cyan-100/70 mt-2 max-w-2xl mx-auto">From creative assets to full-stack website solutions — we offer end-to-end services tailored to your goals.</motion.p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <motion.div key={s.id} whileHover={{ scale: 1.02 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-gradient-to-br from-[#0b1116] to-[#071021] border border-cyan-500/10">
              <div className="text-cyan-300 text-lg font-semibold mb-2">{s.title}</div>
              <div className="text-sm text-cyan-100/70">{s.desc}</div>
              <div className="mt-4">
                <button className="px-4 py-2 rounded-full bg-cyan-500/90 hover:bg-cyan-400/90" aria-label={`Learn more about ${s.title}`}>Learn More</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-center">Portfolio</motion.h2>
        <p className="text-center text-cyan-100/70 mt-2 max-w-2xl mx-auto">Selected works showcasing design & development craft.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((item) => (
            <motion.div key={item.id} whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden bg-[#08101a] border border-white/6 shadow-lg cursor-pointer" onClick={() => setSelected(item)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setSelected(item); }}>
              <div className="relative">
                <img src={item.thumb} alt={item.title} className="w-full h-48 object-cover" />
                <div className="absolute left-3 bottom-3 bg-black/50 px-3 py-1 rounded text-sm">{item.category}</div>
              </div>
              <div className="p-4">
                <div className="font-semibold">{item.title}</div>
                <div className="text-xs text-cyan-100/70 mt-1">{item.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-center">What Clients Say</motion.h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div key={i} whileHover={{ translateY: -6 }} className="p-6 rounded-2xl bg-[#071021]/60 border border-cyan-500/8">
              <div className="text-sm">“Excellent delivery and communication — highly recommended for digital branding!”</div>
              <div className="mt-4 font-semibold">Client {i}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-center">Get in touch</motion.h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-[#071021]/60 border border-cyan-500/8">
            <div className="text-cyan-300 font-semibold">Let's Start a Project</div>
            <p className="text-cyan-100/70 mt-2">Send a quick brief and we’ll respond within 24 hours. Prefer WhatsApp? Click the floating button.</p>

            <div className="mt-6 space-y-3">
              <div className="text-sm">Email: <a className="text-cyan-300" href="mailto:hello@unsolvedit.com">hello@unsolvedit.com</a></div>
              <div className="text-sm">Phone: <a className="text-cyan-300" href="tel:+911234567890">+91 12345 67890</a></div>
            </div>

            <div className="mt-6 flex gap-3">
              <a href="#" className="px-4 py-2 rounded-xl bg-white/5">Instagram</a>
              <a href="#" className="px-4 py-2 rounded-xl bg-white/5">Facebook</a>
            </div>
          </motion.div>

          <motion.form initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-[#071021]/60 border border-cyan-500/8" onSubmit={(e) => { e.preventDefault(); alert('Thanks — form submitted (demo).'); }}>
            <div className="grid grid-cols-1 gap-3">
              <input name="name" required className="p-3 rounded-lg bg-transparent border border-white/6" placeholder="Your name" />
              <input name="email" required type="email" className="p-3 rounded-lg bg-transparent border border-white/6" placeholder="Email" />
              <input name="phone" className="p-3 rounded-lg bg-transparent border border-white/6" placeholder="Phone (optional)" />
              <textarea name="message" required className="p-3 rounded-lg bg-transparent border border-white/6" placeholder="Tell us about your project" rows={5} />
              <div className="flex items-center justify-between">
                <button type="submit" className="px-5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400">Send Message</button>
                <div className="text-xs text-cyan-100/60">We reply in 24 hours</div>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      <footer className="mt-12 border-t border-white/6 bg-gradient-to-t from-transparent to-black/10">
        <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-bold">U</div>
            <div>
              <div className="text-sm">Unsolved IT Solutions</div>
              <div className="text-xs text-cyan-100/60">© 2025. All Rights Reserved.</div>
            </div>
          </div>

          <div className="text-sm text-cyan-100/70">Made with ♥ for small businesses</div>
        </div>
      </footer>

      <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed right-6 bottom-6 z-50">
        <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500 to-cyan-400 shadow-xl transform hover:scale-105 transition">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21.7 2.3C19.3 -0.1 15.8 -0.2 13.2 2.3L11.9 3.6L13.1 4.8C13.8 5.5 13.8 6.7 13.1 7.4L12 8.5L10.5 7C9.9 6.4 9 6 8 6C6.3 6 5 7.3 5 9C5 10.1 5.4 11.1 6.1 11.7L7 12.6L5 16L8.4 14.1L9.3 15C10 15.6 11 16 12.1 16C13.8 16 15.1 14.7 15.1 13C15.1 12 14.7 11.1 14.1 10.4L15.2 9.3C15.9 8.6 16 7.5 15.3 6.8L15 6.5C17.6 3.9 18.1 3.6 21.7 2.3Z" fill="white"/></svg>
        </div>
      </a>

      {quoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18 }} className="w-full max-w-2xl bg-[#071021] p-6 rounded-2xl border border-cyan-500/10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">Request a Quote</h3>
                <p className="text-cyan-100/70">Tell us about your project and we'll reply with a tailored plan.</p>
              </div>
              <button onClick={() => setQuoteOpen(false)} className="text-sm px-3 py-2" aria-label="Close quote form">Close</button>
            </div>

            <form className="mt-4 grid grid-cols-1 gap-3" onSubmit={(e) => { e.preventDefault(); alert('Quote request sent (demo)'); setQuoteOpen(false); }}>
              <input name="name" required placeholder="Name" className="p-3 rounded-lg bg-transparent border border-white/6" />
              <input name="email" required type="email" placeholder="Email" className="p-3 rounded-lg bg-transparent border border-white/6" />
              <textarea name="details" required placeholder="Project details" rows={4} className="p-3 rounded-lg bg-transparent border border-white/6" />
              <div className="flex justify-end">
                <button type="submit" className="px-5 py-3 rounded-2xl bg-cyan-500">Send Request</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.18 }} className="w-full max-w-3xl bg-[#071021] rounded-2xl border border-cyan-500/10 overflow-hidden">
            <div className="relative">
              <img src={selected.thumb} alt={selected.title} className="w-full h-64 object-cover" />
              <button onClick={() => setSelected(null)} className="absolute right-4 top-4 bg-black/40 px-3 py-2 rounded" aria-label="Close project modal">Close</button>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">{selected.title}</h3>
              <p className="mt-2 text-cyan-100/70">{selected.description}</p>
              <div className="mt-4">
                <button className="px-4 py-2 rounded-2xl bg-cyan-500">View Case Study</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
