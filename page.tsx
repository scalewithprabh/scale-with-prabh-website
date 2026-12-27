"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check,
  ChevronDown, ChevronRight, Globe2, Instagram, Linkedin, Mail,
  MapPin, Menu, MessageCircle, MousePointer2, PenTool, Search,
  ShoppingBag, Sparkles, Target, TrendingUp, X, Facebook, Video,
  Megaphone, Palette, MonitorSmartphone, Send, Zap
} from "lucide-react";

const PHONE = "917973114709";
const EMAIL = "prabhjot8603@gmail.com";
const INSTAGRAM = "https://www.instagram.com/scale.with.prabh/";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61598081185908";
const LINKEDIN = "https://www.linkedin.com/in/prabhjot-kaur-63814243b/";

const services = [
  { n: "01", title: "Search Engine Optimization", tag: "SEO", desc: "Build long-term visibility with thoughtful keyword research, on-page improvements and search-friendly content.", icon: Search },
  { n: "02", title: "E-commerce Growth", tag: "ONLINE STORE", desc: "Create a smoother shopping experience with clear product journeys, conversion-focused pages and store strategy.", icon: ShoppingBag },
  { n: "03", title: "Website Design", tag: "WEB EXPERIENCE", desc: "Modern, responsive websites that communicate your value and make it easy for customers to take action.", icon: MonitorSmartphone },
  { n: "04", title: "Social Media Handling", tag: "SOCIAL", desc: "Consistent content planning, publishing and brand communication built around your audience and goals.", icon: Instagram },
  { n: "05", title: "Content Creation", tag: "CREATIVE", desc: "Scroll-stopping ideas, reels, graphics and brand storytelling with a clear purpose behind every post.", icon: Video },
  { n: "06", title: "Meta Ads", tag: "PAID CAMPAIGNS", desc: "Plan and manage Facebook and Instagram campaigns with audience-focused creative and performance tracking.", icon: Megaphone },
  { n: "07", title: "Local SEO", tag: "LOCAL VISIBILITY", desc: "Help nearby customers discover your business through local search strategy and Google Business Profile optimisation.", icon: MapPin }
];

const steps = [
  ["01", "Discover", "We understand your business, goals, audience and project requirements."],
  ["02", "Design", "We create a thoughtful visual direction and plan your digital experience."],
  ["03", "Develop", "We turn the approved direction into responsive, functional digital work."],
  ["04", "Launch", "We review, test and prepare your project for its official launch."]
];

const faqs = [
  ["What services does Scale with Prabh provide?", "We work across SEO, local SEO, e-commerce, website design, social media handling, content creation and Meta Ads. The right mix depends on your business goals."],
  ["Do you work with small and local businesses?", "Yes. We welcome enquiries from local businesses, startups and growing brands that want to improve their online presence."],
  ["Can I request a custom package?", "Absolutely. Share your goals, required services and timeline through the enquiry form or WhatsApp. A suitable scope can then be discussed."],
  ["How long does a website project take?", "Timelines depend on the number of pages, content readiness and functionality. We confirm a realistic timeline after understanding the project."],
  ["Do you provide website and SEO together?", "Yes. Website design and SEO can be planned together so the site structure, content and search foundations support each other."],
  ["How do I get started?", "Send an enquiry with your name, contact details and service requirement. We'll use it to understand what you need and discuss the next step."]
];


const projects = [
  {
    no: "01",
    type: "WEBSITE DESIGN · LOCAL SEO",
    title: "KHRAOUD FITNESS",
    desc: "A portfolio website project demonstrating fitness website design, WordPress development, on-page SEO and local search optimization for a fitness business in Ludhiana.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    label: "Fitness website design and local SEO portfolio project by Scale with Prabh"
  },
  {
    no: "02",
    type: "SOCIAL MEDIA · GRAPHIC DESIGN",
    title: "SOCIAL CONTENT STUDIO",
    desc: "A creative portfolio showcasing social media graphic design, visual branding, content planning and engaging social media creatives.",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=85",
    label: "Social media graphic design and content creation portfolio by Scale with Prabh"
  },
  {
    no: "03",
    type: "SEO · CONTENT STRATEGY",
    title: "SEARCH VISIBILITY",
    desc: "A digital marketing practice project covering keyword research, on-page SEO, Google Search Console and search visibility optimization.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    label: "SEO keyword research and Google Search Console portfolio project by Scale with Prabh"
  }
];


