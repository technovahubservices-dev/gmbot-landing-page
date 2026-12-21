
import { useState, useEffect } from "react";
import "./ProductShowcase.css";

const modules = [
  {
    icon: "☆",
    title: "AI Review Automation",
    headline: "Turn customer feedback into trust.",
    description:
      "Generate professional review responses and configure automatic publishing for eligible replies.",
    example: "Excellent service! Very friendly staff.",
    output:
      "Thank you for your wonderful feedback! We look forward to welcoming you again.",
    action: "Generate AI Reply",
  },
  {
    icon: "✦",
    title: "AI Content Studio",
    headline: "Create better content in seconds.",
    description:
      "Create professional business post drafts with Gemini AI.",
    example: "Restaurant · Weekend promotion · Friendly tone",
    output:
      "Good Food. Great Moments! Join us this weekend and enjoy delicious meals with your loved ones.",
    action: "Generate Content",
  },
  {
    icon: "◎",
    title: "Google Business Profiles",
    headline: "Your business profiles. One workspace.",
    description:
      "Connect your Google account and manage accessible business profiles.",
    example: "Sample Business · Google account",
    output: "Google Business Profile connected.",
    action: "Preview Connection",
  },
  {
    icon: "⌖",
    title: "Location Management",
    headline: "Manage your business locations.",
    description:
      "Organize accessible business locations from one workspace.",
    example: "Puducherry Branch · Chennai Branch",
    output: "Two sample business locations displayed.",
    action: "View Locations",
  },
  {
    icon: "▥",
    title: "Business Analytics",
    headline: "Understand your business performance.",
    description:
      "Explore available Google Business performance metrics.",
    example: "Monthly performance overview",
    output: "analytics",
    action: "View Analytics",
  },
  {
    icon: "▤",
    title: "Posts Management",
    headline: "Keep your customers updated.",
    description:
      "Create business updates and manage your post drafts.",
    example: "New product launch announcement",
    output:
      "Introducing our latest collection! Visit our business to discover more.",
    action: "Preview Post",
  },
  {
    icon: "▧",
    title: "Photo Management",
    headline: "Showcase your business visually.",
    description:
      "Manage business photos through your workspace.",
    example: "Storefront · Interior · Product photos",
    output:
      "Example photo categories ready to organize.",
    action: "Preview Gallery",
  },
  {
    icon: "▦",
    title: "Content Calendar",
    headline: "Plan ahead. Stay consistent.",
    description:
      "Organize upcoming posts, offers and business updates.",
    example: "Weekly content planning",
    output: "calendar",
    action: "View Calendar",
  },
  {
    icon: "◇",
    title: "Products & Services",
    headline: "Organize everything you offer.",
    description:
      "Maintain an internal catalogue of products and services.",
    example: "Premium Service Package",
    output:
      "Product name, description, category, price and product URL.",
    action: "Preview Catalogue",
  },
  {
    icon: "♧",
    title: "Restaurant & Retail",
    headline: "Manage your store information.",
    description:
      "Organize internal menus, pickup and delivery preferences.",
    example: "Sample Restaurant · Lunch Menu",
    output:
      "Lunch menu · Pickup available · Delivery available",
    action: "Preview Menu",
  },
  {
    icon: "⌕",
    title: "SEO Audit",
    headline: "Discover opportunities to improve.",
    description:
      "Run website audits and identify potential SEO improvements.",
    example: "https://yourbusiness.com",
    output: "seo",
    action: "Preview SEO Audit",
  },
  {
    icon: "▣",
    title: "Monthly Reports",
    headline: "Your performance, delivered.",
    description:
      "Configure automated monthly PDF reports using available business data.",
    example: "Monthly Business Performance Report",
    output:
      "PDF report · Business activity · Available performance metrics · Email delivery",
    action: "Preview Report",
  },
  {
    icon: "⚙",
    title: "Business Attributes",
    headline: "Help customers know your business.",
    description:
      "Manage internal amenities and synchronize supported Google attributes.",
    example: "Parking · Wi-Fi · Accessibility",
    output:
      "Example amenities selected. Supported Google attributes can be synchronized separately.",
    action: "Preview Attributes",
  },
];

function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [loading, active]);

function generatePreview() {
  setGenerated(false);
  setLoading(true);
}

  const item = modules[active];

 function selectFeature(index) {
  setActive(index);
  setGenerated(false);
  setLoading(false);
}
  return (
    <section className="product-showcase" id="product-demo">
      <div className="ps-heading">
        <span>EXPERIENCE GMBOT AI</span>
        <h2>See the power of AI in action.</h2>
        <p>
          Explore how GMBot AI simplifies your everyday
          business tasks.               
        </p>
      </div>

      <div className="ps-layout">
        <div className="ps-navigation">
          {modules.map((module, index) => (
            <button
              key={module.title}
              className={`ps-tab ${
                active === index ? "ps-active" : ""
              }`}
              onClick={() => selectFeature(index)}
              aria-pressed={active === index}
            >
              <span className="ps-icon">{module.icon}</span>
              {module.title}
              <span className="ps-arrow">→</span>
            </button>
          ))}
        </div>

        <div className="ps-content" key={active}>
          <div className="ps-description">
            <span className="ps-label">{item.title}</span>
            <h3>{item.headline}</h3>
            <p>{item.description}</p>
          </div>

          <div className="ps-demo">
            <div className="ps-demo-header">
              <span className="ps-live-dot" />
              GMBot AI Workspace
              <small>Interactive Preview</small>
            </div>

            <div className="ps-input">
              <span>EXAMPLE INPUT</span>
              <p>{item.example}</p>
            </div>

           <button
  className={`ps-generate ${loading ? "ps-loading" : ""}`}
  onClick={generatePreview}
  disabled={loading}
>
  {loading ? (
    <>
      <span className="ps-spinner" />
      Processing example...
    </>
  ) : (
    <>✦ {generated ? "Replay Animation" : item.action}</>
  )}
</button>

{loading && (
  <div className="ps-processing">
    <div className="ps-progress-track">
      <div className="ps-progress-fill" />
    </div>

    <p>Preparing your interactive demonstration...</p>
  </div>
)}
            <p className="ps-disclaimer">
              Illustrative product demonstration using sample
              data. Not connected to a live Google account.
            </p>
          </div>

          <a href="#demo" className="ps-cta">
            Experience GMBot AI for your business →
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;
