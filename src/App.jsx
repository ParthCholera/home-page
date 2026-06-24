import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Clock,
  Code2,
  Cpu,
  Eye,
  Gauge,
  Globe2,
  Mail,
  MapPin,
  Megaphone,
  Monitor,
  Phone,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Zap
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navItems = ["Home", "About", "Services", "Portfolio", "Case Studies", "Blog", "Hiring", "Contact"];

const stats = [
  ["150", "Projects Completed"],
  ["8", "Years Experience"],
  ["16", "Team Members"],
  ["40", "Happy Clients"]
];

const whyCards = [
  {
    icon: Sparkles,
    title: "AI & Automation Solutions",
    text: "Boost productivity with AI agents, chatbots, workflow automation, n8n, HubSpot, and GoHighLevel solutions."
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    text: "Build scalable, secure, and business-focused software tailored to business goals."
  },
  {
    icon: Monitor,
    title: "Web & Mobile Development",
    text: "Create responsive websites and feature-rich mobile applications."
  },
  {
    icon: BarChart3,
    title: "SEO & Digital Growth",
    text: "Increase visibility and generate leads through SEO, social media, optimization, and PPC."
  },
  {
    icon: ShieldCheck,
    title: "Trusted Technology Partner",
    text: "Our experienced team combines innovation, expertise, and a client-focused approach."
  }
];

const services = [
  ["Frontend Development", "High-performance interfaces built for usability, accessibility, and modern responsive experiences.", Monitor],
  ["Backend Development", "Reliable APIs, databases, integrations, and cloud-ready architectures for growing products.", Cpu],
  ["AI Automation Solutions", "AI agents, workflow automation, n8n flows, CRM automation, and chatbot systems.", Bot],
  ["Web Design & Development", "Conversion-focused websites with polished design, clean engineering, and scalable CMS foundations.", Globe2],
  ["Custom Software Development", "Tailored platforms, portals, ERP, CRM, and SaaS products mapped to business operations.", Code2],
  ["Search Engine Optimization", "Technical SEO, content optimization, and growth planning to improve qualified visibility.", Search],
  ["Social Media Marketing", "Awareness, engagement, campaign creative, and lead generation programs for digital channels.", Users],
  ["Website Performance Optimization", "Speed, Core Web Vitals, code cleanup, and experience upgrades for faster websites.", Gauge],
  ["Pay Per Click Advertising", "Performance campaigns, landing page strategy, tracking, and budget-focused optimization.", Megaphone]
];

const projects = [
  ["AI Lead Automation Suite", "Automated lead capture, CRM sync, qualification, and follow-up workflows for a fast-moving sales team."],
  ["Enterprise ERP Dashboard", "A custom operations platform connecting inventory, billing, reporting, and management workflows."],
  ["Commerce Growth Platform", "High-converting eCommerce experience with performance optimization and analytics foundations."],
  ["SaaS Customer Portal", "Responsive customer application with secure accounts, dashboards, and subscription workflows."]
];

const testimonials = [
  ["RT", "Ralph Taal", "Director, Growth Studio", "Teqto helped us move from scattered manual work to a clean, automated process. The team understood our business quickly and delivered with confidence."],
  ["AP", "Anika Patel", "Founder, Retail Cloud", "The website and backend system were delivered with strong attention to performance, mobile experience, and the details our customers care about."],
  ["MS", "Michael Shah", "Operations Head, FinOps Co.", "Their AI automation work saved our team hours each week. Teqto is practical, responsive, and very easy to collaborate with."]
];

const jobs = [
  ["Frontend Developer", "Rajkot / Hybrid", ["React, JavaScript, HTML, CSS", "Responsive UI experience", "Strong product thinking"]],
  ["Backend Developer", "Rajkot / Hybrid", ["Node, PHP, or Python APIs", "Database design", "Secure integration skills"]],
  ["AI Automation Specialist", "Remote Friendly", ["n8n, CRM, and AI agents", "Workflow architecture", "Client communication"]]
];

