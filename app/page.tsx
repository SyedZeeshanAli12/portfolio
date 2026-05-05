"use client";
import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";

// ── Animation helpers ─────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

// ── Data ──────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    num: "01",
    title: "AI Agent Development",
    desc: "Purpose-built agents tailored to your business — web scrapers, data processors, autonomous decision-makers, and task executors.",
    tags: ["Claude API", "GPT-4", "Tool Use", "RAG"],
  },
  {
    num: "02",
    title: "AI-First QA Engineering",
    desc: "Intelligent test generation, autonomous bug detection, and self-healing test suites that adapt to UI changes automatically.",
    tags: ["Playwright", "Selenium", "AI Testing", "CI/CD"],
  },
  {
    num: "03",
    title: "MCP Server Development",
    desc: "Production-grade Model Context Protocol servers that give AI models structured access to your tools, databases, and APIs.",
    tags: ["MCP Protocol", "TypeScript", "Python", "APIs"],
  },
];

const PROJECTS = [
  {
    num: "01",
    title: "CV Screener Agent",
    category: "Agentic AI",
    year: "2026",
    desc: "AI-powered CV screening system that analyzes resumes against job requirements, scores candidates, identifies skill gaps, and provides detailed improvement recommendations — all autonomously.",
    tech: ["Python", "Claude API", "PDF Parsing", "RAG"],
    result: "Instant CV analysis with actionable feedback",
  },
  {
    num: "02",
    title: "Pentest Agent",
    category: "Security AI",
    year: "2026",
    desc: "Autonomous penetration testing agent that crawls all hyperlinks of a target web application, maps the attack surface, and identifies vulnerabilities — just provide a URL and let the agent do the rest.",
    tech: ["Python", "Selenium", "OWASP", "AI Agent"],
    result: "Full vulnerability report from a single URL",
  },
  {
    num: "03",
    title: "AI Real Estate Agent",
    category: "Conversational AI",
    year: "2026",
    desc: "Cold call lead generation bot that engages property seekers with targeted qualifying questions. When a lead shows genuine interest, the conversation is automatically escalated to a human estate agent for follow-up.",
    tech: ["LangChain", "Voice AI", "CRM Integration", "GPT-4"],
    result: "Automated lead qualification and handoff",
  },
  {
    num: "04",
    title: "Facebook Post Automation",
    category: "AI Automation",
    year: "2026",
    desc: "Fully autonomous social media agent that fetches real-time news from RSS feeds, formats engaging posts with relevant hashtags, attaches images, and publishes to Facebook pages — zero manual effort required.",
    tech: ["Python", "Facebook Graph API", "RSS", "BeautifulSoup"],
    result: "48 automated posts per day, fully hands-free",
  },
  {
    num: "05",
    title: "MoneyWay QA Automation",
    category: "QA Engineering",
    year: "2025",
    desc: "End-to-end test automation suite for MoneyWay, a financial services web application. Covers critical user flows including payments, transfers, and account management with full regression coverage.",
    tech: ["Playwright", "TypeScript", "CI/CD", "API Testing"],
    result: "Full regression coverage for financial flows",
  },
];
const SKILLS = [
  { label: "AI APIs", items: "Claude API · OpenAI API · Tool Use · Function Calling · Streaming  · Gemini API" },
  { label: "MCP & Protocols", items: "MCP Server · MCP Client · WebSockets · REST APIs" },
  { label: "QA & Testing", items: "Playwright · Selenium · Cypress · PyTest · AI Test Generation" },
  { label: "Languages", items: "Python · TypeScript · JavaScript" },
  { label: "Infrastructure", items: "Next.js · FastAPI · Docker · Git · CI/CD" },
];

// ── Components ────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        height: "64px",
        background: scrolled ? "rgba(250,250,248,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #e2e2de" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >

<div style={{ display: "flex", gap: "40px", position: "absolute", left: "50%", transform: "translateX(-50%)" }}>        {["Services", "Projects", "Skills", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#6b6b66",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#0e0e0d")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b66")}
          >
            {item}
          </a>
        ))}
      </div>

      <a
        href="mailto:zeeshan@example.com"
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "11px",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#0e0e0d",
          textDecoration: "none",
          padding: "8px 20px",
          border: "1px solid #0e0e0d",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#0e0e0d";
          e.currentTarget.style.color = "#fafaf8";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "#0e0e0d";
        }}
      >
        Hire Me
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "0 48px 80px",
        borderBottom: "1px solid #e2e2de",
      }}
    >
      {/* Top label */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={0.1}
        style={{
          position: "absolute",
          top: "120px",
          left: "48px",
          right: "48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <span
          className="mono"
          style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          Portfolio 2026
        </span>
        <div style={{ textAlign: "right" }}>
          <div className="mono" style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.05em" }}>
            Lahore, Pakistan
          </div>
          <div className="mono" style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.05em", marginTop: "4px" }}>
            Available for work ●
          </div>
        </div>
      </motion.div>

      {/* Main heading */}
      <div>
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0.2}
          className="mono"
          style={{
            fontSize: "11px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#a8a8a3",
            marginBottom: "24px",
          }}
        >
          Agentic AI · MCP Servers · AI-First QA
        </motion.p>

      <motion.div
  initial="hidden"
  animate="show"
  variants={fadeUp}
  custom={0.35}
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "48px",
    gap: "40px",
  }}
