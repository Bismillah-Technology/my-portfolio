
import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "923045151363";

const openWhatsApp = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const marketingServices = [
  {
    number: "01",
    icon: "🌐",
    tag: "Professional Website",
    title: "Lawyer & Law Firm Websites",
    description:
      "Professional websites that present your legal practice, practice areas, advocate profiles and contact information in a clear and trustworthy way.",
  },
  {
    number: "02",
    icon: "🔎",
    tag: "Search Engine Optimization",
    title: "Google SEO for Lawyers",
    description:
      "Improve your online visibility with search-friendly website content, relevant legal keywords, technical SEO and local search optimization.",
  },
  {
    number: "03",
    icon: "📍",
    tag: "Local Visibility",
    title: "Google Business Profile",
    description:
      "Help potential clients discover your law office through an optimized Google Business Profile, accurate business information and local visibility.",
  },
  {
    number: "04",
    icon: "📱",
    tag: "Social Media Marketing",
    title: "Social Media Management",
    description:
      "Build a professional online presence through legal awareness posts, practice-area promotions, branded graphics and social media content.",
  },
  {
    number: "05",
    icon: "✍️",
    tag: "Content Marketing",
    title: "Legal Content & Articles",
    description:
      "Publish informative articles, legal awareness content, service pages and educational posts that help people understand your areas of practice.",
  },
  {
    number: "06",
    icon: "💬",
    tag: "Client Communication",
    title: "WhatsApp Inquiry Integration",
    description:
      "Make it easier for website visitors to contact your office through WhatsApp inquiry buttons, contact forms and direct communication links.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Practice",
    description:
      "We learn about your legal practice, location, target audience and the services you want to promote.",
  },
  {
    number: "02",
    title: "Build Your Digital Presence",
    description:
      "We prepare your website, business profiles and professional marketing content according to your requirements.",
  },
  {
    number: "03",
    title: "Promote Your Services",
    description:
      "We work on SEO, social media visibility and suitable digital marketing campaigns.",
  },
  {
    number: "04",
    title: "Improve & Grow",
    description:
      "We review performance and discuss improvements to help strengthen your online presence.",
  },
];

