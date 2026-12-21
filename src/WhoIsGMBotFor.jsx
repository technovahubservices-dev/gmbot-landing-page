import { useEffect, useRef, useState } from "react";
import "./WhoIsGMBotFor.css";

const industries = [
  {
    title: "Restaurants & Cafés",
    description: "Keep your hours, location details, updates and customer reviews organized in your Google Business Profile.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=82",
    alt: "Bright neighborhood café with a welcoming counter and seating",
    tint: "lavender",
  },
  {
    title: "Salons & Spas",
    description: "Make it easier for nearby customers to find accurate business information and see your latest updates.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=82",
    alt: "Calm, modern salon interior with styling chairs",
    tint: "rose",
  },
  {
    title: "Hotels & Hospitality",
    description: "Manage profile details, business hours and customer feedback from a more organized workspace.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=82",
    alt: "Contemporary hotel exterior beside a pool",
    tint: "blue",
  },
  {
    title: "Real Estate",
    description: "Keep your office profile current and bring business updates and customer reviews into one view.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82",
    alt: "Sunlit contemporary home interior with a view of the garden",
    tint: "sand",
  },
  {
    title: "Clinics",
    description: "Help people find essential profile information, like your location and business hours, more easily.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=82",
    alt: "Clean, welcoming healthcare facility interior",
    tint: "mint",
  },
  {
    title: "Retail Businesses",
    description: "Keep your business details and updates organized while staying on top of customer reviews.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=82",
    alt: "Inviting independent retail shop with clothing displays",
    tint: "peach",
  },
];

export default function WhoIsGMBotFor() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      className={`who-gmbot-section${visible ? " who-gmbot-visible" : ""}`}
    >
      <div className="who-gmbot-heading">
        <span className="who-gmbot-eyebrow">MADE FOR LOCAL BUSINESSES</span>
        <h2>Who Is GMBot AI For?</h2>
        <p>Wherever you serve your community, GMBot helps you keep your Google Business Profile organized.</p>
      </div>
      <div className="who-gmbot-grid">
        {industries.map((industry, index) => (
          <article
            className={`industry-card industry-${industry.tint}`}
            key={industry.title}
            style={{ "--industry-delay": `${index * 85}ms` }}
          >
            <div className="industry-image-wrap">
              <img
                src={industry.image}
                alt={industry.alt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80";
                }}
              />
              <span className="industry-image-overlay" />
            </div>
            <div className="industry-card-copy">
              <span className="industry-index">0{index + 1}</span>
              <h3>{industry.title}</h3>
              <p>{industry.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
