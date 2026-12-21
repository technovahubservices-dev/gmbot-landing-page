import { Fragment, useEffect, useRef, useState } from "react";
import {
  Clock3,
  Eye,
  MessageSquareText,
  SearchCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import "./WhyChooseGMBot.css";
import "./WhyChooseGMBotMotion.css";

const benefits = [
  {
    title: "AI-Powered Management",
    description: "Bring profile tasks into one workspace, with AI assistance for review replies and business content drafts.",
    icon: Sparkles,
    tone: "violet",
    number: "01",
  },
  {
    title: "Save Valuable Time",
    description: "Keep locations, profile updates, reviews and drafts together so everyday management takes fewer steps.",
    icon: Clock3,
    tone: "blue",
    number: "02",
  },
  {
    title: "Smarter Review Management",
    description: "Review customer feedback in one place and prepare thoughtful AI-assisted replies for your review.",
    icon: MessageSquareText,
    tone: "indigo",
    number: "03",
  },
  {
    title: "Effortless Content Creation",
    description: "Build business post drafts with AI assistance, then edit them to fit your voice before publishing.",
    icon: WandSparkles,
    tone: "cyan",
    number: "04",
  },
  {
    title: "Performance Insights",
    description: "See available profile views, search interactions and customer actions in a clear analytics view.",
    icon: Eye,
    tone: "sky",
    number: "05",
  },
  {
    title: "SEO Visibility Insights",
    description: "Explore website audit observations and practical areas to review for your online presence.",
    icon: SearchCheck,
    tone: "purple",
    number: "06",
  },
];

const headingLead = "Everything You Need to Manage Your Google Business Profile.".split(" ");
const headingHighlight = "All in One Place.".split(" ");

export default function WhyChooseGMBot() {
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

  function handleCardPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--why-rotate-x", `${(0.5 - y) * 2.4}deg`);
    card.style.setProperty("--why-rotate-y", `${(x - 0.5) * 2.4}deg`);
    card.style.setProperty("--why-pointer-x", `${x * 100}%`);
    card.style.setProperty("--why-pointer-y", `${y * 100}%`);
  }

  function resetCardPointer(event) {
    event.currentTarget.style.removeProperty("--why-rotate-x");
    event.currentTarget.style.removeProperty("--why-rotate-y");
    event.currentTarget.style.removeProperty("--why-pointer-x");
    event.currentTarget.style.removeProperty("--why-pointer-y");
  }

  return (
    <section
      ref={sectionRef}
      id="why-choose-gmbot"
      className={`why-choose-section${visible ? " why-choose-visible" : ""}`}
    >
      <div className="why-choose-orb why-orb-one" aria-hidden="true" />
      <div className="why-choose-orb why-orb-two" aria-hidden="true" />
      <div className="why-choose-inner">
        <div className="why-choose-heading">
          <span className="why-choose-eyebrow"><i /> A MORE ORGANIZED WORKSPACE</span>
          <h2 aria-label="Everything You Need to Manage Your Google Business Profile. All in One Place.">
            <span className="why-heading-line" aria-hidden="true">
              {headingLead.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="why-heading-word" style={{ "--why-word-delay": `${120 + index * 42}ms` }}>{word}</span>{index < headingLead.length - 1 ? " " : ""}
                </Fragment>
              ))}
            </span>{" "}
            <span className="why-heading-highlight" aria-hidden="true">
              {headingHighlight.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="why-heading-word" style={{ "--why-word-delay": `${120 + (headingLead.length + index) * 42}ms` }}>{word}</span>{index < headingHighlight.length - 1 ? " " : ""}
                </Fragment>
              ))}
            </span>
          </h2>
          <p>Thoughtful tools for the everyday work of keeping your business profile up to date.</p>
        </div>

        <div className="why-grid-light" aria-hidden="true" />
        <div className="why-benefit-grid">
          {benefits.map(({ title, description, icon: Icon, tone, number }, index) => (
            <article
              className={`why-benefit-card why-tone-${tone}`}
              key={title}
              style={{
                "--why-delay": `${index * 115}ms`,
                "--why-entry-axis": index % 2 === 0 ? "x" : "y",
                "--why-entry-angle": `${index % 2 === 0 ? 6 : -6}deg`,
              }}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetCardPointer}
            >
              <span className="why-card-number">{number}</span>
              <span className="why-icon-wrap"><Icon size={22} strokeWidth={1.8} /><i aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="why-card-glow" />
              <span className="why-card-sheen" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
