
import { useEffect, useRef, useState } from "react";
import "./BusinessComparison.css";

const comparisons = [
  {
    before: "Manually checking customer reviews",
    after: "Automatic review synchronization",
    detail: "Keep customer feedback organized in one place.",
  },
  {
    before: "Writing every customer reply yourself",
    after: "AI-powered review responses",
    detail: "Generate professional and relevant reply drafts.",
  },
  {
    before: "Spending time searching for content ideas",
    after: "Intelligent AI Content Studio",
    detail: "Create engaging business content with Gemini AI.",
  },
  {
    before: "Managing business locations separately",
    after: "Centralized business management",
    detail: "Manage connected profiles from one workspace.",
  },
  {
    before: "Preparing performance reports manually",
    after: "Automated monthly PDF reports",
    detail: "Configure reports and email delivery.",
  },
  {
    before: "Switching between different SEO tools",
    after: "Integrated website SEO audits",
    detail: "Identify website optimization opportunities.",
  },
  {
    before: "Unorganized business content planning",
    after: "Smart content calendar",
    detail: "Plan and organize upcoming business updates.",
  },
  {
    before: "Repeating the same daily tasks",
    after: "Intelligent workflow automation",
    detail: "Simplify supported repetitive business activities.",
  },
];

export default function BusinessComparison() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-gmbot"
      ref={sectionRef}
      className={`bc-section ${visible ? "bc-visible" : ""}`}
    >
      <div className="bc-background-glow bc-glow-one" />
      <div className="bc-background-glow bc-glow-two" />

      <div className="bc-container">
        <div className="bc-heading">
          <span className="bc-eyebrow">
            THE SMARTER WAY TO MANAGE YOUR BUSINESS
          </span>

          <h2>
            Less manual work.
            <br />
            <span>More business growth.</span>
          </h2>

          <p>
            Stop switching between multiple tools.
            Discover how GMBot AI brings your everyday
            business management into one intelligent
            workspace.
          </p>
        </div>

        <div className="bc-comparison-grid">
          <div className="bc-energy-beam" aria-hidden="true" />

          {/* WITHOUT GMBOT */}

          <div className="bc-card bc-before">
            <div className="bc-card-header">
              <div className="bc-header-icon bc-negative">
                ×
              </div>

              <div>
                <span className="bc-card-label">
                  THE TRADITIONAL WAY
                </span>
                <h3>Without GMBot AI</h3>
                <p>More effort. More complexity.</p>
              </div>
            </div>

            <div className="bc-items">
              {comparisons.map((item, index) => (
                <div
                  className="bc-item"
                  key={item.before}
                  style={{
                    "--delay": `${index * 90}ms`,
                  }}
                >
                  <span className="bc-cross">×</span>
                  <span>{item.before}</span>
                </div>
              ))}
            </div>

            <div className="bc-card-bottom bc-before-bottom">
              Multiple tools. Repetitive work.
            </div>
          </div>

          {/* TRANSFORMATION ICON */}

          <div className="bc-transform">
            <div className="bc-transform-circle">
              <span>→</span>
            </div>
          </div>

          {/* WITH GMBOT */}

          <div className="bc-card bc-after">
            <div className="bc-card-header">
              <div className="bc-header-icon bc-positive">
                ✦
              </div>

              <div>
                <span className="bc-card-label">
                  THE INTELLIGENT WAY
                </span>
                <h3>With GMBot AI</h3>
                <p>Smarter tools. Simpler management.</p>
              </div>
            </div>

            <div className="bc-items">
              {comparisons.map((item, index) => (
                <div
                  className="bc-item"
                  key={item.after}
                  style={{
                    "--delay": `${index * 90 + 150}ms`,
                  }}
                >
                  <span className="bc-check">✓</span>

                  <div>
                    <strong>{item.after}</strong>
                    <small>{item.detail}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="bc-card-bottom bc-after-bottom">
              One platform. Everything connected.
            </div>
          </div>
        </div>

        <div className="bc-benefits">
          <div>
            <span className="bc-benefit-icon">◷</span>
            <strong>Save Time</strong>
            <p>Reduce repetitive manual work.</p>
          </div>

          <div>
            <span className="bc-benefit-icon">✦</span>
            <strong>Work Smarter</strong>
            <p>Make everyday tasks easier with AI.</p>
          </div>

          <div>
            <span className="bc-benefit-icon">↗</span>
            <strong>Grow Your Presence</strong>
            <p>Stay organized and consistently active.</p>
          </div>
        </div>

        <div className="bc-cta">
          <h3>
            Your business deserves smarter tools.
          </h3>

          <p>
            Everything you need to manage your online
            presence, together in one workspace.
          </p>

          <a href="#demo" className="bc-button">
            Experience GMBot AI
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