function slugify(item) {
  if (item === "Home") return "home";
  if (item === "Case Studies") return "case-studies";
  if (item === "Blog") return "blog";
  return item.toLowerCase();
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Teqto Infotech home">
      <motion.span className="brand-mark" whileHover={{ rotate: -8, scale: 1.08 }} transition={{ type: "spring", stiffness: 320, damping: 16 }}>
        <img src="/dist/teqto-logo.png" alt="Teqto Infotech" />
      </motion.span>
      <span>Teqto Infotech</span>
    </a>
  );
}

function IconBadge({ icon: Icon }) {
  return (
    <div className="icon">
      <Icon size={23} strokeWidth={2} />
    </div>
  );
}

const menuPanelVariants = {
  hidden: { y: "-100%", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } },
  visible: { y: "0%", transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] } }
};

const linkVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.28 + i * 0.065, duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  })
};

const ctaVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.28 + navItems.length * 0.065 + 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  }
};

function FullscreenMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fullscreen-menu"
          key="fullscreen-menu"
          variants={menuPanelVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <div className="fullscreen-menu-topbar">
            <Brand />
            <motion.button
              className="menu-button menu-button--light"
              onClick={onClose}
              whileTap={{ scale: 0.93 }}
            >
              <span className="menu-button-label">CLOSE</span>
              <span className="menu-burger is-open">
                <span /><span /><span />
              </span>
            </motion.button>
          </div>

          <nav className="menu-nav">
            {navItems.map((item, i) => (
              <motion.a
                key={item}
                className="menu-nav-link"
                href={`#${slugify(item)}`}
                onClick={onClose}
                custom={i}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover={{ x: 20, transition: { duration: 0.2 } }}
              >
                <span className="menu-nav-index">0{i + 1}</span>
                <span>{item}</span>
                <span className="menu-nav-arrow">&#x2192;</span>
              </motion.a>
            ))}
          </nav>

          <motion.div
            className="menu-bottom"
            variants={ctaVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <a className="menu-cta" href="#contact" onClick={onClose}>
              Book Free Consultation
            </a>
            <div className="menu-contact-info">
              <span>info@teqtoinfotech.com</span>
              <span>Rajkot, Gujarat, India</span>
            </div>
          </motion.div>

          <div className="menu-blob menu-blob--1" />
          <div className="menu-blob menu-blob--2" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const updateNav = () => setScrolled(window.scrollY > 24);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <Brand />
          <motion.button
            className="menu-button"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.93 }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="menu-button-label">{open ? "CLOSE" : "MENU"}</span>
            <span className={`menu-burger${open ? " is-open" : ""}`}>
              <span /><span /><span />
            </span>
          </motion.button>
        </div>
      </header>
      <FullscreenMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const LOADER_WORD = "Loading";
const LOADER_WORD2 = "Wait...";

function Loader() {
  const [hidden, setHidden] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Show for 3.5s then fade out over 0.7s
    const exitTimer = window.setTimeout(() => setExiting(true), 3500);
    const hideTimer = window.setTimeout(() => setHidden(true), 4200);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`loader loader--flippy${exiting ? " loader--exit" : ""}`}
      aria-label="Loading Teqto Infotech"
    >
      {/* Flippy 3-D letter animation */}
      <div className="flippy-scene">
        <div className="flippy-word">
          {LOADER_WORD.split("").map((letter, index) => (
            <div
              key={index}
              className="flippy-letter__wrap"
              style={{ "--index": index }}
            >
              <div className="flippy-letter">
                <span className="flippy-letter__panel" aria-hidden="true">{letter}</span>
                <span className="flippy-letter__panel" aria-hidden="true">{LOADER_WORD2[index]}</span>
                <span className="flippy-letter__panel" aria-hidden="true">{letter}</span>
                <span className="flippy-letter__panel" aria-hidden="true">{LOADER_WORD2[index]}</span>
                <span className="flippy-letter__panel" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Reveal({ children, className = "", as: Component = "div", ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component ref={ref} className={`reveal ${visible ? "in" : ""} ${className}`} {...props}>
      {children}
    </Component>
  );
}


function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 42 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.5 }}>AI automation and software engineering</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.72 }}>
            Transform Your Business with Innovative <span className="gradient-text">Technology Solutions</span>
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36, duration: 0.62 }}>Teqto Infotech is a trusted software development company helping startups, SMEs, and enterprises build scalable digital solutions. We specialize in AI development, custom software development, web development, mobile app development, SaaS applications, ERP/CRM systems, and eCommerce solutions.</motion.p>
          <motion.p className="support" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.62 }}>Our team combines technology expertise, innovation, and business understanding to deliver secure, high-performing, and future-ready solutions that help businesses grow faster.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.56, duration: 0.55 }}>
            <motion.a className="btn btn-primary" href="#contact" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.97 }}>Get In Touch</motion.a>
            <span className="hero-note">Let's Build Something Great Together</span>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" aria-label="Futuristic AI technology visualization" initial={{ opacity: 0, scale: 0.92, y: 35 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="orbital" />
          <div className="ai-core">
            <img src="/dist/teqto-logo.png" alt="Teqto Infotech" />
          </div>
          <motion.div className="chip one" whileHover={{ y: -8, scale: 1.05 }}><Workflow size={20} />Automation</motion.div>
          <motion.div className="chip two" whileHover={{ y: -8, scale: 1.05 }}><Cpu size={20} />SaaS Apps</motion.div>
          <motion.div className="chip three" whileHover={{ y: -8, scale: 1.05 }}><Smartphone size={20} />ERP/CRM</motion.div>
          <motion.div className="chip four" whileHover={{ y: -8, scale: 1.05 }}><Eye size={20} />Insights</motion.div>
          <div className="data-panel">
            <strong>Enterprise delivery pipeline</strong>
            <p>Strategy, design, engineering, automation, launch, and growth.</p>
            <div className="metric-line"><span style={{ width: "86%" }} /></div>
            <div className="metric-line"><span style={{ width: "72%" }} /></div>
            <div className="metric-line"><span style={{ width: "94%" }} /></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Counter({ value }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const target = Number(value);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1200;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(node);
      },
      { threshold: 0.55 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}</span>;
}

