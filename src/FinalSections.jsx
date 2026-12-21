import { useState } from "react";
import { ChartNoAxesCombined, ChevronDown, Link2, MessageSquareText, Plus, Sparkles } from "lucide-react";
import "./FinalSections.css";

const steps = [
  {
    title: "Connect Your Business",
    description: "Connect your Google Business Profile and access your business workspace.",
    icon: Link2,
  },
  {
    title: "Manage with AI",
    description: "Explore review management, AI content creation, business posts, SEO insights and available management tools.",
    icon: Sparkles,
  },
  {
    title: "Track Your Progress",
    description: "View available business performance insights and reports from one place.",
    icon: ChartNoAxesCombined,
  },
];

const questions = [
  ["What is GMBot AI?", "GMBot AI is a workspace for managing Google Business Profile activities, with tools for profile and location management, review replies, business post drafts, performance insights and website SEO observations."],
  ["Who can use GMBot AI?", "It is designed for businesses that manage a Google Business Profile, including local businesses and teams with multiple locations. Available profile access depends on the Google account and profiles connected to the workspace."],
  ["Do I need a Google Business Profile to use GMBot AI?", "Google Business Profile access is needed for profile management features. You can explore the illustrative dashboard preview on this page without connecting an account."],
  ["Can I manage multiple business locations?", "GMBot includes business profile and location management views for organizing available locations in one workspace. Which locations are accessible depends on the connected account's profile access."],
  ["Can GMBot AI help me respond to customer reviews?", "Yes. You can review customer feedback and prepare AI-assisted reply drafts. Review suggested replies before using them; the examples on this page are demonstrations."],
  ["Can I generate business posts using AI?", "The AI Content Studio can help create business post drafts. You can review and edit a draft before publishing it to your profile."],
  ["Does GMBot AI provide business performance insights?", "The dashboard can present available business profile metrics, such as profile views, search interactions and customer actions. The metrics shown in the preview are sample data, not live results."],
  ["Can GMBot AI help identify website SEO issues?", "SEO & Reports provides website audit observations and suggestions to review. These insights are not a guarantee of search ranking changes."],
  ["Is GMBot AI suitable for small businesses?", "GMBot is designed to help businesses keep profile tasks and available insights organized. The industry examples on this page show how different local businesses might use the workspace."],
  ["How do I get started with GMBot AI?", "Use the Get Started button to contact the GMBot team through the existing WhatsApp demo link. They can share current access and onboarding details."],
];

export function HowItWorks() {
  return (
    <section className="section final-how" id="how-it-works">
      <div className="section-heading reveal">
        <span className="eyebrow">A SIMPLE PLACE TO BEGIN</span>
        <h2>Get Started with GMBot AI in 3 Simple Steps</h2>
        <p>Connect your business, explore the tools and follow the insights available to you.</p>
      </div>
      <div className="final-step-grid">
        {steps.map(({ title, description, icon: Icon }, index) => (
          <article className="final-step-card reveal" key={title} style={{ transitionDelay: `${index * 100}ms` }}>
            <span className="final-step-number">0{index + 1}</span>
            <span className="final-step-icon"><Icon size={23} strokeWidth={1.8} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            {index < steps.length - 1 && <span className="final-step-connector" aria-hidden="true" />}
          </article>
        ))}
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="final-faq" id="faqs">
      <div className="final-faq-inner">
        <div className="section-heading reveal">
          <span className="eyebrow">ANSWERS AT A GLANCE</span>
          <h2>Got Questions? We've Got Answers.</h2>
          <p>A little more detail about what GMBot AI can help you explore.</p>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <article className={`faq-item${isOpen ? " faq-open" : ""}`} key={question}>
                <h3 id={`faq-question-${index}`}>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true">{isOpen ? <ChevronDown size={18} /> : <Plus size={18} />}</span>
                  </button>
                </h3>
                <div className="faq-answer" id={answerId} role="region" aria-labelledby={`faq-question-${index}`}>
                  <div><p>{answer}</p></div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCallToAction() {
  return (
    <section id="demo" className="final-cta reveal">
      <div className="final-cta-orb" />
      <span className="eyebrow">YOUR BUSINESS, MORE ORGANIZED</span>
      <h2>Ready to Make Your Business Stand Out on Google?</h2>
      <p>Bring your Google Business Profile management, AI-powered content and business insights together with GMBot AI.</p>
      <div className="final-cta-actions">
        <a
          href="https://wa.me/919629600230?text=Hi%2C%20I%20would%20like%20to%20get%20started%20with%20GMBot%20AI."
          target="_blank"
          rel="noopener noreferrer"
          className="white-btn"
        >Get Started with GMBot AI <span aria-hidden="true">↗</span></a>
        <a href="#features" className="final-cta-secondary">Explore Features <span aria-hidden="true">↓</span></a>
      </div>
      <small className="final-cta-note">Get in touch with our team to learn about current access and onboarding.</small>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <a href="#home" aria-label="GMBot AI home"><img src="/gmbot-logo.webp" alt="GMBot AI" /></a>
          <p>AI-powered tools to simplify Google Business Profile management and help businesses understand their online presence.</p>
          <a className="site-footer-contact" href="https://wa.me/919629600230" target="_blank" rel="noopener noreferrer">
            <MessageSquareText size={15} /> WhatsApp · +91 96296 00230
          </a>
        </div>
        <div className="site-footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#dashboard-preview">Dashboard Preview</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#faqs">FAQs</a>
        </div>
        <div className="site-footer-column">
          <h3>Product</h3>
          <a href="#dashboard-preview">Business Profile Management</a>
          <a href="#product-demo">AI Content Studio</a>
          <a href="#showcase">Review Management</a>
          <a href="#dashboard-preview">Analytics</a>
          <a href="#dashboard-preview">SEO &amp; Reports</a>
        </div>
        <div className="site-footer-column site-footer-legal">
          <h3>Legal</h3>
          <span>Privacy Policy <small>Coming soon</small></span>
          <span>Terms &amp; Conditions <small>Coming soon</small></span>
          <a href="https://technovahub.in" target="_blank" rel="noopener noreferrer">TechnovaHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© 2026 GMBot AI. All rights reserved.</span>
        <span>Powered by TechnovaHub</span>
      </div>
    </footer>
  );
}
