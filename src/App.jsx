
import React, { useEffect, useState } from "react";
import "./App.css";
import ProductShowcase from "./ProductShowcase";
import BusinessComparison from "./BusinessComparison";
import DashboardPreview from "./DashboardPreview";
import WhoIsGMBotFor from "./WhoIsGMBotFor";
import WhyChooseGMBot from "./WhyChooseGMBot";
import { FaqSection, FinalCallToAction, HowItWorks, SiteFooter } from "./FinalSections";
import "./Typography.css";
import "./CinematicMotion.css";

const features = [
  {
    icon: "☆",
    title: "AI Review Reply",
    desc: "Generate professional responses to customer reviews.",
    status: "AI response generated",
    color: "#f59e0b",
  },
  {
    icon: "▥",
    title: "Business Insights",
    desc: "Understand your business performance with actionable reports.",
    status: "Performance report ready",
    color: "#10b981",
  },
  {
    icon: "◎",
    title: "Google Business",
    desc: "Manage your connected Google Business Profiles in one place.",
    status: "Business profile connected",
    color: "#2563eb",
  },
  {
    icon: "✦",
    title: "AI Content Studio",
    desc: "Create professional business content powered by Gemini AI.",
    status: "Your content is ready",
    color: "#8b5cf6",
  },
  {
    icon: "⌕",
    title: "SEO Audit",
    desc: "Discover opportunities to improve your online presence.",
    status: "Website analysis completed",
    color: "#6366f1",
  },
  {
    icon: "▦",
    title: "Content Calendar",
    desc: "Plan and organize your upcoming business updates.",
    status: "Business update planned",
    color: "#ec4899",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`
    );

    e.currentTarget.style.setProperty(
      "--mouse-y",
      `${e.clientY - rect.top}px`
    );
  }

  function tiltCard(e) {
    if (e.pointerType !== "mouse") return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    card.style.setProperty("--x", `${x * 100}%`);
    card.style.setProperty("--y", `${y * 100}%`);

    card.style.transform = `
      perspective(900px)
      rotateX(${(0.5 - y) * 12}deg)
      rotateY(${(x - 0.5) * 12}deg)
      translateY(-6px)
    `;
  }

  function resetCard(e) {
    e.currentTarget.style.transform = "";
  }

  function magnetizeButton(e) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.12;
    e.currentTarget.style.setProperty("--magnet-x", `${x}px`);
    e.currentTarget.style.setProperty("--magnet-y", `${y}px`);
  }

  function resetMagnet(e) {
    e.currentTarget.style.setProperty("--magnet-x", "0px");
    e.currentTarget.style.setProperty("--magnet-y", "0px");
  }

  return (
    <div className="website">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />

      <main className="page-shell">

        {/* NAVIGATION */}

        <header className="navbar">
          <a href="#home" className="brand">
            <img
              src="/gmbot-logo.webp"
              alt="GMBot AI by TechnovaHub"
            />
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#dashboard-preview" onClick={() => setMenuOpen(false)}>
              Product preview
            </a>
            <a href="#faqs" onClick={() => setMenuOpen(false)}>
              FAQs
            </a>
          </nav>

          <a href="#demo" className="primary-btn nav-btn">
            Book a Demo <span>↗</span>
          </a>
        </header>

        {/* HERO SECTION */}

        <section
          id="home"
          className="hero"
          onMouseMove={handleMouseMove}
        >
          <div className="hero-energy" aria-hidden="true"><i/><i/><i/></div>
          <div className="cursor-glow" />

          <div className="hero-content">
            <div className="hero-label">
              <span className="live-dot" />
              Your AI-powered business assistant
            </div>

            <h1>
              <span className="headline-first">
                {"Your Google Business.".split(" ").map((word, index) => <span className="hero-word" style={{ "--word-index": index }} key={word}>{word}&nbsp;</span>)}
              </span>

              <span className="headline-gradient">
                {"On Autopilot.".split(" ").map((word, index) => <span className="hero-word" style={{ "--word-index": index + 3 }} key={word}>{word}&nbsp;</span>)}
              </span>
            </h1>

            <p className="hero-description">
              Manage your Google Business Profile, automate eligible
              review replies, create smarter content and grow your
              online presence — all from one intelligent AI workspace.
            </p>

            <div className="hero-buttons">
              <a href="#demo" className="primary-btn hero-magnetic" onPointerMove={magnetizeButton} onPointerLeave={resetMagnet}>
                Book a Free Demo <span>→</span>
              </a>

              <a href="#features" className="secondary-btn hero-magnetic" onPointerMove={magnetizeButton} onPointerLeave={resetMagnet}>
                Explore Features
              </a>
            </div>
          </div>

          {/* AI ORB AND FLOATING CARDS */}

          <div className="ai-visual">
            <div className="orb-halo" />

            <svg
              className="neural-lines"
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g className="connection-base">
                <path d="M500 180 Q320 10 130 55" />
                <path d="M500 180 Q680 10 870 55" />
                <path d="M500 180 Q300 180 100 180" />
                <path d="M500 180 Q700 180 900 180" />
                <path d="M500 180 Q320 350 150 310" />
                <path d="M500 180 Q680 350 850 310" />
              </g>

              <g className="connection-energy">
                <path d="M500 180 Q320 10 130 55" />
                <path d="M500 180 Q680 10 870 55" />
                <path d="M500 180 Q300 180 100 180" />
                <path d="M500 180 Q700 180 900 180" />
                <path d="M500 180 Q320 350 150 310" />
                <path d="M500 180 Q680 350 850 310" />
              </g>
            </svg>

            <div className="orb-ring ring-one" />
            <div className="orb-ring ring-two" />

            <div className="ai-orb">
              <div className="orb-inner">
                <span>✦</span>
                <small>✧</small>
              </div>
            </div>

            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`floating-card float-${index + 1}`}
                style={{ "--delay": `${index * -0.7}s` }}
              >
                <div
                  className="feature-icon"
                  style={{
                    color: feature.color,
                    background: `${feature.color}15`,
                  }}
                >
                  {feature.icon}
                </div>

                <div>
                  <strong>{feature.title}</strong>
                  <small>{feature.status}</small>
                </div>

                <span className="success-check">✓</span>
              </div>
            ))}
          </div>

          <p className="preview-caption">
            Illustrative product preview
          </p>

          <div className="trust-row">
            <span>✓ Powered by Gemini AI</span>
            <span>✓ Google Business Integration</span>
            <span>✓ Smart Automation</span>
          </div>
        </section>

        {/* FEATURES */}

        <section id="features" className="section features-section">
          <div className="section-heading reveal">
            <span className="eyebrow">
              INTELLIGENT BUSINESS MANAGEMENT
            </span>

            <h2>Everything you need to grow.</h2>

            <p>One platform. Powerful tools. Smarter business.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="feature-reveal reveal"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <article
                  className="feature-card"
                  onPointerMove={tiltCard}
                  onPointerLeave={resetCard}
                >
                  <div
                    className="feature-icon"
                    style={{
                      color: feature.color,
                      background: `${feature.color}15`,
                    }}
                  >
                    {feature.icon}
                  </div>

                  <span className="card-arrow">↗</span>

                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </section>
        <BusinessComparison />
          <ProductShowcase />
        <DashboardPreview />
        <WhoIsGMBotFor />
        <WhyChooseGMBot />
        {/* LIVE AI DEMONSTRATION */}

        <section id="showcase" className="section showcase">
          <div className="showcase-text reveal">
            <span className="eyebrow">
              EXPERIENCE THE POWER OF AI
            </span>

            <h2>
              Your customers talk.
              <br />
              <span className="blue-text">
                GMBot responds smarter.
              </span>
            </h2>

            <p>
              Save time managing customer feedback with
              AI-generated review responses. Stay in control
              with configurable publishing preferences.
            </p>

            <a href="#demo" className="primary-btn">
              Experience GMBot AI →
            </a>
          </div>

          <div className="review-demo reveal">
            <div className="demo-header">
              <span className="live-dot" />
              AI Review Assistant
              <span className="demo-tag">Demo</span>
            </div>

            <div className="customer-review">
              <div className="customer-info">
                <div className="avatar">S</div>

                <div>
                  <strong>Sample Customer</strong>
                  <small>Example Google review</small>
                </div>
              </div>

              <div className="stars">★★★★★</div>

              <p>
                Excellent service! Very professional and
                friendly team. Highly recommended.
              </p>
            </div>

            <div className="ai-generating">
              ✦ GMBot AI is generating a response
              <span className="loading-dots">...</span>
            </div>

            <div className="generated-reply">
              <strong>✦ AI Generated Reply</strong>

              <p>
                Thank you for your wonderful feedback!
                We're delighted you had a great experience
                with our team. We look forward to serving
                you again.
              </p>
            </div>

            <div className="reply-status">
              ✓ Example reply ready for review
            </div>
          </div>
        </section>

        <HowItWorks />
        <FaqSection />
        <FinalCallToAction />
        <SiteFooter />
      </main>
    </div>
  );
}

export default App;