function Stats() {
  return (
    <section className="stats section" aria-label="Company achievements">
      <Reveal className="container stats-grid">
        {stats.map(([value, label]) => (
          <article className="stat-card" key={label}>
            <div className="stat-number"><Counter value={value} /><small>+</small></div>
            <span>{label}</span>
          </article>
        ))}
      </Reveal>
    </section>
  );
}

function SectionHead({ eyebrow, title, text }) {
  return (
    <Reveal className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <p>{text}</p>
    </Reveal>
  );
}

function WhyChoose() {
  return (
    <section className="section band" id="case-studies">
      <div className="container">
        <SectionHead
          eyebrow="Why choose Teqto"
          title="Why Choose Teqto Infotech?"
          text="With 8+ Years of Experience, Teqto Infotech is a trusted Software Development Company delivering innovative technology solutions for startups, SMEs, and enterprises."
        />
        <div className="why-grid">
          {whyCards.map((card) => (
            <Reveal as="article" className="glass-card" key={card.title}>
              <IconBadge icon={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead eyebrow="Capabilities" title="Our Services" text="Premium delivery teams for products, automation systems, growth engines, and the platforms that connect them." />
        <div className="services-grid">
          {services.map(([title, text, Icon]) => (
            <Reveal as="article" className="service-card" key={title}>
              <IconBadge icon={Icon} />
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="learn" href="#contact">Learn More -&gt;</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Carousel({ items, renderItem, kind, interval = 4500 }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const [visible, setVisible] = useState(1);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const updateVisible = () => {
      const track = trackRef.current;
      const first = track?.children[0];
      if (!track || !first) return;
      setVisible(Math.max(1, Math.round(track.clientWidth / first.getBoundingClientRect().width)));
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      setStep(first.getBoundingClientRect().width + gap);
      setIndex(0);
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, items.length - visible);

  const move = (dir) => {
    setIndex((current) => {
      const next = current + dir;
      if (next > maxIndex) return 0;
      if (next < 0) return maxIndex;
      return next;
    });
  };

  useEffect(() => {
    const timer = window.setInterval(() => move(1), interval);
    return () => window.clearInterval(timer);
  }, [interval, maxIndex]);

  const translate = useMemo(() => `translateX(${-index * step}px)`, [index, step]);

  return (
    <Reveal className={`${kind}-shell`}>
      <div className="carousel-track" ref={trackRef} style={{ transform: translate }}>
        {items.map(renderItem)}
      </div>
      <div className="carousel-controls">
        <button className="icon-btn" onClick={() => move(-1)} aria-label={`Previous ${kind}`}><ArrowLeft size={18} /></button>
        <button className="icon-btn" onClick={() => move(1)} aria-label={`Next ${kind}`}><ArrowRight size={18} /></button>
        {kind === "projects" && <a className="btn btn-primary" href="#contact">View All Projects</a>}
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section className="section band" id="portfolio">
      <div className="container">
        <SectionHead eyebrow="Selected work" title="Featured Projects" text="Modern product systems, commerce experiences, and automation-led platforms built to scale." />
        <Carousel
          kind="projects"
          items={projects}
          renderItem={([title, text]) => (
            <article className="project-card" key={title}>
              <div className="project-image" />
              <div className="project-card-content">
                <h3>{title}</h3>
                <p>{text}</p>
                <a className="btn" href="#contact">View Project</a>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <Reveal className="about-visual" aria-label="Teqto Infotech product delivery visual">
          <div className="screen">
            {["72%", "91%", "58%", "84%", "66%"].map((width) => (
              <div className="screen-row" key={width}><span style={{ "--w": width }} /></div>
            ))}
          </div>
          <div className="about-pill"><span>Strategy</span><span>Engineering</span><span>Growth</span></div>
        </Reveal>
        <Reveal>
          <span className="eyebrow">About Teqto Infotech</span>
          <h2>Transforming Businesses Through Technology</h2>
          <p>Teqto Infotech is a leading Software Development Company with 8+ years of experience delivering innovative digital solutions worldwide.</p>
          <ul className="highlight-list">
            {["AI Automation Expertise", "Frontend & Backend Development", "Web Design & Development", "SEO & Digital Marketing", "Customer Focused Approach"].map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="btn btn-primary" href="#contact">Learn More</a>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section band">
      <div className="container">
        <SectionHead eyebrow="Client voice" title="What Our Clients Say" text="Collaborative delivery, clear communication, and technology decisions grounded in business outcomes." />
        <Carousel
          kind="testimonials"
          interval={5200}
          items={testimonials}
          renderItem={([initials, name, company, quote]) => (
            <article className="testimonial-card" key={name}>
              <div className="client"><div className="avatar">{initials}</div><div><h3>{name}</h3><p>{company}</p></div></div>
              <div className="rating">★★★★★</div>
              <p>{quote}</p>
            </article>
          )}
        />
      </div>
    </section>
  );
}

function Hiring() {
  return (
    <section className="section" id="hiring">
      <div className="container">
        <SectionHead eyebrow="Careers" title="Join Our Growing Team" text="We're Hiring Passionate Developers Ready To Build The Future." />
        <div className="jobs-grid">
          {jobs.map(([title, location, reqs]) => (
            <Reveal as="article" className="job-card" key={title}>
              <span className="job-meta">{location}</span>
              <h3>{title}</h3>
              <ul>{reqs.map((req) => <li key={req}>{req}</li>)}</ul>
              <a className="btn" href="#contact">Apply Now</a>
            </Reveal>
          ))}
        </div>
        <Reveal className="carousel-controls"><a className="btn btn-primary" href="#contact">View All Openings</a></Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="section band" id="contact">
      <div className="container">
        <SectionHead eyebrow="Start a project" title="Let's Build Your Next Digital Success Story" text="Tell us about your product, automation idea, website, or growth goals. We will help shape the next step." />
        <div className="contact-grid">
          <Reveal as="form" className="contact-card" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
            <div className="form-grid">
              <div className="field"><label htmlFor="name">Name</label><input id="name" type="text" placeholder="Your name" /></div>
              <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" placeholder="you@example.com" /></div>
              <div className="field"><label htmlFor="phone">Phone</label><input id="phone" type="tel" placeholder="+91 00000 00000" /></div>
              <div className="field"><label htmlFor="project">Project Type</label><input id="project" type="text" placeholder="AI, Web, SaaS, ERP..." /></div>
              <div className="field full"><label htmlFor="details">Project Details</label><textarea id="details" placeholder="Share a little about what you want to build" /></div>
              <div className="field full"><button className="btn btn-primary" type="submit">{sent ? "Request Received" : "Book Free Consultation"}</button></div>
            </div>
          </Reveal>
          <Reveal as="aside" className="contact-card">
            <h3>Contact Teqto Infotech</h3>
            <p>Reach our team for software development, AI automation, web development, SEO, and digital growth partnerships.</p>
            <div className="contact-list">
              <ContactItem icon={MapPin} title="Address">619 - RK Prime, 6th Floor, 150ft. Ring Road, Nana Mava Circle, Rajkot - 360005, Gujarat, India.</ContactItem>
              <ContactItem icon={Phone} title="Phone">Book a consultation through the contact form.</ContactItem>
              <ContactItem icon={Mail} title="Email">info@teqtoinfotech.com</ContactItem>
              <ContactItem icon={Clock} title="Business Hours">Mon - Fri: 10 AM to 7:30 PM</ContactItem>
            </div>
            <SocialLinks />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, title, children }) {
  return (
    <div className="contact-item">
      <IconBadge icon={icon} />
      <div><strong>{title}</strong><p>{children}</p></div>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="socials" aria-label="Social links">
      <a href="#" aria-label="LinkedIn">in</a>
      <a href="#" aria-label="Facebook">f</a>
      <a href="#" aria-label="X">x</a>
      <a href="#" aria-label="Instagram">ig</a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer" id="blog">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Teqto Infotech has grown into a successful online web solutions company serving a global client base with software, automation, eCommerce, web, and digital growth services.</p>
            <SocialLinks />
          </div>
          <FooterLinks title="Company" links={["Home", "About", "Portfolio", "Hiring"]} />
          <FooterLinks title="Services" links={["AI Automation", "Custom Software", "Web Development", "SEO"]} target="services" />
          <FooterLinks title="Resources" links={["Blog", "Case Studies", "Contact", "Privacy Policy"]} />
        </div>
        <div className="footer-bottom">
          <span>© 2026 Teqto Infotech. All Rights Reserved.</span>
          <span>Premium homepage redesign concept.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, target }) {
  return (
    <div>
      <h3>{title}</h3>
      <div className="footer-links">
        {links.map((link) => (
          <a key={link} href={`#${target || slugify(link)}`}>{link}</a>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(".orbital", {
        y: 70,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.utils.toArray(".section").forEach((section) => {
        gsap.fromTo(
          section,
          { backgroundPosition: "50% 0%" },
          {
            backgroundPosition: "50% 100%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Loader />
      <Header />
      <main>
        <Hero />
        <Stats />
        <WhyChoose />
        <Services />
        <Projects />
        <About />
        <Testimonials />
        <Hiring />
        <Contact />
      </main>
      <Footer />
    </>
  );
}