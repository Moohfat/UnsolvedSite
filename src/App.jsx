import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Logo from "./components/Logo";
import BackgroundCanvas from "./components/BackgroundCanvas";
import logo from './assets/logo.png';
import sanjayImg from "./assets/sanjaysolanki.png";
import bunteaImg from "./assets/buntea.png";
import { Phone, Mail } from "lucide-react";
import yashiImg from "./assets/yashi.png";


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
<>
  <BackgroundCanvas />
    <header className="max-w-6xl mx-auto flex items-center justify-between py-6 px-6">
      <div className="flex items-center gap-3">
        <Logo />
        <div className="text-s text-cyan-200/70">
          Creative Minds. Smart Digital Solutions.
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Primary navigation">
        <a href="#services" className="hover:text-cyan-300">Services</a>
        <a href="#portfolio" className="hover:text-cyan-300">Portfolio</a>
        <a href="#testimonials" className="hover:text-cyan-300">Testimonials</a>
        <a href="#contact" className="hover:text-cyan-300">Contact</a>
        <button
          onClick={() => setQuoteOpen(true)}
          className="ml-2 px-4 py-2 rounded-2xl bg-cyan-500/90 hover:bg-cyan-400 transition"
          aria-label="Open quote form"
        >
          Get a Quote
        </button>
      </nav>

      <div className="md:hidden">
        <button
          onClick={() => setQuoteOpen(true)}
          className="px-3 py-2 rounded-lg bg-cyan-500/90"
          aria-label="Open quote form"
        >
          Quote
        </button>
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
              <div className="overflow-hidden rounded-2xl h-48 w-full shadow-lg shadow-cyan-500/20">
  <iframe
     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14687.615694304268!2d72.54271275541991!3d23.027299599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84fa08cd4e4b%3A0x1a4593ed88b2e66c!2sLaw%20Garden!5e0!3m2!1sen!2sin!4v1762073575509!5m2!1sen!2sin" 