>
  <h1
    className="serif"
    style={{
      fontSize: "clamp(46px, 6vw, 80px)",
      lineHeight: 1.0,
      letterSpacing: "-0.02em",
      color: "#0e0e0d",
    }}
  >
    Syed
    <br />
    Zeeshan Ali
  </h1>

  <img
    src="/syed.jpg"
    alt="Syed Zeeshan Ali"
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      objectFit: "cover",
      flexShrink: 0,
    }}
  />
</motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0.5}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid #e2e2de",
            paddingTop: "32px",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              color: "#6b6b66",
              maxWidth: "480px",
              lineHeight: 1.7,
            }}
          >
            Building autonomous AI systems that think, reason, and act.
            Specializing in agentic architectures, MCP servers,
            and AI-first quality assurance.
          </p>

          <div style={{ display: "flex", gap: "48px", flexShrink: 0 }}>
            {[
              { value: "10+", label: "AI Agents" },
              { value: "3+", label: "MCP Servers" },
              { value: "10x", label: "Faster QA" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="serif"
                  style={{ fontSize: "36px", lineHeight: 1, color: "#0e0e0d" }}
                >
                  {stat.value}
                </div>
                <div
                  className="mono"
                  style={{ fontSize: "11px", color: "#a8a8a3", marginTop: "6px", letterSpacing: "0.05em" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{ padding: "120px 48px", borderBottom: "1px solid #e2e2de" }}>
      {/* Section header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "64px",
          paddingBottom: "24px",
          borderBottom: "1px solid #e2e2de",
        }}
      >
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="serif"
          style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0e0e0d" }}
        >
          Services
        </motion.h2>
        <motion.span
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.1}
          className="mono"
          style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.1em" }}
        >
          04 OFFERINGS
        </motion.span>
      </div>

      {/* Service rows */}
      <div>
        {SERVICES.map((s, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i * 0.08}
            style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr 1fr",
              gap: "0 48px",
              padding: "40px 0",
              borderBottom: i === SERVICES.length - 1 ? "none" : "1px solid #e2e2de",
              alignItems: "start",
            }}
          >
            {/* Number */}
            <span
              className="mono"
              style={{ fontSize: "12px", color: "#a8a8a3", paddingTop: "4px" }}
            >
              {s.num}
            </span>

            {/* Title */}
            <div>
              <h3
                className="serif"
                style={{ fontSize: "24px", color: "#0e0e0d", marginBottom: "0" }}
              >
                {s.title}
              </h3>
            </div>

            {/* Desc + tags */}
            <div>
              <p style={{ fontSize: "15px", color: "#6b6b66", lineHeight: 1.7, marginBottom: "16px" }}>
                {s.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="mono"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.08em",
                      color: "#6b6b66",
                      padding: "4px 10px",
                      border: "1px solid #e2e2de",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "120px 48px", borderBottom: "1px solid #e2e2de" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "64px",
          paddingBottom: "24px",
          borderBottom: "1px solid #e2e2de",
        }}
      >
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="serif"
          style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0e0e0d" }}
        >
          Projects
        </motion.h2>
        <motion.span
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.1}
          className="mono"
          style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.1em" }}
        >
          SELECTED WORK
        </motion.span>
      </div>

      <div>
        {PROJECTS.map((p, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i * 0.1}
            style={{
              padding: "48px 0",
              borderBottom: i === SERVICES.length - 1 ? "none" : "1px solid #e2e2de",            }}
          >
            {/* Top row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "24px" }}>
                <span className="mono" style={{ fontSize: "12px", color: "#a8a8a3" }}>
                  {p.num}
                </span>
                <h3
                  className="serif"
                  style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "#0e0e0d" }}
                >
                  {p.title}
                </h3>
              </div>
              <div style={{ display: "flex", gap: "24px", alignItems: "baseline", flexShrink: 0 }}>
                <span className="mono" style={{ fontSize: "11px", color: "#a8a8a3" }}>
                  {p.category}
                </span>
                <span className="mono" style={{ fontSize: "11px", color: "#a8a8a3" }}>
                  {p.year}
                </span>
              </div>
            </div>

            {/* Body */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "48px",
                paddingLeft: "36px",
              }}
            >
              <p style={{ fontSize: "15px", color: "#6b6b66", lineHeight: 1.8 }}>
                {p.desc}
              </p>

              <div>
                {/* Result */}
                <div
                  style={{
                    padding: "16px 20px",
                    background: "#e4e4e0",
                  
                    marginBottom: "20px",
                  }}
                >
                  <div className="mono" style={{ fontSize: "10px", color: "#a8a8a3", letterSpacing: "0.1em", marginBottom: "6px" }}>
                    OUTCOME
                  </div>
                  <div style={{ fontSize: "14px", color: "#0e0e0d", fontWeight: 500 }}>
                    {p.result}
                  </div>
                </div>

                {/* Tech */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="mono"
                      style={{
                        fontSize: "10px",
                        letterSpacing: "0.08em",
                        color: "#6b6b66",
                        padding: "4px 10px",
                        border: "1px solid #e2e2de",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 48px", borderBottom: "1px solid #e2e2de" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "64px",
          paddingBottom: "24px",
          borderBottom: "1px solid #e2e2de",
        }}
      >
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="serif"
          style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0e0e0d" }}
        >
          Skills
        </motion.h2>
        <motion.span
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.1}
          className="mono"
          style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.1em" }}
        >
          TECH STACK
        </motion.span>
      </div>

      <div>
        {SKILLS.map((s, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i * 0.07}
            style={{
              display: "grid",
              gridTemplateColumns: "240px 1fr",
              gap: "48px",
              padding: "28px 0",
borderBottom: i === SERVICES.length - 1 ? "none" : "1px solid #e2e2de",              alignItems: "center",
            }}
          >
            <span
              className="mono"
              style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              {s.label}
            </span>
            <span style={{ fontSize: "15px", color: "#2a2a28", lineHeight: 1.6 }}>
              {s.items}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "120px 48px" }}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        style={{ maxWidth: "640px" }}
      >
        <span
          className="mono"
          style={{
            fontSize: "11px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#a8a8a3",
            display: "block",
            marginBottom: "24px",
          }}
        >
          Get in touch
        </span>

        <h2
          className="serif"
          style={{
            fontSize: "clamp(40px, 6vw, 72px)",
            lineHeight: 1.05,
            color: "#0e0e0d",
            marginBottom: "40px",
          }}
        >
          Let's build
          <br />
          <em>something great.</em>
        </h2>

        <p style={{ fontSize: "16px", color: "#6b6b66", lineHeight: 1.8, marginBottom: "48px" }}>
          Available for freelance projects, full-time roles, and consulting.
          Specializing in agentic AI, MCP server development, and AI-first QA.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {[
            { label: "Email", value: "syedzeeshanali877@gmail.com", href: "mailto:zeeshan11051@yahoo.com" },
            { label: "Upwork", value: "Hire on Upwork →", href: "https://www.upwork.com/freelancers/~012f6edaece9348f47?mp_source=share" },
            { label: "LinkedIn", value: "Connect on LinkedIn →", href: "https://www.linkedin.com/in/syed-zeeshan-ali-b35868192/" },
            { label: "Location", value: "Lahore, Pakistan", href: null },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i * 0.08}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 0",
                borderTop: "1px solid #e2e2de",
              }}
            >
              <span
                className="mono"
                style={{ fontSize: "11px", color: "#a8a8a3", letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
  rel="noopener noreferrer"
                  style={{
                    fontSize: "15px",
                    color: "#0e0e0d",
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#6b6b66")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#0e0e0d")}
                >
                  {item.value}
                </a>
              ) : (
                <span style={{ fontSize: "15px", color: "#0e0e0d", fontWeight: 500 }}>
                  {item.value}
                </span>
              )}
            </motion.div>
          ))}
          {/* Bottom border */}
          <div style={{ borderTop: "1px solid #e2e2de" }} />
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        padding: "24px 48px",
        borderTop: "1px solid #e2e2de",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span className="mono" style={{ fontSize: "11px", color: "#a8a8a3" }}>
        © 2026 Syed Zeeshan Ali
      </span>
      <span className="mono" style={{ fontSize: "11px", color: "#a8a8a3" }}>
        Built with Next.js · Deployed on Vercel
      </span>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main style={{ maxWidth: "1280px", margin: "0 auto" }}>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