function whatsapp(message: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", details: "" });

  const nav = [
    ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
    ["Our Work", "#work"], ["Process", "#process"], ["Blog", "#insights"], ["Contact", "#contact"]
  ];

  function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const msg = `Hello Scale with Prabh! I would like to discuss a project.%0A%0AName: ${form.name}%0AEmail: ${form.email}%0AContact: ${form.phone}%0AService: ${form.service}%0ADetails: ${form.details}`;
    window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <div className="announcement"><span className="pulse-dot" /> NOW OPEN FOR SELECT PROJECT ENQUIRIES <span className="announce-line" /> LUDHIANA · INDIA</div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Scale with Prabh home">
          <span className="brand-mark">S<span>/</span>P</span>
          <span className="brand-copy"><b>scale with prabh</b><small>DIGITAL GROWTH AGENCY</small></span>
        </a>
        <nav className="desktop-nav">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15}/></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero" id="home">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <div className="eyebrow"><span className="eyebrow-mark">✳</span> CREATIVE STRATEGY. DIGITAL GROWTH.</div>
            <h1>Make your brand<br/>impossible to <em>ignore.</em></h1>
            <p className="hero-lede">Thoughtful digital marketing, standout creative and modern web experiences to help your business show up, connect and grow.</p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#contact">Start a project <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#services">Explore services <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-note"><span className="mini-stars">✳ ✳ ✳</span><span>Strategy-led. Creative-minded. Built around your goals.</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15 }}>
            <div className="visual-frame">
              <div className="visual-top"><span>SWP / CREATIVE STUDIO</span><span>01 — 07</span></div>
              <div className="visual-image"><img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=90" alt="Creative brand design workspace"/><div className="image-overlay" /></div>
              <div className="visual-caption"><span>IDEAS INTO IMPACT</span><b>Think. Create. Scale.</b></div>
              <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            </div>
            <div className="float-card float-top"><span className="float-icon"><TrendingUp size={18}/></span><span><b>Growth mindset</b><small>Every detail has a purpose</small></span></div>
            <div className="float-card float-bottom"><span className="float-number">07</span><span><b>Core services</b><small>One connected digital approach</small></span></div>
            <div className="hero-stamp">SCALE<br/><span>WITH</span><br/>PRABH<span className="stamp-star">✳</span></div>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-track"><i/></span><span>01 / 07</span></div>
      </section>

      <section className="ticker" aria-label="Services"><div className="ticker-track">{["SEO", "WEBSITE DESIGN", "SOCIAL MEDIA", "E-COMMERCE", "CONTENT CREATION", "META ADS", "LOCAL SEO", "SEO", "WEBSITE DESIGN", "SOCIAL MEDIA"].map((t,i)=><span key={i}>{t}<b>✳</b></span>)}</div></section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker"><span>01 / THE BRAND</span><span>ABOUT SCALE WITH PRABH</span></div>
        <div className="intro-grid">
          <h2>Good marketing<br/>does more than<br/><em>look good.</em></h2>
          <div className="intro-text"><p className="large-copy">It makes people notice, understand and remember your brand.</p><p>Scale with Prabh is a growing digital growth brand based in Ludhiana, Punjab. Founded by <strong>Prabjot Kaur</strong>, it brings creative thinking and practical digital marketing together to help businesses build a stronger online presence.</p><p>Built on hard work, continuous learning and dedication, the approach is simple: understand the business first, create with purpose, and keep improving with every project.</p><a className="under-link" href="#contact">Let&apos;s build your presence <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="principles"><div><span>01</span><b>Care in every detail</b><small>Thoughtful work, not rushed templates.</small></div><div><span>02</span><b>Clear communication</b><small>Honest conversations at every step.</small></div><div><span>03</span><b>Growth with purpose</b><small>Creative decisions tied to real goals.</small></div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-kicker"><span>02 / WHAT WE DO</span><span>OUR SERVICES</span></div>
        <div className="section-heading"><div><h2>Digital solutions<br/>for <em>real growth.</em></h2></div><p>From being discovered on Google to creating content people want to engage with, bring your digital essentials together in one place.</p></div>
        <div className="service-grid">{services.map((s,i)=>{const Icon=s.icon;return <motion.a href="#contact" className="service-card" key={s.n} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.06,duration:.5}}><div className="service-card-top"><span>{s.n} / SERVICE</span><Icon size={23}/></div><div className="service-icon"><Icon size={26}/></div><span className="service-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p><div className="card-arrow"><ArrowUpRight size={18}/></div></motion.a>})}</div>
      </section>

      <section className="feature-band">
        <div className="feature-photo"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Modern creative workspace"/></div>
        <div className="feature-content"><div className="section-kicker light"><span>03 / THE DIFFERENCE</span><span>WHY SCALE WITH PRABH</span></div><h2>Creative energy.<br/><em>Clear direction.</em></h2><p>Every business has a different story. We take time to understand yours and shape digital work around your audience, your goals and your brand personality.</p><ul><li><Check size={16}/> Strategy before execution</li><li><Check size={16}/> Creative built for your audience</li><li><Check size={16}/> Responsive, user-friendly experiences</li><li><Check size={16}/> Clear communication and collaboration</li></ul><a className="btn btn-outline-light" href="#contact">Tell us what you need <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-kicker"><span>04 / HOW WE WORK</span><span>OUR DEVELOPMENT PROCESS</span></div>
        <div className="section-heading"><h2>From your idea<br/>to <em>reality.</em></h2><p>A clear, collaborative process that keeps your project moving from the first conversation to the final launch.</p></div>
        <div className="process-grid">{steps.map(([n,title,desc],i)=><motion.div className="process-step" key={n} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12}}><div className="process-number">{n}<span><ArrowUpRight size={17}/></span></div><h3>{title}</h3><p>{desc}</p></motion.div>)}</div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker"><span>05 / SELECTED PROJECTS</span><span>OUR WORK</span></div>
        <div className="section-heading"><h2>Made with care.<br/><em>Built with purpose.</em></h2><p>A look at selected practice and creative projects. Each project is presented honestly with its scope and role.</p></div>
        <div className="project-grid">{projects.map((p,i)=><motion.article className={`project-card project-${i+1}`} key={p.no} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><a href={i===0?"https://mediumspringgreen-giraffe-433536.hostingersite.com/":"#contact"} target={i===0?"_blank":undefined} rel="noreferrer" className="project-image"><img src={p.img} alt={p.label}/><span className="project-view">VIEW PROJECT <ArrowUpRight size={17}/></span></a><div className="project-meta"><span>{p.type}</span><span>/{p.no}</span></div><h3>{p.title}</h3><p>{p.desc}</p></motion.article>)}</div>
        <p className="project-note">Project imagery is illustrative where original screenshots are not yet available. Replace with actual project visuals before launch.</p>
      </section>

      <section className="custom-cta">
        <div className="custom-orb"><Sparkles size={34}/></div><div className="section-kicker light"><span>06 / MADE FOR YOUR GOALS</span><span>CUSTOM DIGITAL SOLUTIONS</span></div><h2>Have something<br/><em>unique in mind?</em></h2><p>Not every business fits into a predefined package. Let&apos;s discuss your vision and shape a digital solution around your goals.</p><div className="custom-actions"><a className="btn btn-gold" href={whatsapp("Hi Scale with Prabh! I'd like to discuss a custom digital project.")} target="_blank" rel="noreferrer">Discuss your project <ArrowUpRight size={17}/></a><a className="btn btn-outline-light" href="#contact">Send an inquiry <ArrowRight size={17}/></a></div></section>

      <section className="insights section-pad" id="insights">
        <div className="section-kicker"><span>07 / IDEAS & INSIGHTS</span><span>THE BLOG</span></div>
        <div className="section-heading"><h2>Small insights.<br/><em>Smarter growth.</em></h2><p>Practical notes on search, content and building a better digital presence. More articles will be added as the blog grows.</p></div>
        <div className="blog-grid">
          <article className="blog-card"><div className="blog-img blog-img-one"><img src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=85" alt="SEO planning"/></div><span>SEO / 5 MIN READ</span><h3>Why local SEO matters for small businesses</h3><p>How a clear local presence can help nearby customers find and understand your business.</p><a href="https://www.google.com/business/" target="_blank" rel="noreferrer">Explore the topic <ArrowUpRight size={15}/></a></article>
          <article className="blog-card"><div className="blog-img blog-img-two"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85" alt="Content strategy planning"/></div><span>CONTENT / 4 MIN READ</span><h3>Plan content with a purpose, not just a calendar</h3><p>Build a content rhythm around audience questions, brand goals and useful ideas.</p><a href="#contact">Discuss content strategy <ArrowUpRight size={15}/></a></article>
          <article className="blog-card"><div className="blog-img blog-img-three"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85" alt="Website analytics"/></div><span>WEBSITES / 6 MIN READ</span><h3>What makes a business website feel trustworthy?</h3><p>Clear messaging, useful information, mobile-friendly design and simple next steps.</p><a href="#contact">Build a better website <ArrowUpRight size={15}/></a></article>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-kicker"><span>08 / GOOD TO KNOW</span><span>FREQUENTLY ASKED QUESTIONS</span></div>
        <div className="faq-layout"><div><h2>Questions?<br/><em>Clarity first.</em></h2><p>Here are a few things businesses often want to know before starting a project.</p><a className="under-link" href={whatsapp("Hi Scale with Prabh, I have a question about your services.")} target="_blank" rel="noreferrer">Ask us directly <MessageCircle size={16}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${activeFaq===i?"open":""}`} key={q}><button onClick={()=>setActiveFaq(activeFaq===i?null:i)}><span>{q}</span><ChevronDown size={19}/></button><AnimatePresence>{activeFaq===i&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-kicker"><span>09 / LET&apos;S CONNECT</span><span>START YOUR PROJECT</span></div>
        <div className="contact-grid"><div className="contact-copy"><h2>Have a project<br/>in mind? <em>Let&apos;s build.</em></h2><p>Tell us about your idea and let&apos;s create something thoughtful for your business.</p><div className="contact-details"><a href={`mailto:${EMAIL}`}><Mail size={18}/><span><small>EMAIL</small>{EMAIL}</span><ArrowUpRight size={16}/></a><a href={whatsapp("Hi Scale with Prabh! I'd like to discuss a project.")} target="_blank" rel="noreferrer"><MessageCircle size={18}/><span><small>WHATSAPP</small>+91 79731 14709</span><ArrowUpRight size={16}/></a><div><MapPin size={18}/><span><small>LOCATION</small>Ludhiana, Punjab, India</span></div></div><div className="social-row"><a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook/></a><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></div>
          <form className="contact-form" onSubmit={submitForm}><div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 — 05</span></div><label>Your name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><div className="form-two"><label>Your email *<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Contact number *<input type="tel" required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91"/></label></div><label>Service required *<select required value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option value="">Select a service</option>{services.map(s=><option key={s.n}>{s.title}</option>)}<option>Custom digital solution</option><option>Not sure yet</option></select></label><label>Tell us about your project<textarea rows={4} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="A little about your business, goals and timeline..."/></label><button className="btn btn-gold form-submit" type="submit">Send enquiry on WhatsApp <Send size={16}/></button><small className="privacy-note">Your details will be used only to respond to your enquiry. Submitting opens WhatsApp with your message ready to send.</small></form></div>
      </section>

      <section className="final-cta"><span className="final-kicker">SCALE WITH PRABH / LUDHIANA, INDIA</span><h2>Let&apos;s make your<br/><em>next move count.</em></h2><a href={whatsapp("Hi Scale with Prabh! Thank you for sharing your website. I'd like to connect about a project.")} target="_blank" rel="noreferrer" className="round-cta"><ArrowUpRight size={30}/></a></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark">S<span>/</span>P</span><span className="brand-copy"><b>scale with prabh</b><small>DIGITAL GROWTH AGENCY</small></span></a><p>Creative strategy and digital solutions to help brands build a stronger online presence.</p><div className="footer-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram/></a><a href={FACEBOOK} target="_blank" rel="noreferrer"><Facebook/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin/></a></div></div><div className="footer-col"><h4>EXPLORE</h4><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#work">Our work</a><a href="#insights">Blog</a><a href="#contact">Contact</a></div><div className="footer-col"><h4>SERVICES</h4>{services.map(s=><a href="#services" key={s.n}>{s.title}</a>)}</div><div className="footer-col footer-contact"><h4>GET IN TOUCH</h4><p>Have a question or an idea? Let&apos;s talk.</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={whatsapp("Hi Scale with Prabh!")} target="_blank" rel="noreferrer">+91 79731 14709</a><span>Ludhiana, Punjab, India</span><a className="footer-whatsapp" href={whatsapp("Hi Scale with Prabh! I'd like to discuss a project.")} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SCALE WITH PRABH. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a><span>BUILT WITH CREATIVITY & PURPOSE.</span></div></footer>
    </main>
  );
}