function MarketingCard({ service, index }) {
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.07 }}
    >
      <div className="service-card-top">
        <span className="service-icon">{service.icon}</span>
        <span className="card-number">{service.number}</span>
      </div>

      <span className="service-tag">{service.tag}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <a
        href={openWhatsApp(
          `Assalam o Alaikum, I am interested in your ${service.title} service. Please share more details.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
      >
        Discuss this service <span>↗</span>
      </a>
    </motion.article>
  );
}

export default function LegalServicesMarketing() {
  return (
    <>
      <Helmet>
        <title>
          Digital Marketing for Lawyers & Law Firms | Bismillah Technologies
        </title>

        <meta
          name="description"
          content="Grow your legal practice with professional website development, Google SEO, local search optimization, social media marketing and WhatsApp inquiry integration for lawyers and law firms."
        />

        <meta
          name="keywords"
          content="digital marketing for lawyers, law firm website development, lawyer SEO, advocate digital marketing, legal services marketing, law firm social media marketing"
        />

        <link
          rel="canonical"
          href="https://www.bismillahtechnologies.com/legal-services"
        />
      </Helmet>

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="availability">
                <span className="status-dot" />
                DIGITAL GROWTH FOR LEGAL PROFESSIONALS
              </div>

              <h1>
                Grow your legal practice.
                <br />
                <span className="gradient-text">
                  Get noticed online.
                </span>
              </h1>

              <p className="hero-description">
                We help advocates, lawyers and law firms build a professional
                digital presence through website development, Google SEO,
                social media marketing and online client inquiry solutions.
              </p>

              <div className="hero-actions">
                <a
                  href={openWhatsApp(
                    "Assalam o Alaikum, I want to discuss digital marketing for my legal practice."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button"
                >
                  Contact Now <span>↗</span>
                </a>

                <a
                  href="#marketing-services"
                  className="button button-ghost"
                >
                  Explore Services
                </a>
              </div>

              <div className="hero-proof">
                <div>
                  <strong>Lawyers</strong>
                  <span>Individual advocates</span>
                </div>

                <div>
                  <strong>Law Firms</strong>
                  <span>Professional practices</span>
                </div>

                <div>
                  <strong>Online Growth</strong>
                  <span>Digital visibility</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <div className="visual-center">
                <span className="visual-symbol">⚖</span>
                <span>LEGAL DIGITAL GROWTH</span>
              </div>

              <div className="floating-card floating-card-top">
                <span className="mini-icon">🔎</span>
                <div>
                  <strong>Google Visibility</strong>
                  <small>Reach relevant audiences</small>
                </div>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="mini-icon">🌐</span>
                <div>
                  <strong>Professional Website</strong>
                  <small>Your practice online</small>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div className="container trust-inner">
            <span>OUR DIGITAL MARKETING FOCUS</span>
            <div>ADVOCATES</div>
            <div>LAW FIRMS</div>
            <div>LEGAL CONSULTANTS</div>
            <div>LEGAL PRACTICES</div>
          </div>
        </section>

        {/* MARKETING SERVICES */}
        <section className="section container" id="marketing-services">
          <div className="section-heading">
            <span className="eyebrow">DIGITAL MARKETING SERVICES</span>

            <h2>
              Everything your legal practice needs to grow online.
            </h2>

            <p>
              From building your first professional website to improving
              your visibility on Google, we provide digital solutions
              designed around your legal practice.
            </p>
          </div>

          <div className="service-grid">
            {marketingServices.map((service, index) => (
              <MarketingCard
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-heading centered">
              <span className="eyebrow">
                BUILT FOR LEGAL PROFESSIONALS
              </span>

              <h2>
                Your legal expertise deserves a professional online presence.
              </h2>

              <p>
                Potential clients often search online before contacting
                a lawyer. Make it easier for them to discover your practice,
                understand your services and reach your office.
              </p>
            </div>

            <div className="service-grid">
              <article className="service-card">
                <span className="service-icon">🏛</span>
                <h3>Showcase Your Practice</h3>
                <p>
                  Present your qualifications, professional profile,
                  practice areas, office location and contact details.
                </p>
              </article>

              <article className="service-card">
                <span className="service-icon">📈</span>
                <h3>Improve Online Visibility</h3>
                <p>
                  Help people searching for relevant legal services
                  discover your website and business profile.
                </p>
              </article>

              <article className="service-card">
                <span className="service-icon">📞</span>
                <h3>Make Contact Easier</h3>
                <p>
                  Add convenient inquiry options so visitors can contact
                  your office through forms, email or WhatsApp.
                </p>
              </article>

              <article className="service-card">
                <span className="service-icon">🎯</span>
                <h3>Reach Your Target Audience</h3>
                <p>
                  Develop marketing campaigns around your location,
                  legal practice areas and intended audience.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section container">
          <div className="section-heading">
            <span className="eyebrow">HOW WE WORK</span>

            <h2>
              A straightforward process for your digital growth.
            </h2>

            <p>
              We start by understanding your practice and then plan
              digital solutions according to your goals and budget.
            </p>
          </div>

          <div className="service-grid">
            {processSteps.map((step) => (
              <article className="service-card" key={step.number}>
                <span className="card-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT BANNER */}
        <section className="container">
          <div className="contact-banner">
            <span className="eyebrow">LET'S WORK TOGETHER</span>

            <h2>
              Ready to take your legal practice online?
            </h2>

            <p>
              Tell us about your law firm, legal services and marketing
              goals. We will discuss a suitable digital marketing solution
              for your practice.
            </p>

            <a
              href={openWhatsApp(
                "Assalam o Alaikum, I am interested in a digital marketing consultation for my legal practice. Please share more details."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              Contact Now on WhatsApp <span>↗</span>
            </a>
          </div>
        </section>

        {/* ETHICAL MARKETING */}
        <section className="container">
          <div className="notice-panel">
            <h2>Professional & Ethical Marketing</h2>

            <p>
              Marketing content and campaigns should accurately describe
              the lawyer's qualifications, services and professional status.
              All advertising must comply with applicable bar council,
              legal advertising, privacy and professional conduct rules.
              We do not guarantee client numbers, search rankings or
              specific business results.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