width="100%"
    height="100%"
    className="rounded-2xl"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>

              <div className="absolute left-4 bottom-4 bg-black/40 px-3 py-2 rounded-lg text-sm">Based in Ahmedabad</div>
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
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl font-bold text-center"
        >
          Our Services
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-cyan-100/70 mt-2 max-w-2xl mx-auto"
        >
          From creative assets to full-stack website solutions — we offer
          end-to-end services tailored to your goals.
        </motion.p>

        {/* 🌟 Stacked → Expand on Hover + Glow on Card Hover */}
        {(() => {
          const [expanded, setExpanded] = React.useState(false);
          const [hoveredCard, setHoveredCard] = React.useState(null);

          return (
            <motion.div
              className="mt-8 relative flex flex-wrap justify-center"
              onHoverStart={() => setExpanded(true)}
              onHoverEnd={() => setExpanded(false)}
              style={{ minHeight: "420px" }}
            >
              {SERVICES.map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  onHoverStart={() => setHoveredCard(s.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  animate={
                    expanded
                      ? {
                          x: (i % 3) * 320 - 320,
                          y: Math.floor(i / 3) * 200,
                          rotate: 0,
                          scale: hoveredCard === s.id ? 1.05 : 1,
                          zIndex: hoveredCard === s.id ? 15 : 5,
                        }
                      : {
                          x: 0,
                          y: 0,
                          rotate: i * 5 - 10,
                          scale: 0.95,
                          zIndex: 10 - i,
                        }
                  }
                  transition={{ type: "spring", stiffness: 70, damping: 12 }}
                  className={`absolute w-[300px] p-6 rounded-2xl bg-gradient-to-br from-[#0b1116] to-[#071021] border border-cyan-500/10 shadow-lg ${
                    hoveredCard === s.id
                      ? "shadow-[0_0_25px_4px_rgba(34,211,238,0.6)] border-cyan-400/60"
                      : "shadow-[0_0_10px_rgba(0,0,0,0.3)]"
                  }`}
                >
                  <div className="text-cyan-300 text-lg font-semibold mb-2">
                    {s.title}
                  </div>
                  <div className="text-sm text-cyan-100/70">{s.desc}</div>
                  <div className="mt-4">
                    <button className="px-4 py-2 rounded-full bg-cyan-500/90 hover:bg-cyan-400/90 transition">
                      Learn More
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          );
        })()}
      </section>



{/* 💎 About Us Section */}
<section
  id="about"
  className="relative z-10 py-20 px-6 md:px-16 text-white max-w-6xl mx-auto"
>
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"
  >
    About Us
  </motion.h2>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 
               bg-transparent backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl"
  >
    {/* 🖼️ Glowing Image Section */}
    <motion.div
      className="relative flex-shrink-0"
      animate={{
        scale: [1, 1.03, 1],
        boxShadow: [
          "0 0 25px rgba(0,255,255,0.2)",
          "0 0 50px rgba(0,255,255,0.5)",
          "0 0 25px rgba(0,255,255,0.2)",
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* ✅ Fixed: Added wrapper with rounded corners + overflow-hidden */}
      <div className="rounded-3xl overflow-hidden">
        <img
          src={yashiImg}
          alt="Yashi Singh"
          className="w-56 h-56 md:w-64 md:h-64 object-cover border-none shadow-[0_0_30px_rgba(0,255,255,0.4)]"
        />
      </div>

      {/* 💫 Soft radial glow behind image */}
      <div className="absolute inset-0 rounded-3xl blur-2xl opacity-60 bg-cyan-500/30 -z-10" />
    </motion.div>

    {/* 📝 About Text */}
    <div className="max-w-2xl text-center md:text-left">
      <h3 className="text-2xl font-semibold text-cyan-300 mb-2">Yashi Singh</h3>
      <p className="text-gray-300 text-sm mb-6">Founder & Creative Director</p>
      <p className="text-gray-300 leading-relaxed text-lg">
        Welcome to{" "}
        <span className="text-cyan-400 font-semibold">Unsolved IT Solutions</span>,
        where creativity meets technology. We specialize in modern web design,
        branding, and digital marketing — helping brands build their online presence
        with style, strategy, and innovation.
      </p>
      <p className="text-gray-400 mt-4">
        With a strong eye for design and a passion for perfection, Yashi ensures
        each project reflects both aesthetics and performance — bringing every idea
        to life with a touch of creativity and precision.
      </p>
    </div>
  </motion.div>
</section>



      {/* OUR WORK SECTION */}
<section
  id="portfolio"
  className="py-16 bg-transparent text-white backdrop-blur-sm"
>
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-cyan-300 drop-shadow-lg">
      Our Work
    </h2>

    <div className="grid md:grid-cols-2 gap-10">
      {/* Sanjay Solanki Photography */}
      <div className="rounded-2xl border border-cyan-500/20 bg-white/5 backdrop-blur-md shadow-lg overflow-hidden transition-all hover:scale-[1.02] hover:shadow-cyan-400/30">
        <div className="overflow-hidden">
          <img
            src={sanjayImg}
            alt="Sanjay Solanki Photography Preview"
            className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold text-cyan-300">
            Sanjay Solanki Photography
          </h3>
          <p className="text-sm text-cyan-100/80 mt-2">
            A professional wedding photography portfolio showcasing elegant
            storytelling and timeless moments.
          </p>
          <a
            href="https://www.sanjaysolankiphotography.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-4 py-2 bg-cyan-600/20 border border-cyan-400/40 rounded-lg text-cyan-300 hover:bg-cyan-400/20 transition"
          >
            Visit Website →
          </a>
        </div>
      </div>

      {/* Buntea Café */}
      <div className="rounded-2xl border border-cyan-500/20 bg-white/5 backdrop-blur-md shadow-lg overflow-hidden transition-all hover:scale-[1.02] hover:shadow-cyan-400/30">
        <div className="overflow-hidden">
          <img
            src={bunteaImg}
            alt="Buntea Cafe Instagram Preview"
            className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold text-cyan-300">
            Buntea Café
          </h3>
          <p className="text-sm text-cyan-100/80 mt-2">
            Cozy café brand with creative drinks and aesthetic vibes.
            Social-first storytelling via Instagram.
          </p>
          <a
            href="https://www.instagram.com/cafe_buntea/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-4 py-2 bg-cyan-600/20 border border-cyan-400/40 rounded-lg text-cyan-300 hover:bg-cyan-400/20 transition"
          >
            Visit Instagram →
          </a>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* 🌟 Testimonials Section */}
<section id="testimonials" className="max-w-6xl mx-auto px-6 py-16 relative text-center">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-4xl font-bold text-cyan-400 mb-6"
  >
    What Clients Say
  </motion.h2>

  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      {
        name: "Sanjay S — Wedding Photographer, Udaipur",
        feedback:
          "Exceptional photography and editing quality! The professionalism and creativity were top-notch.",
      },
      {
        name: "Rishi M — owner, Buntea Cafe",
        feedback:
          "They transformed our brand’s online presence beautifully. Highly recommended for social media and digital branding.",
      },
      {
        name: "Devendra S — Entrepreneur",
        feedback:
          "Amazing experience working with the team — fast delivery and great communication throughout the project.",
      },
    ].map((client, i) => (
      <motion.div
        key={i}
        whileHover={{ translateY: -8 }}
        className="relative group p-6 rounded-2xl bg-[#071021]/60 border border-cyan-500/10 overflow-hidden"
      >
        {/* 💫 Glowing hover background */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-2xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(0,255,255,0.4) 0%, rgba(0,255,255,0.1) 60%, transparent 100%)",
            boxShadow: "0 0 25px 10px rgba(0,255,255,0.3)",
          }}
        />

        {/* 💡 Subtle animated glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-70 blur-3xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,255,255,0.4), transparent 70%)",
          }}
        />

        {/* 💬 Client Feedback */}
        <div className="relative z-10">
          <div className="text-sm text-cyan-100/90 italic">
            “{client.feedback}”
          </div>
          <div className="mt-4 font-semibold text-cyan-300">
            — {client.name}
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>

{/* 📬 CONTACT SECTION */}
<section id="contact" className="max-w-6xl mx-auto py-16 px-6 text-white">
  <h2 className="text-center text-3xl md:text-4xl font-bold mb-12 text-cyan-200">
    Get in touch
  </h2>

  <div className="grid md:grid-cols-2 gap-8">
    {/* Left Side */}
    <div className="p-6 border border-cyan-400/30 rounded-2xl bg-transparent backdrop-blur-sm">
      <h3 className="text-xl font-semibold text-cyan-300 mb-2">
        Let’s Start a Project
      </h3>
      <p className="text-cyan-100/80 mb-6">
        Send a quick brief and we’ll respond within 24 hours.
        Prefer WhatsApp? Click the floating button.
      </p>

      {/* EMAIL — floating mailbox bubble */}
      <motion.div
        className="relative flex items-center mb-4 group cursor-pointer"
        initial="initial"
        whileHover="hovered"
      >
        <a
          href="mailto:yashi@icloud.com"
          className="text-cyan-300 hover:text-cyan-200 transition text-base flex items-center gap-2"
        >
          <Mail className="w-10 h-5 text-cyan-400" />
          yashi@icloud.com
        </a>

        {/* Floating mailbox bubble appears on right side */}
        <motion.div
          variants={{
            initial: { opacity: 0, x: -10, y: 0, scale: 0.8 },
            hovered: {
              opacity: 5,
              x: -300,
              y: [0, -4, 0],
              scale: 1,
              transition: {
                duration: 0.5,
                ease: "easeOut",
                y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
              },
            },
          }}
          className="absolute left-full ml-3 w-40 px-3 py-1 rounded-md bg-[#071021]/70 border border-cyan-400/50 text-cyan-300 text-sm shadow-lg shadow-cyan-500/30 backdrop-blur-md"
        >
          📬 Send an email
        </motion.div>
      </motion.div>

      {/* PHONE — shaking ringing animation */}
      <motion.div
        className="relative flex items-center mb-6 group cursor-pointer"
        initial="initial"
        whileHover="ringing"
      >
        <a
          href="tel:+916376130416"
          className="text-cyan-300 hover:text-cyan-200 transition text-base flex items-center gap-5"
        >
          <motion.span
            variants={{
              initial: { rotate: 0 },
              ringing: {
                rotate: [0, -25, 25, -20, 20, 0],
                transition: { duration: 0.6, repeat: Infinity },
              },
            }}
            className="inline-block"
          >
            📞
          </motion.span>
          +91 63761 30416
        </a>
      </motion.div>

      {/* Social Buttons */}
      <div className="flex gap-4">
        <a
          href="#"
          className="px-4 py-2 rounded-lg bg-transparent border border-cyan-500/40 hover:bg-cyan-600/40 transition text-white"
        >
          Instagram
        </a>
        <a
          href="#"
          className="px-4 py-2 rounded-lg bg-transparent border border-cyan-500/40 hover:bg-cyan-600/40 transition text-white"
        >
          Facebook
        </a>
      </div>
    </div>

    {/* Right Side (Form) */}
    <form
      className="p-6 border border-cyan-400/30 rounded-2xl bg-transparent backdrop-blur-sm flex flex-col gap-4"
    >
      <input
        type="text"
        placeholder="Your name"
        className="px-4 py-3 rounded-md bg-transparent border border-cyan-500/40 focus:outline-none focus:border-cyan-400 transition"
      />
      <input
        type="email"
        placeholder="Email"
        className="px-4 py-3 rounded-md bg-transparent border border-cyan-500/40 focus:outline-none focus:border-cyan-400 transition"
      />
      <input
        type="tel"
        placeholder="Phone (optional)"
        className="px-4 py-3 rounded-md bg-transparent border border-cyan-500/40 focus:outline-none focus:border-cyan-400 transition"
      />
      <textarea
        placeholder="Tell us about your project"
        rows="4"
        className="px-4 py-3 rounded-md bg-transparent border border-cyan-500/40 focus:outline-none focus:border-cyan-400 transition"
      />
      <button
        type="submit"
        className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-md transition"
      >
        Send Message
      </button>
      <div className="text-right text-xs text-cyan-100/70">
        We reply in 24 hours
      </div>
    </form>
  </div>
</section>


      <footer className="mt-12 border-t border-white/6 bg-gradient-to-t from-transparent to-black/10">
        <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
  <img
    src={logo}
    alt="Unsolved IT Solutions Logo"
    className="w-10 h-10 object-contain rounded-full"
  />
  <div>
    <div className="text-sm font-semibold">Unsolved IT Solutions</div>
    <div className="text-xs text-cyan-100/60">© 2025. All Rights Reserved.</div>
  </div>
</div>


          <div className="text-sm text-cyan-100/70">Made with ♥ for small businesses</div>
        </div>
      </footer>

      <a href="https://wa.me/916376130416" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed right-6 bottom-6 z-50">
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
    </>
  );
}
