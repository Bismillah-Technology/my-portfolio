
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";
import "./App.css";

// Pages
import SpeedBrowserPrivacyPolicy from "./components/SpeedBrowserPrivacyPolicy";
import FlutterAppBundleGuide from "./components/FlutterAppBundleGuide";
import LottieFlutterBlog from "./components/blogs/LottieBlog";
import SmartManagerPrivacyPolicy from "./components/SmartManagerPrivacyPolicy";
import BismillahTechnologyWebsite from "./components/a_1_it_site";
import GameBoxPrivacyPolicy from "./components/GameBoxPrivacyPolicy";
import AiBeautyCameraTerms from "./components/AiBeautyCameraTerms";
import HandmadeDecor from "./HandmadeDecor";
import LegalServicesMarketing from "./LegalServicesMarketing";
import SportsProducts from "./SportsProducts";
import Cars from "./Cars";
import Property from "./Property";
import VisaServices from "./VisaServices";
import AppLockerTerms from "./AppLockerTerms";
import PrivacyPolicyAICamera from "./PrivacyPolicyAICamera";

// =====================================================
// APPLICATION PORTFOLIO
// =====================================================

const apps = [
  {
    name: "Python Network Traffic Monitor",
    category: "Python, FastAPI & Networking",
    description:
      "A Python-based network traffic monitoring project that uses proxy configuration and certificate-based HTTPS inspection in authorized test environments to capture, log, store, and review request URLs.",
    features: [
      "Python and FastAPI backend",
      "Proxy-based HTTP/HTTPS traffic inspection",
      "Certificate configuration for authorized testing",
      "URL logging and database storage",
      "Saved request records for later review",
    ],
    playUrl: "",
  },
  {
    name: "Call Blocker",
    category: "Privacy & Productivity",
    description:
      "Manage unwanted calls with configurable blocking modes, trusted contacts, block lists, and call history.",
    features: [
      "Configurable call blocking modes",
      "Trusted contacts and block lists",
      "Call history and number management",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.callblocker",
  },
  {
    name: "Anti-Theft: GPS Phone Tracker",
    category: "Security & Utilities",
    description:
      "A phone security utility designed to support anti-theft and lost-device tracking features.",
    features: [
      "Anti-theft utility",
      "Phone security features",
      "Device protection workflow",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.bismillahtechnolohy.donttouchmyphone",
  },
  {
    name: "Resume Builder CV Maker PDF",
    category: "Career & Productivity",
    description:
      "A CV and resume utility to help users prepare professional career documents.",
    features: [
      "Resume creation workflow",
      "CV formatting",
      "Career document preparation",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.cv.resume.maker.writer.editor.reader.pdf.doc",
  },
  {
    name: "Baby Browser Safe Family Child",
    category: "Family & Safety",
    description:
      "A family-oriented browsing utility designed around a safer browsing experience for children.",
    features: [
      "Family-focused browsing",
      "Child-friendly experience",
      "Simple browsing workflow",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.findlostphone",
  },
  {
    name: "Theft Tracker: Find Lost Phone",
    category: "Security & Utilities",
    description:
      "A phone utility focused on helping users access lost-phone and theft-related tracking features.",
    features: [
      "Lost-phone utility",
      "Theft-related tools",
      "Device security workflow",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.TheftTracker",
  },
  {
    name: "QR Barcode Scanner & Generator",
    category: "Tools & Utilities",
    description:
      "A utility for scanning and generating QR codes and barcodes.",
    features: [
      "QR code scanning",
      "Barcode scanning",
      "QR code generation",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.qr.barcode.scanner.reader.free",
  },
  {
    name: "Track Phone: All Call Tracker",
    category: "Phone & Utilities",
    description:
      "A phone utility listed in the Bismillah Technology developer portfolio.",
    features: [
      "Phone utility tools",
      "Call-related features",
      "Convenient mobile workflow",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.shaketoflashlight",
  },
  {
    name: "Filter Selfi Camera & Recorder",
    category: "Camera & Photography",
    description:
      "A camera utility focused on selfie filters and recording features.",
    features: [
      "Selfie camera tools",
      "Filter-focused experience",
      "Recording features",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.emergencycamera",
  },
  {
    name: "App Locker",
    category: "Privacy & Security",
    description:
      "An app-locking project focused on protecting access to supported apps through a clear setup and permission flow.",
    features: [
      "App-lock setup experience",
      "Permission explanations",
      "Privacy-focused interface",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
  },
  {
    name: "All-in-One Translator",
    category: "Language & Utilities",
    description:
      "A translation project focused on multilingual communication and on-device translation where supported.",
    features: [
      "Language translation workflow",
      "Offline-first design goals",
      "Simple language selection",
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
  },
];

// =====================================================
// SOFTWARE DEVELOPMENT SERVICES
// =====================================================

const services = [
  {
    number: "01",
    title: "Android App Development",
    description:
      "Native Android applications built with Kotlin, Java, Jetpack Compose and AndroidX. Work includes application architecture, API integration, local storage and production preparation.",
    technologies: "Kotlin · Java · Compose · MVVM",
  },
  {
    number: "02",
    title: "Flutter Development",
    description:
      "Cross-platform application development with reusable interfaces, API integration, structured state management and maintainable project organization.",
    technologies: "Flutter · Dart · REST APIs",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Responsive business websites, product portfolios and web interfaces designed around clear navigation, accessibility, performance and search discoverability.",
    technologies: "React · JavaScript · CSS",
  },
  {
    number: "04",
    title: "Backend & API Integration",
    description:
      "Application backends and integrations using PHP, MySQL and REST APIs, with attention to data validation and reliable communication between systems.",
    technologies: "PHP · MySQL · REST APIs",
  },
];

// =====================================================
// DIGITAL MARKETING SERVICES
// =====================================================

const marketingServices = [
  {
    number: "01",
    icon: "🌍",
    title: "Global Brand Marketing",
    description:
      "Build your brand presence online and promote your products or services to relevant audiences across international markets.",
    link: "/contact",
    linkText: "Promote your brand",
  },
  {
    number: "02",
    icon: "🔎",
    title: "SEO & Google Visibility",
    description:
      "Improve your website's search visibility through relevant keywords, technical SEO, content optimization and local search strategies.",
    link: "/contact",
    linkText: "Grow on Google",
  },
  {
    number: "03",
    icon: "📱",
    title: "Social Media Marketing",
    description:
      "Promote your business through professional social media content, branded graphics, campaigns and audience engagement.",
    link: "/contact",
    linkText: "Market on social media",
  },
  {
    number: "04",
    icon: "🌐",
    title: "Business Website & Branding",
    description:
      "Create a professional online identity with a business website, brand presentation and customer inquiry options.",
    link: "/contact",
    linkText: "Build your online presence",
  },
  {
    number: "05",
    icon: "⚖️",
    title: "Marketing for Lawyers",
    description:
      "Digital marketing solutions for advocates, independent lawyers and law firms looking to present and promote their legal practices online.",
    link: "/legal-services",
    linkText: "Explore legal marketing",
  },
  {
    number: "06",
    icon: "🏡",
    title: "Products & Handmade Businesses",
    description:
      "Help handmade crafts, home decor brands and product-based businesses showcase their work and receive online customer inquiries.",
    link: "/home-made-handicraftiong-and-decorations-items",
    linkText: "Explore handmade decor",
  },
  {
    number: "07",
    icon: "🏏",
    title: "Sports Products & Equipment",
    description:
      "Promote sports manufacturers, suppliers and exporters. Showcase cricket, football, hockey, polo, fitness, beach sports and other sporting goods to international buyers.",
    link: "/sports-products",
    linkText: "Explore sports products",
  },
  {
    number: "08",
    icon: "🚗",
    title: "Cars, Motorcycles & Rentals",
    description:
      "Connect with customers interested in renting, buying or selling new and used cars, motorcycles and other vehicles through our vehicle network.",
    link: "/cars",
    linkText: "Explore vehicles",
  },
  {
    number: "09",
    icon: "🏘️",
    title: "Property & Real Estate",
    description:
      "Share property requirements for buying, selling or renting residential and commercial plots, houses, apartments and other real estate.",
    link: "/property",
    linkText: "Explore property services",
  },
  {
    number: "10",
    icon: "🛂",
    title: "Global Visa & Immigration Consultancy",
    description:
      "Get guidance and inquiry coordination for UAE and worldwide visit, work, study, family, business and other visa categories.",
    link: "/visa-services",
    linkText: "Explore visa services",
  },
];

// =====================================================
// BLOG ARTICLES
// =====================================================

const articles = [
  {
    slug: "android-app-architecture",
    title: "Choosing an Architecture for an Android Application",
    category: "Android Development",
    description:
      "Learn how presentation, business logic and data responsibilities can be separated to make an Android project easier to maintain and test.",
    body: [
      {
        heading: "Separate responsibilities",
        text:
          "A maintainable Android project gives each layer a clear responsibility. The UI displays state and forwards user actions, the domain layer holds reusable business rules when needed, and the data layer manages repositories, network requests and local persistence.",
      },
      {
        heading: "Choose an architecture that fits",
        text:
          "MVVM is a practical starting point for many applications. A ViewModel exposes screen state, while repositories coordinate data sources. Smaller applications may not need a separate domain layer for every feature. Architecture should reduce complexity rather than create unnecessary abstractions.",
      },
      {
        heading: "Handle asynchronous work",
        text:
          "Kotlin coroutines and Flow can help represent asynchronous operations and observable state. UI code should collect state in a lifecycle-aware way, while network failures, loading states and empty results should be handled explicitly.",
      },
      {
        heading: "Test important behavior",
        text:
          "Prioritize tests for business rules, repository behavior and important UI states. Clear interfaces and predictable state transitions make failures easier to reproduce and fix.",
      },
    ],
  },
  {
    slug: "responsive-react-websites",
    title: "Building Responsive React Websites",
    category: "Web Development",
    description:
      "A practical overview of responsive layouts, reusable components, navigation and production build checks for React websites.",
    body: [
      {
        heading: "Start with the content",
        text:
          "Identify the information visitors need before choosing animations or decorative effects. A company website should clearly explain its services, products, work and contact options.",
      },
      {
        heading: "Use reusable components",
        text:
          "Shared navigation, footers, buttons and content cards make a React site more consistent. Keep components focused and store repeated content in data structures where appropriate.",
      },
      {
        heading: "Design for different screens",
        text:
          "Use flexible widths, responsive grids and readable typography. Test menus, buttons, forms and long text on both small and large screens rather than relying on a desktop preview alone.",
      },
      {
        heading: "Check production output",
        text:
          "Run the production build before publishing. Verify internal links, browser console errors, page titles, image loading and direct access to important routes.",
      },
    ],
  },
  {
    slug: "app-store-release-checklist",
    title: "An Android App Release Checklist",
    category: "App Publishing",
    description:
      "Review application quality, store listing accuracy, permissions, privacy disclosures and release testing before publishing an update.",
    body: [
      {
        heading: "Test the release build",
        text:
          "Install a release-signed build and test core user journeys. Check startup, navigation, permission denial, offline behavior and supported Android versions. Review crash and ANR reports when available.",
      },
      {
        heading: "Review permissions and data",
        text:
          "Each permission should support a legitimate, clearly explained feature. Make sure the privacy policy accurately describes actual data collection, sharing, retention and deletion practices.",
      },
      {
        heading: "Prepare the store listing",
        text:
          "Screenshots, descriptions and feature claims should accurately represent the released application. Do not advertise capabilities that are not implemented or available to users.",
      },
      {
        heading: "Roll out carefully",
        text:
          "Review Play Console warnings and policy notices before rollout. Use staged rollout where appropriate and monitor stability after release.",
      },
    ],
  },
];

// =====================================================
// SHARED SEO COMPONENT
// =====================================================

function PageMeta({ title, description, path = "" }) {
  const canonical = `https://www.bismillahtechnologies.com${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}

// =====================================================
// HEADER
// =====================================================

function Header() {
  const location = useLocation();

  const links = [
    ["/", "Home"],
    ["/apps", "Our Apps"],
    ["/services", "Services"],
    ["/blog", "Insights"],
    ["/about", "About"],
  ];

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">B</span>
          <span>
            <strong>Bismillah Technology</strong>
            <small>SOFTWARE & DIGITAL SOLUTIONS</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([url, label]) => (
            <Link
              key={url}
              to={url}
              className={
                location.pathname === url
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {label}
            </Link>
          ))}

          <Link to="/contact" className="button button-small">
            Let's Talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

// =====================================================
// FOOTER
// =====================================================

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">B</span>
            <span>
              <strong>Bismillah Technology</strong>
              <small>SOFTWARE & DIGITAL SOLUTIONS</small>
            </span>
          </Link>

          <p className="muted footer-copy">
            Software development and digital marketing solutions
            helping businesses build their brands, reach customers
            and grow their presence in global markets.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/apps">Our Apps</Link>
          <Link to="/services">Software Services</Link>
          <Link to="/legal-services">Lawyer Marketing</Link>
          <Link to="/home-made-handicraftiong-and-decorations-items">
            Handmade Decor
          </Link>
          <Link to="/sports-products">Sports Products & Equipment</Link>
          <Link to="/cars">Cars, Motorcycles & Vehicle Rentals</Link>
          <Link to="/property">Property & Real Estate</Link>
          <Link to="/visa-services">Visa & Immigration Consultancy</Link>
          <Link to="/blog">Technical Articles</Link>
        
          <Link to="/contact">Contact Us</Link>
        </div>

        <div>
          <h3>Information</h3>
          <Link to="/about">About Us</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Bismillah Technology.
        </span>
        <span>
          Software · Marketing · Global Business Growth
        </span>
      </div>
    </footer>
  );
}

// =====================================================
// WEBSITE SHELL
// =====================================================

function Shell({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

// =====================================================
// SECTION HEADING
// =====================================================

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

// =====================================================
// HOMEPAGE
// =====================================================

function Home() {
  return (
    <>
      <PageMeta
        title="Bismillah Technology | Software Development & Global Digital Marketing"
        description="Bismillah Technology provides software development and digital marketing solutions, helping businesses build brands, promote products and services, reach international customers and grow online."
      />

      {/* MAIN HERO */}
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="availability">
              <span className="status-dot" />
              SOFTWARE DEVELOPMENT & GLOBAL DIGITAL MARKETING
            </div>

            <h1>
              Build your brand.
              <br />
              <span className="gradient-text">
                Grow your business worldwide.
              </span>
            </h1>

            <p className="hero-description">
              Bismillah Technology is a software development and
              digital marketing company helping individuals,
              entrepreneurs and businesses build their digital
              presence, promote their brands and reach customers
              across the world.

              From custom mobile applications and business websites
              to SEO, social media marketing and online brand
              promotion, we help turn business ideas into digital
              opportunities.
            </p>

            <div className="hero-actions">
              <Link className="button" to="/services">
                Explore Our Solutions <span aria-hidden="true">↗</span>
              </Link>

              <Link className="button button-ghost" to="/contact">
                Grow Your Business
              </Link>
            </div>

            <div className="hero-proof">
              <span>
                <strong>Software</strong>
                Mobile & Web Applications
              </span>

              <span>
                <strong>Marketing</strong>
                Digital Brand Promotion
              </span>

              <span>
                <strong>Worldwide</strong>
                Global Online Reach
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-center">
              <span className="visual-symbol">B.</span>
              <span>BUILD · PROMOTE · GROW</span>
            </div>

            <div className="floating-card floating-card-top">
              <span className="mini-icon">{"</>"}</span>
              <span>
                <strong>Software Solutions</strong>
                <small>Apps, websites & technology</small>
              </span>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="mini-icon">🌍</span>
              <span>
                <strong>Global Marketing</strong>
                <small>Reach customers worldwide</small>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container trust-inner">
          <span>WHAT WE BRING TO YOUR BUSINESS</span>
          <div>SOFTWARE</div>
          <div>WEBSITES</div>
          <div>SEO</div>
          <div>SOCIAL MEDIA</div>
          <div>BRAND GROWTH</div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section container">
        <SectionHeading
          eyebrow="WHO WE ARE"
          title="One technology partner. Multiple ways to grow."
          description="We combine software engineering with digital marketing to help businesses establish their online presence, connect with customers and expand beyond geographical boundaries."
        />

        <div className="service-grid">
          <motion.article
            className="service-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
          >
            <span className="card-number">01</span>
            <h3>Software Development</h3>
            <p>
              We develop Android applications, Flutter apps,
              business websites, web platforms and backend
              integrations to support modern business needs.
            </p>
            <Link to="/services" className="text-link">
              Explore software services ↗
            </Link>
          </motion.article>

          <motion.article
            className="service-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <span className="card-number">02</span>
            <h3>Digital Marketing</h3>
            <p>
              We help businesses promote their brands through
              search engine optimization, social media, online
              content and digital marketing strategies.
            </p>
            <Link to="/contact" className="text-link">
              Discuss marketing ↗
            </Link>
          </motion.article>

          <motion.article
            className="service-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
          >
            <span className="card-number">03</span>
            <h3>Global Business Growth</h3>
            <p>
              Whether you are a lawyer, a handmade crafts seller
              or another business owner, we help you build an
              online presence and reach relevant audiences.
            </p>
            <Link to="/contact" className="text-link">
              Grow your business ↗
            </Link>
          </motion.article>
        </div>
      </section>

      {/* SOFTWARE SERVICES */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="SOFTWARE DEVELOPMENT"
            title="Technology built around your business goals."
            description="From mobile applications to business websites and backend integrations, we create digital products designed around practical requirements."
          />

          <div className="service-grid">
            {services.map((service, index) => (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                }}
              >
                <span className="card-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="technology-label">
                  {service.technologies}
                </span>
              </motion.article>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/services" className="text-link">
              Explore software services ↗
            </Link>
          </div>
        </div>
      </section>

      {/* DIGITAL MARKETING */}
      <section className="section container">
        <SectionHeading
          eyebrow="DIGITAL MARKETING & BRAND PROMOTION"
          title="Take your business beyond local boundaries."
          description="Your business deserves to be discovered. We help brands establish an online presence, promote their products and services, and connect with potential customers in relevant markets around the world."
        />

        <div className="service-grid">
          {marketingServices.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
              }}
            >
              <span className="service-icon">{service.icon}</span>
              <span className="card-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <Link className="text-link" to={service.link}>
                {service.linkText} ↗
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="section-cta">
          <Link to="/contact" className="button">
            Discuss Your Marketing Project ↗
          </Link>
        </div>
      </section>

      {/* BUSINESS EXAMPLES */}
{/* BUSINESS EXAMPLES */}
<section className="section section-soft">
  <div className="container">
    <SectionHeading
      eyebrow="BUSINESSES WE CAN HELP"
      title="Different businesses. One digital growth partner."
      description="Every business has a different audience and different goals. We create digital solutions around the type of business, its services and its target market."
    />

    <div className="service-grid">
      <article className="service-card">
        <span className="service-icon">⚖️</span>
        <span className="eyebrow">PROFESSIONAL SERVICES</span>
        <h3>Lawyers & Law Firms</h3>
        <p>
          Help advocates and law firms present their legal
          practice through professional websites, Google
          visibility, social media content and online
          inquiry solutions.
        </p>
        <Link to="/legal-services" className="text-link">
          Explore lawyer marketing ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🏡</span>
        <span className="eyebrow">PRODUCT & HANDMADE BRANDS</span>
        <h3>Handmade Decor & Crafts</h3>
        <p>
          Help handmade product sellers showcase their
          creations, build a recognizable brand and receive
          online inquiries from interested customers.
        </p>
        <Link
          to="/home-made-handicraftiong-and-decorations-items"
          className="text-link"
        >
          Explore handmade decor ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🏏</span>
        <span className="eyebrow">SPORTS INDUSTRY</span>
        <h3>Sports Products & Equipment</h3>
        <p>
          Promote sports manufacturers, suppliers and exporters,
          especially from Sialkot. Showcase cricket bats, balls,
          footballs, gloves, pads, hockey sticks, polo equipment,
          fitness products and beach sports accessories to
          international buyers.
        </p>
        <Link to="/sports-products" className="text-link">
          Explore sports products ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🚗</span>
        <span className="eyebrow">VEHICLES & TRANSPORT</span>
        <h3>Cars, Motorcycles & Rentals</h3>
        <p>
          Explore assistance with car and motorcycle rentals,
          as well as buying or selling new and used vehicles.
          Vehicle options, condition, rates and availability are
          confirmed directly before proceeding.
        </p>
        <Link to="/cars" className="text-link">
          Explore vehicle services ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🏘️</span>
        <span className="eyebrow">REAL ESTATE</span>
        <h3>Property & Real Estate</h3>
        <p>
          Share your budget and preferred location for assistance
          with buying, selling or renting plots, houses, apartments
          and commercial properties in Rawalpindi, Islamabad and
          other listed areas.
        </p>
        <Link to="/property" className="text-link">
          Explore property services ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🛂</span>
        <span className="eyebrow">GLOBAL TRAVEL & IMMIGRATION</span>
        <h3>Visa & Immigration Consultancy</h3>
        <p>
          Get guidance for UAE and worldwide visit, work, student,
          family, business and other visa categories. Visa decisions
          remain with the relevant embassy or immigration authority.
        </p>
        <Link to="/visa-services" className="text-link">
          Explore visa consultancy ↗
        </Link>
      </article>

      <article className="service-card">
        <span className="service-icon">🌍</span>
        <span className="eyebrow">MORE INDUSTRIES</span>
        <h3>Businesses Around the World</h3>
        <p>
          We also welcome entrepreneurs, consultants,
          product brands, service providers and businesses
          looking to establish or improve their digital
          presence.
        </p>
        <Link to="/contact" className="text-link">
          Tell us about your business ↗
        </Link>
      </article>
    </div>
  </div>
</section>

      {/* OUR APPLICATIONS */}
      <section className="section container">
        <SectionHeading
          eyebrow="OUR PRODUCTS"
          title="Applications made for everyday needs."
          description="Explore our software projects and visit the official store listing when an application is publicly available."
        />

        <AppGrid limit={3} />

        <div className="section-cta">
          <Link to="/apps" className="button button-ghost">
            Explore all applications ↗
          </Link>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="ENGINEERING NOTES"
            title="Knowledge worth sharing."
            description="Practical guides covering application architecture, web development and app publishing."
          />

          <ArticleGrid limit={3} />

          <div className="section-cta">
            <Link to="/blog" className="text-link">
              Read all articles ↗
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container">
        <div className="contact-banner">
          <span className="eyebrow">
            LET'S GROW YOUR BUSINESS
          </span>

          <h2>
            Have a business idea or want to grow your brand online?
          </h2>

          <p>
            Whether you need a mobile application, a professional
            website, digital marketing or global brand promotion,
            tell us about your goals. Let's discuss the right
            digital solution for your business.
          </p>

          <Link to="/contact" className="button">
            Start a Conversation ↗
          </Link>
        </div>
      </section>
    </>
  );
}

// =====================================================
// APPLICATION GRID
// =====================================================

function AppGrid({ limit }) {
  const list =
    typeof limit === "number" ? apps.slice(0, limit) : apps;

  return (
    <div className="app-grid">
      {list.map((app, index) => (
        <motion.article
          className="app-card"
          key={app.name}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.3,
            delay: index * 0.05,
          }}
        >
          <div className="app-art">
            <span>
              {app.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)}
            </span>
            <div className="app-art-orbit" />
          </div>

          <span className="eyebrow">{app.category}</span>
          <h3>{app.name}</h3>
          <p>{app.description}</p>

          <ul className="feature-list">
            {app.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          {app.playUrl ? (
            <a
              className="text-link"
              href={app.playUrl}
              target="_blank"
              rel="noreferrer"
            >
              View Google Play listing ↗
            </a>
          ) : (
            <span className="coming-note">
              Project information · Listing link to be added
            </span>
          )}
        </motion.article>
      ))}
    </div>
  );
}

// =====================================================
// APPS PAGE
// =====================================================

function AppsPage() {
  return (
    <PageLayout
      path="/apps"
      title="Our Apps | Bismillah Technology"
      description="Explore mobile application projects from Bismillah Technology, including features, product details and official Google Play links where available."
      eyebrow="OUR PRODUCTS"
      heading="Software designed for real-world needs."
      intro="Our product portfolio includes mobile utilities and application concepts. Product descriptions below explain the intended purpose and features; public availability is identified separately."
    >
      <AppGrid />

      <div className="notice-panel">
        <h2>Product availability</h2>
        <p>
          Only the official store listings linked above should be treated as
          confirmed download destinations. Other projects may be under
          development or awaiting publication.
        </p>
      </div>
    </PageLayout>
  );
}

// =====================================================
// SERVICES PAGE
// =====================================================

function ServicesPage() {
  return (
    <PageLayout
      path="/services"
      title="Software & Digital Marketing Services | Bismillah Technology"
      description="Explore software development, Android, Flutter, web development, SEO and digital marketing solutions from Bismillah Technology."
      eyebrow="OUR SERVICES"
      heading="Technology and marketing for business growth."
      intro="We combine software development and digital marketing to help businesses create useful digital products, build their online presence and reach customers."
    >
      <h2>Software Development</h2>

      <div className="service-grid service-grid-page">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="card-number">{service.number}</span>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <span className="technology-label">
              {service.technologies}
            </span>
            <Link className="text-link" to="/contact">
              Discuss your requirements ↗
            </Link>
          </article>
        ))}
      </div>

      <div className="section">
        <SectionHeading
          eyebrow="DIGITAL MARKETING"
          title="Help your business get discovered online."
          description="We support businesses with digital marketing services designed to strengthen their online presence and connect with relevant audiences."
        />

        <div className="service-grid service-grid-page">
          {marketingServices.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-icon">{service.icon}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <Link className="text-link" to={service.link}>
                {service.linkText} ↗
              </Link>
            </article>
          ))}
        </div>
      </div>

      <div className="notice-panel">
        <h2>How a project starts</h2>
        <p>
          We first clarify the problem, required platforms, target
          audience, expected features, available assets and delivery
          constraints. Scope, timeline and pricing are agreed on
          before implementation or marketing work begins.
        </p>
      </div>
    </PageLayout>
  );
}

// =====================================================
// ARTICLE GRID
// =====================================================

function ArticleGrid({ limit }) {
  const list =
    typeof limit === "number" ? articles.slice(0, limit) : articles;

  return (
    <div className="article-grid">
      {list.map((article, index) => (
        <motion.article
          className="article-card"
          key={article.slug}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.3,
            delay: index * 0.05,
          }}
        >
          <span className="eyebrow">{article.category}</span>

          <h3>
            <Link to={`/blog/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          <p>{article.description}</p>

          <Link
            className="text-link"
            to={`/blog/${article.slug}`}
          >
            Read article ↗
          </Link>
        </motion.article>
      ))}
    </div>
  );
}

// =====================================================
// BLOG PAGE
// =====================================================

function BlogPage() {
  return (
    <PageLayout
      path="/blog"
      title="Technical Articles | Bismillah Technology"
      description="Read practical articles about Android architecture, responsive React websites and responsible Android app publishing."
      eyebrow="KNOWLEDGE & INSIGHTS"
      heading="Practical notes from software development."
      intro="Explore introductory guides written to explain software engineering decisions, implementation practices and release preparation."
    >
      <ArticleGrid />

      <p className="muted editorial-note">
        Articles are educational starting points. Always verify current
        platform documentation and requirements before making production changes.
      </p>
    </PageLayout>
  );
}

// =====================================================
// SINGLE ARTICLE PAGE
// =====================================================

function ArticlePage() {
  const location = useLocation();
  const slug = location.pathname.split("/").filter(Boolean).pop();

  const article = articles.find((item) => item.slug === slug);

  if (!article) return <NotFound />;

  return (
    <PageLayout
      path={`/blog/${article.slug}`}
      title={`${article.title} | Bismillah Technology`}
      description={article.description}
      eyebrow={article.category}
      heading={article.title}
      intro={article.description}
    >
      <article className="long-article">
        <div className="article-meta">
          Bismillah Technology · Technical guide
        </div>

        {article.body.map((section, index) => (
          <section key={section.heading}>
            <h2>
              {index + 1}. {section.heading}
            </h2>
            <p>{section.text}</p>
          </section>
        ))}

        <div className="notice-panel">
          <h2>Need help with a software project?</h2>
          <p>Share your requirements with our development team.</p>
          <Link className="button" to="/contact">
            Contact us ↗
          </Link>
        </div>
      </article>
    </PageLayout>
  );
}

// =====================================================
// REUSABLE PAGE LAYOUT
// =====================================================

function PageLayout({
  path,
  title,
  description,
  eyebrow,
  heading,
  intro,
  children,
}) {
  return (
    <>
      <PageMeta
        title={title}
        description={description}
        path={path}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{heading}</h1>
          <p>{intro}</p>
        </div>
      </section>

      <section className="section container">
        {children}
      </section>
    </>
  );
}

// =====================================================
// ABOUT PAGE
// =====================================================

function AboutPage() {
  return (
    <PageLayout
      path="/about"
      title="About Us | Bismillah Technology"
      description="Learn about Bismillah Technology, a software development and digital marketing company helping businesses grow online."
      eyebrow="ABOUT US"
      heading="Software, marketing and digital business solutions."
      intro="Bismillah Technology helps individuals, entrepreneurs and businesses build digital products, establish their online presence and promote their brands to relevant audiences."
    >
      <div className="prose">
        <h2>Who we are</h2>
        <p>
          Bismillah Technology is a software development and digital
          solutions company. Our work combines mobile application
          development, web development, backend integrations and
          digital marketing services.
        </p>

        <h2>Software development</h2>
        <p>
          We work on native Android applications, cross-platform
          mobile applications, responsive business websites and
          backend/API integrations. Our goal is to build practical
          software around real user and business requirements.
        </p>

        <h2>Digital marketing and brand promotion</h2>
        <p>
          A business needs more than a website to grow online.
          It also needs visibility, clear communication and
          meaningful ways to reach its intended audience.
          Our digital marketing solutions help businesses
          strengthen their online presence through website
          development, SEO, social media marketing, content
          and brand promotion.
        </p>

<h2>Working with different industries</h2>
<p>
  Our digital solutions can support a variety of businesses.
  Lawyers and law firms can promote their professional
  practices online, while handmade decor sellers can showcase
  their products and receive customer inquiries.

  We also support sports manufacturers, suppliers and exporters
  by helping them showcase sports products and equipment to
  potential international buyers. This includes cricket,
  football, hockey, polo, fitness, beach sports and other
  sporting goods.

  Our business coordination pages also cover cars and motorcycles
  for rental, buying and selling; property inquiries for buying,
  selling and renting; and visa and immigration consultancy
  guidance for UAE and worldwide destinations. Vehicle and property
  availability is confirmed per inquiry, while visa decisions are
  made by the relevant embassy or immigration authority.

  We welcome businesses, service providers and entrepreneurs
  looking to establish or expand their digital presence.
</p>

        <h2>Worldwide digital opportunities</h2>
        <p>
          Online platforms allow businesses to introduce their
          products and services to audiences beyond their local
          areas. We aim to help businesses establish a digital
          presence that supports their goals and intended markets.
        </p>

        <h2>Honest and practical approach</h2>
        <p>
          We discuss project requirements, available resources,
          expected deliverables and realistic goals before work
          begins. Marketing results, customer numbers and search
          rankings are not guaranteed.
        </p>

        <h2>Get in touch</h2>
        <p>
          For software development, marketing or business inquiries,
          please visit our <Link to="/contact">contact page</Link>.
        </p>
      </div>
    </PageLayout>
  );
}

// =====================================================
// PRIVACY POLICY
// =====================================================

function PrivacyPage() {
  return (
    <PageLayout
      path="/privacy-policy"
      title="Privacy Policy | Bismillah Technology"
      description="Read the privacy information for visitors to the Bismillah Technology website."
      eyebrow="LEGAL INFORMATION"
      heading="Privacy Policy"
      intro="This policy explains how website information may be handled when you visit our website or contact us."
    >
      <div className="prose">
        <p>
          <strong>Last updated: October 27, 2026</strong>
        </p>

        <h2>1. Scope of this policy</h2>
        <p>
          This policy applies to the Bismillah Technology website.
          Individual mobile applications may have separate privacy
          policies describing their own features, permissions and
          data practices.
        </p>

        <h2>2. Information you provide</h2>
        <p>
          If you contact us by email, we may receive your email
          address, message and any information you choose to include.
          We use this information to respond to your inquiry and
          communicate about your request.
        </p>

        <h2>3. Website logs and technical information</h2>
        <p>
          Our hosting provider and security services may process
          technical information such as IP address, browser details,
          request timestamps and error logs to deliver, secure and
          troubleshoot the website. Confirm the exact logs and
          retention periods with your hosting setup.
        </p>

        <h2>4. Cookies and advertising</h2>
        <p>
          This website may use essential technical storage and,
          if enabled, analytics or advertising technologies.
          Third-party advertising providers may use cookies or
          similar technologies subject to their own policies and
          applicable consent requirements. Update this section
          to reflect the actual services enabled on this website.
        </p>

        <h2>5. How information is used</h2>
        <p>
          Information may be used to answer inquiries, maintain
          website functionality, protect the service, investigate
          technical issues and comply with legal obligations.
          We do not promise that no data is processed by
          third-party infrastructure providers.
        </p>

        <h2>6. Sharing and retention</h2>
        <p>
          Information may be processed by service providers needed
          to operate the website or where disclosure is legally
          required. Retention depends on the purpose, security
          needs and applicable obligations.
        </p>

        <h2>7. Your choices</h2>
        <p>
          You may choose not to send personal information through
          optional communications. Depending on applicable law,
          you may have rights to request access, correction or
          deletion of personal information.
        </p>

        <h2>8. Children</h2>
        <p>
          This website is intended for a general audience and is
          not specifically designed to collect personal information
          from children.
        </p>

        <h2>9. Policy changes</h2>
        <p>
          We may update this policy when the website or its
          services change. The revised policy will be published
          on this page with an updated revision date.
        </p>

        <h2>10. Contact</h2>
        <p>
          For privacy questions, contact{" "}
          <a href="mailto:kutabshaiawan786@gmail.com">
            kutabshaiawan786@gmail.com
          </a>.
        </p>

        <div className="notice-panel">
          <strong>Important:</strong> Before publishing, verify this policy
          against the actual cookies, analytics, advertising, contact forms
          and third-party services used by your website. This template is not
          a legal review.
        </div>
      </div>
    </PageLayout>
  );
}

// =====================================================
// TERMS & CONDITIONS
// =====================================================

function TermsPage() {
  return (
    <PageLayout
      path="/terms"
      title="Terms & Conditions | Bismillah Technology"
      description="Read the terms for using the Bismillah Technology website and its published informational content."
      eyebrow="LEGAL INFORMATION"
      heading="Terms & Conditions"
      intro="These terms describe the basic conditions for accessing and using this website."
    >
      <div className="prose">
        <p>
          <strong>Last updated: October 27, 2026</strong>
        </p>

        <h2>1. Website use</h2>
        <p>
          You may use this website to learn about our services,
          explore linked products and read informational material.
          You agree not to misuse the website or interfere with
          its security or operation.
        </p>

        <h2>2. Content and accuracy</h2>
        <p>
          Website content is provided for general informational
          purposes. Product availability, technical details and
          service scope may change. Confirm important requirements
          before relying on information for a business or technical
          decision.
        </p>

        <h2>3. Intellectual property</h2>
        <p>
          Unless otherwise stated, website text, branding and
          original materials belong to their respective owners.
          Third-party product names, logos and services remain
          the property of their owners.
        </p>

        <h2>4. Third-party links</h2>
        <p>
          We may link to external websites, including Google Play.
          We do not control third-party websites and their own
          terms and privacy policies apply to your use of those
          services.
        </p>

        <h2>5. Project inquiries</h2>
        <p>
          Sending an inquiry does not create a contract or guarantee
          that we will accept a project. Scope, pricing, deliverables
          and timelines must be agreed separately.
        </p>

        <h2>6. Availability</h2>
        <p>
          We aim to keep the website accessible but cannot guarantee
          uninterrupted availability or error-free operation.
        </p>

        <h2>7. Limitation</h2>
        <p>
          To the extent permitted by applicable law, the website
          and its informational content are provided without a
          guarantee of suitability for every purpose. Nothing in
          these terms removes rights that cannot lawfully be excluded.
        </p>

        <h2>8. Changes</h2>
        <p>
          These terms may be updated as the website or services
          evolve. Continued use after an update is subject to
          applicable law.
        </p>

        <h2>9. Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:kutabshaiawan786@gmail.com">
            kutabshaiawan786@gmail.com
          </a>.
        </p>
      </div>
    </PageLayout>
  );
}

// =====================================================
// CONTACT PAGE
// =====================================================

function ContactPage() {
  return (
    <PageLayout
      path="/contact"
      title="Contact Us | Bismillah Technology"
      description="Contact Bismillah Technology about software development, digital marketing, brand promotion and business growth solutions."
      eyebrow="CONTACT"
      heading="Tell us about your business or project."
      intro="Whether you need software development, a professional website, digital marketing or global brand promotion, share your goals and requirements with us."
    >
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Let's discuss your business goals.</h2>

          <p>
            Tell us about your business, products or services,
            target audience, required platform and the kind of
            digital solution you are looking for.
          </p>

          <div className="contact-detail">
            <span>Email</span>
            <a href="mailto:kutabshaiawan786@gmail.com">
              kutabshaiawan786@gmail.com
            </a>
          </div>

          <div className="contact-detail">
            <span>Website</span>
            <a href="https://www.bismillahtechnologies.com">
              bismillahtechnologies.com
            </a>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send us your inquiry</h2>

          <p>
            This form opens your email application with the details
            you enter. It does not send or store data on this website.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();

              const data = new FormData(event.currentTarget);

              const subject = encodeURIComponent(
                `Business Inquiry: ${data.get("name")}`
              );

              const body = encodeURIComponent(
                `Name: ${data.get("name")}
Email: ${data.get("email")}
Business / Project: ${data.get("project")}
Inquiry Type: ${data.get("inquiry")}

Business Goals & Requirements:
${data.get("message")}`
              );

              window.location.href =
                `mailto:kutabshaiawan786@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            <label>
              Your name
              <input
                name="name"
                required
                maxLength="100"
                placeholder="Enter your name"
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                maxLength="200"
                placeholder="you@example.com"
              />
            </label>

            <label>
              What do you need?
              <select name="inquiry" defaultValue="Digital Marketing">
                <option>Digital Marketing</option>
                <option>Global Brand Promotion</option>
                <option>SEO & Google Visibility</option>
                <option>Social Media Marketing</option>
                <option>Android Development</option>
                <option>Flutter Development</option>
                <option>Web Development</option>
                <option>Backend / API Integration</option>
                <option>Other Inquiry</option>
                <option>Lawyer & Law Firm Marketing</option>
<option>Handmade Decor & Crafts Marketing</option>
<option>Sports Products & Equipment</option>
<option>Sports Manufacturing & Export</option>
<option>Sports Brand Promotion</option>
<option>Cars, Motorcycles & Vehicle Rental</option>
<option>Vehicle Buying & Selling</option>
<option>Property & Real Estate</option>
<option>Property Buying, Selling & Renting</option>
<option>Visa & Immigration Consultancy</option>
<option>UAE / Dubai Visa Guidance</option>
<option>Worldwide Visa Services</option>
              </select>
            </label>

            <label>
              Business or project name
              <input
                name="project"
                maxLength="150"
                placeholder="Your business or project name"
              />
            </label>

            <label>
              Business details
              <textarea
                name="message"
                required
                minLength="20"
                maxLength="5000"
                rows="5"
                placeholder="Tell us about your business, target audience and requirements..."
              />
            </label>

            <button className="button" type="submit">
              Prepare Email ↗
            </button>
          </form>
        </div>
      </div>
    </PageLayout>
  );
}

// =====================================================
// 404 PAGE
// =====================================================

function NotFound() {
  return (
    <PageLayout
      path="/404"
      title="Page Not Found | Bismillah Technology"
      description="The requested page could not be found."
      eyebrow="404"
      heading="This page could not be found."
      intro="The link may be outdated or the page may have moved."
    >
      <Link to="/" className="button">
        Return to homepage
      </Link>
    </PageLayout>
  );
}

// =====================================================
// SCROLL TO TOP
// =====================================================

function ScrollToTop() {
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  return null;
}

// =====================================================
// MAIN APP & ALL ROUTES
// =====================================================

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />

        <Shell>
          <Routes>
            {/* MAIN WEBSITE ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/apps" element={<AppsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<ArticlePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* OLD URLS - PRESERVED FOR EXISTING LINKS */}
            <Route
              path="/game-box-privacy-policy"
              element={<GameBoxPrivacyPolicy />}
            />

            <Route
              path="/speed-browser-privacy-policy"
              element={<SpeedBrowserPrivacyPolicy />}
            />

            <Route
              path="/smart-manager-privacy-policy"
              element={<SmartManagerPrivacyPolicy />}
            />

            <Route
              path="/flutter-app-bundle-guide"
              element={<FlutterAppBundleGuide />}
            />

            <Route
              path="/lottie-flutter-blog"
              element={<LottieFlutterBlog />}
            />

            <Route
              path="/a1"
              element={<BismillahTechnologyWebsite />}
            />

            <Route
              path="/ai-beauty-terms-and-conditions"
              element={<AiBeautyCameraTerms />}
            />

            {/* HANDMADE DECOR BUSINESS PAGE */}
            <Route
              path="/home-made-handicraftiong-and-decorations-items"
              element={<HandmadeDecor />}
            />

            {/* LAWYERS & LAW FIRMS MARKETING PAGE */}
            <Route
              path="/legal-services"
              element={<LegalServicesMarketing />}
            />

            <Route path="/sports-products" element={<SportsProducts />} />

             {/* Inside Routes */}
            <Route path="/app-locker-terms-and-conditions" element={<AppLockerTerms />} />

            <Route path="/cars" element={<Cars />} />

            <Route path="/visa-services" element={<VisaServices />} />

            <Route path="/property" element={<Property />} />

            <Route path="/privacy-policy-ai-camera" element={<PrivacyPolicyAICamera />} />

            {/* 404 - KEEP LAST */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Shell>
      </BrowserRouter>
    </HelmetProvider>
  );
}




// import React from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
// } from "react-router-dom";
// import { Helmet, HelmetProvider } from "react-helmet-async";
// import { motion } from "framer-motion";
// import "./App.css";

// // Pages
// import SpeedBrowserPrivacyPolicy from "./components/SpeedBrowserPrivacyPolicy";
// import FlutterAppBundleGuide from "./components/FlutterAppBundleGuide";
// import LottieFlutterBlog from "./components/blogs/LottieBlog";
// import SmartManagerPrivacyPolicy from "./components/SmartManagerPrivacyPolicy";
// import BismillahTechnologyWebsite from "./components/a_1_it_site";
// import GameBoxPrivacyPolicy from "./components/GameBoxPrivacyPolicy";
// import AiBeautyCameraTerms from "./components/AiBeautyCameraTerms";
// import HandmadeDecor from "./HandmadeDecor";
// import LegalServicesMarketing from "./LegalServicesMarketing";
// import SportsProducts from "./SportsProducts";
// import Cars from "./Cars";
// import Property from "./Property";
// import VisaServices from "./VisaServices";
// // =====================================================
// // APPLICATION PORTFOLIO
// // =====================================================

// const apps = [
//   {
//     name: "Python Network Traffic Monitor",
//     category: "Python, FastAPI & Networking",
//     description:
//       "A Python-based network traffic monitoring project that uses proxy configuration and certificate-based HTTPS inspection in authorized test environments to capture, log, store, and review request URLs.",
//     features: [
//       "Python and FastAPI backend",
//       "Proxy-based HTTP/HTTPS traffic inspection",
//       "Certificate configuration for authorized testing",
//       "URL logging and database storage",
//       "Saved request records for later review",
//     ],
//     playUrl: "",
//   },
//   {
//     name: "Call Blocker",
//     category: "Privacy & Productivity",
//     description:
//       "Manage unwanted calls with configurable blocking modes, trusted contacts, block lists, and call history.",
//     features: [
//       "Configurable call blocking modes",
//       "Trusted contacts and block lists",
//       "Call history and number management",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.callblocker",
//   },
//   {
//     name: "Anti-Theft: GPS Phone Tracker",
//     category: "Security & Utilities",
//     description:
//       "A phone security utility designed to support anti-theft and lost-device tracking features.",
//     features: [
//       "Anti-theft utility",
//       "Phone security features",
//       "Device protection workflow",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.bismillahtechnolohy.donttouchmyphone",
//   },
//   {
//     name: "Resume Builder CV Maker PDF",
//     category: "Career & Productivity",
//     description:
//       "A CV and resume utility to help users prepare professional career documents.",
//     features: [
//       "Resume creation workflow",
//       "CV formatting",
//       "Career document preparation",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.cv.resume.maker.writer.editor.reader.pdf.doc",
//   },
//   {
//     name: "Baby Browser Safe Family Child",
//     category: "Family & Safety",
//     description:
//       "A family-oriented browsing utility designed around a safer browsing experience for children.",
//     features: [
//       "Family-focused browsing",
//       "Child-friendly experience",
//       "Simple browsing workflow",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.findlostphone",
//   },
//   {
//     name: "Theft Tracker: Find Lost Phone",
//     category: "Security & Utilities",
//     description:
//       "A phone utility focused on helping users access lost-phone and theft-related tracking features.",
//     features: [
//       "Lost-phone utility",
//       "Theft-related tools",
//       "Device security workflow",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.TheftTracker",
//   },
//   {
//     name: "QR Barcode Scanner & Generator",
//     category: "Tools & Utilities",
//     description:
//       "A utility for scanning and generating QR codes and barcodes.",
//     features: [
//       "QR code scanning",
//       "Barcode scanning",
//       "QR code generation",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.qr.barcode.scanner.reader.free",
//   },
//   {
//     name: "Track Phone: All Call Tracker",
//     category: "Phone & Utilities",
//     description:
//       "A phone utility listed in the Bismillah Technology developer portfolio.",
//     features: [
//       "Phone utility tools",
//       "Call-related features",
//       "Convenient mobile workflow",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.shaketoflashlight",
//   },
//   {
//     name: "Filter Selfi Camera & Recorder",
//     category: "Camera & Photography",
//     description:
//       "A camera utility focused on selfie filters and recording features.",
//     features: [
//       "Selfie camera tools",
//       "Filter-focused experience",
//       "Recording features",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.emergencycamera",
//   },
//   {
//     name: "App Locker",
//     category: "Privacy & Security",
//     description:
//       "An app-locking project focused on protecting access to supported apps through a clear setup and permission flow.",
//     features: [
//       "App-lock setup experience",
//       "Permission explanations",
//       "Privacy-focused interface",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
//   },
//   {
//     name: "All-in-One Translator",
//     category: "Language & Utilities",
//     description:
//       "A translation project focused on multilingual communication and on-device translation where supported.",
//     features: [
//       "Language translation workflow",
//       "Offline-first design goals",
//       "Simple language selection",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
//   },
// ];

// // =====================================================
// // SOFTWARE DEVELOPMENT SERVICES
// // =====================================================

// const services = [
//   {
//     number: "01",
//     title: "Android App Development",
//     description:
//       "Native Android applications built with Kotlin, Java, Jetpack Compose and AndroidX. Work includes application architecture, API integration, local storage and production preparation.",
//     technologies: "Kotlin · Java · Compose · MVVM",
//   },
//   {
//     number: "02",
//     title: "Flutter Development",
//     description:
//       "Cross-platform application development with reusable interfaces, API integration, structured state management and maintainable project organization.",
//     technologies: "Flutter · Dart · REST APIs",
//   },
//   {
//     number: "03",
//     title: "Web Development",
//     description:
//       "Responsive business websites, product portfolios and web interfaces designed around clear navigation, accessibility, performance and search discoverability.",
//     technologies: "React · JavaScript · CSS",
//   },
//   {
//     number: "04",
//     title: "Backend & API Integration",
//     description:
//       "Application backends and integrations using PHP, MySQL and REST APIs, with attention to data validation and reliable communication between systems.",
//     technologies: "PHP · MySQL · REST APIs",
//   },
// ];

// // =====================================================
// // DIGITAL MARKETING SERVICES
// // =====================================================

// const marketingServices = [
//   {
//     number: "01",
//     icon: "🌍",
//     title: "Global Brand Marketing",
//     description:
//       "Build your brand presence online and promote your products or services to relevant audiences across international markets.",
//     link: "/contact",
//     linkText: "Promote your brand",
//   },
//   {
//     number: "02",
//     icon: "🔎",
//     title: "SEO & Google Visibility",
//     description:
//       "Improve your website's search visibility through relevant keywords, technical SEO, content optimization and local search strategies.",
//     link: "/contact",
//     linkText: "Grow on Google",
//   },
//   {
//     number: "03",
//     icon: "📱",
//     title: "Social Media Marketing",
//     description:
//       "Promote your business through professional social media content, branded graphics, campaigns and audience engagement.",
//     link: "/contact",
//     linkText: "Market on social media",
//   },
//   {
//     number: "04",
//     icon: "🌐",
//     title: "Business Website & Branding",
//     description:
//       "Create a professional online identity with a business website, brand presentation and customer inquiry options.",
//     link: "/contact",
//     linkText: "Build your online presence",
//   },
//   {
//     number: "05",
//     icon: "⚖️",
//     title: "Marketing for Lawyers",
//     description:
//       "Digital marketing solutions for advocates, independent lawyers and law firms looking to present and promote their legal practices online.",
//     link: "/legal-services",
//     linkText: "Explore legal marketing",
//   },
//   {
//     number: "06",
//     icon: "🏡",
//     title: "Products & Handmade Businesses",
//     description:
//       "Help handmade crafts, home decor brands and product-based businesses showcase their work and receive online customer inquiries.",
//     link: "/home-made-handicraftiong-and-decorations-items",
//     linkText: "Explore handmade decor",
//   },
//   {
//     number: "07",
//     icon: "🏏",
//     title: "Sports Products & Equipment",
//     description:
//       "Promote sports manufacturers, suppliers and exporters. Showcase cricket, football, hockey, polo, fitness, beach sports and other sporting goods to international buyers.",
//     link: "/sports-products",
//     linkText: "Explore sports products",
//   },
// ];

// // =====================================================
// // BLOG ARTICLES
// // =====================================================

// const articles = [
//   {
//     slug: "android-app-architecture",
//     title: "Choosing an Architecture for an Android Application",
//     category: "Android Development",
//     description:
//       "Learn how presentation, business logic and data responsibilities can be separated to make an Android project easier to maintain and test.",
//     body: [
//       {
//         heading: "Separate responsibilities",
//         text:
//           "A maintainable Android project gives each layer a clear responsibility. The UI displays state and forwards user actions, the domain layer holds reusable business rules when needed, and the data layer manages repositories, network requests and local persistence.",
//       },
//       {
//         heading: "Choose an architecture that fits",
//         text:
//           "MVVM is a practical starting point for many applications. A ViewModel exposes screen state, while repositories coordinate data sources. Smaller applications may not need a separate domain layer for every feature. Architecture should reduce complexity rather than create unnecessary abstractions.",
//       },
//       {
//         heading: "Handle asynchronous work",
//         text:
//           "Kotlin coroutines and Flow can help represent asynchronous operations and observable state. UI code should collect state in a lifecycle-aware way, while network failures, loading states and empty results should be handled explicitly.",
//       },
//       {
//         heading: "Test important behavior",
//         text:
//           "Prioritize tests for business rules, repository behavior and important UI states. Clear interfaces and predictable state transitions make failures easier to reproduce and fix.",
//       },
//     ],
//   },
//   {
//     slug: "responsive-react-websites",
//     title: "Building Responsive React Websites",
//     category: "Web Development",
//     description:
//       "A practical overview of responsive layouts, reusable components, navigation and production build checks for React websites.",
//     body: [
//       {
//         heading: "Start with the content",
//         text:
//           "Identify the information visitors need before choosing animations or decorative effects. A company website should clearly explain its services, products, work and contact options.",
//       },
//       {
//         heading: "Use reusable components",
//         text:
//           "Shared navigation, footers, buttons and content cards make a React site more consistent. Keep components focused and store repeated content in data structures where appropriate.",
//       },
//       {
//         heading: "Design for different screens",
//         text:
//           "Use flexible widths, responsive grids and readable typography. Test menus, buttons, forms and long text on both small and large screens rather than relying on a desktop preview alone.",
//       },
//       {
//         heading: "Check production output",
//         text:
//           "Run the production build before publishing. Verify internal links, browser console errors, page titles, image loading and direct access to important routes.",
//       },
//     ],
//   },
//   {
//     slug: "app-store-release-checklist",
//     title: "An Android App Release Checklist",
//     category: "App Publishing",
//     description:
//       "Review application quality, store listing accuracy, permissions, privacy disclosures and release testing before publishing an update.",
//     body: [
//       {
//         heading: "Test the release build",
//         text:
//           "Install a release-signed build and test core user journeys. Check startup, navigation, permission denial, offline behavior and supported Android versions. Review crash and ANR reports when available.",
//       },
//       {
//         heading: "Review permissions and data",
//         text:
//           "Each permission should support a legitimate, clearly explained feature. Make sure the privacy policy accurately describes actual data collection, sharing, retention and deletion practices.",
//       },
//       {
//         heading: "Prepare the store listing",
//         text:
//           "Screenshots, descriptions and feature claims should accurately represent the released application. Do not advertise capabilities that are not implemented or available to users.",
//       },
//       {
//         heading: "Roll out carefully",
//         text:
//           "Review Play Console warnings and policy notices before rollout. Use staged rollout where appropriate and monitor stability after release.",
//       },
//     ],
//   },
// ];

// // =====================================================
// // SHARED SEO COMPONENT
// // =====================================================

// function PageMeta({ title, description, path = "" }) {
//   const canonical = `https://www.bismillahtechnologies.com${path}`;

//   return (
//     <Helmet>
//       <title>{title}</title>
//       <meta name="description" content={description} />
//       <link rel="canonical" href={canonical} />
//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:url" content={canonical} />
//       <meta property="og:type" content="website" />
//     </Helmet>
//   );
// }

// // =====================================================
// // HEADER
// // =====================================================

// function Header() {
//   const location = useLocation();

//   const links = [
//     ["/", "Home"],
//     ["/apps", "Our Apps"],
//     ["/services", "Services"],
//     ["/blog", "Insights"],
//     ["/about", "About"],
//   ];

//   return (
//     <header className="site-header">
//       <div className="container nav-inner">
//         <Link to="/" className="brand">
//           <span className="brand-mark">B</span>
//           <span>
//             <strong>Bismillah Technology</strong>
//             <small>SOFTWARE & DIGITAL SOLUTIONS</small>
//           </span>
//         </Link>

//         <nav className="main-nav" aria-label="Main navigation">
//           {links.map(([url, label]) => (
//             <Link
//               key={url}
//               to={url}
//               className={
//                 location.pathname === url
//                   ? "nav-link active"
//                   : "nav-link"
//               }
//             >
//               {label}
//             </Link>
//           ))}

//           <Link to="/contact" className="button button-small">
//             Let's Talk <span aria-hidden="true">↗</span>
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// }

// // =====================================================
// // FOOTER
// // =====================================================

// function Footer() {
//   return (
//     <footer className="site-footer">
//       <div className="container footer-grid">
//         <div>
//           <Link to="/" className="brand footer-brand">
//             <span className="brand-mark">B</span>
//             <span>
//               <strong>Bismillah Technology</strong>
//               <small>SOFTWARE & DIGITAL SOLUTIONS</small>
//             </span>
//           </Link>

//           <p className="muted footer-copy">
//             Software development and digital marketing solutions
//             helping businesses build their brands, reach customers
//             and grow their presence in global markets.
//           </p>
//         </div>

//         <div>
//           <h3>Explore</h3>
//           <Link to="/apps">Our Apps</Link>
//           <Link to="/services">Software Services</Link>
//           <Link to="/legal-services">Lawyer Marketing</Link>
//           <Link to="/home-made-handicraftiong-and-decorations-items">
//             Handmade Decor
//           </Link>
//           <Link to="/sports-products">Sports Products & Equipment</Link>
//           <Link to="/blog">Technical Articles</Link>
        
//           <Link to="/contact">Contact Us</Link>
//         </div>

//         <div>
//           <h3>Information</h3>
//           <Link to="/about">About Us</Link>
//           <Link to="/privacy-policy">Privacy Policy</Link>
//           <Link to="/terms">Terms & Conditions</Link>
//         </div>
//       </div>

//       <div className="container footer-bottom">
//         <span>
//           © {new Date().getFullYear()} Bismillah Technology.
//         </span>
//         <span>
//           Software · Marketing · Global Business Growth
//         </span>
//       </div>
//     </footer>
//   );
// }

// // =====================================================
// // WEBSITE SHELL
// // =====================================================

// function Shell({ children }) {
//   return (
//     <>
//       <Header />
//       <main>{children}</main>
//       <Footer />
//     </>
//   );
// }

// // =====================================================
// // SECTION HEADING
// // =====================================================

// function SectionHeading({ eyebrow, title, description }) {
//   return (
//     <div className="section-heading">
//       <span className="eyebrow">{eyebrow}</span>
//       <h2>{title}</h2>
//       {description && <p>{description}</p>}
//     </div>
//   );
// }

// // =====================================================
// // HOMEPAGE
// // =====================================================

// function Home() {
//   return (
//     <>
//       <PageMeta
//         title="Bismillah Technology | Software Development & Global Digital Marketing"
//         description="Bismillah Technology provides software development and digital marketing solutions, helping businesses build brands, promote products and services, reach international customers and grow online."
//       />

//       {/* MAIN HERO */}
//       <section className="hero">
//         <div className="hero-glow hero-glow-one" />
//         <div className="hero-glow hero-glow-two" />

//         <div className="container hero-grid">
//           <motion.div
//             className="hero-copy"
//             initial={{ opacity: 0, y: 22 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <div className="availability">
//               <span className="status-dot" />
//               SOFTWARE DEVELOPMENT & GLOBAL DIGITAL MARKETING
//             </div>

//             <h1>
//               Build your brand.
//               <br />
//               <span className="gradient-text">
//                 Grow your business worldwide.
//               </span>
//             </h1>

//             <p className="hero-description">
//               Bismillah Technology is a software development and
//               digital marketing company helping individuals,
//               entrepreneurs and businesses build their digital
//               presence, promote their brands and reach customers
//               across the world.

//               From custom mobile applications and business websites
//               to SEO, social media marketing and online brand
//               promotion, we help turn business ideas into digital
//               opportunities.
//             </p>

//             <div className="hero-actions">
//               <Link className="button" to="/services">
//                 Explore Our Solutions <span aria-hidden="true">↗</span>
//               </Link>

//               <Link className="button button-ghost" to="/contact">
//                 Grow Your Business
//               </Link>
//             </div>

//             <div className="hero-proof">
//               <span>
//                 <strong>Software</strong>
//                 Mobile & Web Applications
//               </span>

//               <span>
//                 <strong>Marketing</strong>
//                 Digital Brand Promotion
//               </span>

//               <span>
//                 <strong>Worldwide</strong>
//                 Global Online Reach
//               </span>
//             </div>
//           </motion.div>

//           <motion.div
//             className="hero-visual"
//             initial={{ opacity: 0, scale: 0.94 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.7, delay: 0.15 }}
//           >
//             <div className="visual-orbit orbit-one" />
//             <div className="visual-orbit orbit-two" />

//             <div className="visual-center">
//               <span className="visual-symbol">B.</span>
//               <span>BUILD · PROMOTE · GROW</span>
//             </div>

//             <div className="floating-card floating-card-top">
//               <span className="mini-icon">{"</>"}</span>
//               <span>
//                 <strong>Software Solutions</strong>
//                 <small>Apps, websites & technology</small>
//               </span>
//             </div>

//             <div className="floating-card floating-card-bottom">
//               <span className="mini-icon">🌍</span>
//               <span>
//                 <strong>Global Marketing</strong>
//                 <small>Reach customers worldwide</small>
//               </span>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* TRUST STRIP */}
//       <section className="trust-strip">
//         <div className="container trust-inner">
//           <span>WHAT WE BRING TO YOUR BUSINESS</span>
//           <div>SOFTWARE</div>
//           <div>WEBSITES</div>
//           <div>SEO</div>
//           <div>SOCIAL MEDIA</div>
//           <div>BRAND GROWTH</div>
//         </div>
//       </section>

//       {/* INTRODUCTION */}
//       <section className="section container">
//         <SectionHeading
//           eyebrow="WHO WE ARE"
//           title="One technology partner. Multiple ways to grow."
//           description="We combine software engineering with digital marketing to help businesses establish their online presence, connect with customers and expand beyond geographical boundaries."
//         />

//         <div className="service-grid">
//           <motion.article
//             className="service-card"
//             initial={{ opacity: 0, y: 18 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.35 }}
//           >
//             <span className="card-number">01</span>
//             <h3>Software Development</h3>
//             <p>
//               We develop Android applications, Flutter apps,
//               business websites, web platforms and backend
//               integrations to support modern business needs.
//             </p>
//             <Link to="/services" className="text-link">
//               Explore software services ↗
//             </Link>
//           </motion.article>

//           <motion.article
//             className="service-card"
//             initial={{ opacity: 0, y: 18 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.4, delay: 0.08 }}
//           >
//             <span className="card-number">02</span>
//             <h3>Digital Marketing</h3>
//             <p>
//               We help businesses promote their brands through
//               search engine optimization, social media, online
//               content and digital marketing strategies.
//             </p>
//             <Link to="/contact" className="text-link">
//               Discuss marketing ↗
//             </Link>
//           </motion.article>

//           <motion.article
//             className="service-card"
//             initial={{ opacity: 0, y: 18 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45, delay: 0.16 }}
//           >
//             <span className="card-number">03</span>
//             <h3>Global Business Growth</h3>
//             <p>
//               Whether you are a lawyer, a handmade crafts seller
//               or another business owner, we help you build an
//               online presence and reach relevant audiences.
//             </p>
//             <Link to="/contact" className="text-link">
//               Grow your business ↗
//             </Link>
//           </motion.article>
//         </div>
//       </section>

//       {/* SOFTWARE SERVICES */}
//       <section className="section section-soft">
//         <div className="container">
//           <SectionHeading
//             eyebrow="SOFTWARE DEVELOPMENT"
//             title="Technology built around your business goals."
//             description="From mobile applications to business websites and backend integrations, we create digital products designed around practical requirements."
//           />

//           <div className="service-grid">
//             {services.map((service, index) => (
//               <motion.article
//                 className="service-card"
//                 key={service.number}
//                 initial={{ opacity: 0, y: 18 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{
//                   duration: 0.35,
//                   delay: index * 0.06,
//                 }}
//               >
//                 <span className="card-number">{service.number}</span>
//                 <h3>{service.title}</h3>
//                 <p>{service.description}</p>
//                 <span className="technology-label">
//                   {service.technologies}
//                 </span>
//               </motion.article>
//             ))}
//           </div>

//           <div className="section-cta">
//             <Link to="/services" className="text-link">
//               Explore software services ↗
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* DIGITAL MARKETING */}
//       <section className="section container">
//         <SectionHeading
//           eyebrow="DIGITAL MARKETING & BRAND PROMOTION"
//           title="Take your business beyond local boundaries."
//           description="Your business deserves to be discovered. We help brands establish an online presence, promote their products and services, and connect with potential customers in relevant markets around the world."
//         />

//         <div className="service-grid">
//           {marketingServices.map((service, index) => (
//             <motion.article
//               className="service-card"
//               key={service.number}
//               initial={{ opacity: 0, y: 18 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.15 }}
//               transition={{
//                 duration: 0.35,
//                 delay: index * 0.05,
//               }}
//             >
//               <span className="service-icon">{service.icon}</span>
//               <span className="card-number">{service.number}</span>
//               <h3>{service.title}</h3>
//               <p>{service.description}</p>

//               <Link className="text-link" to={service.link}>
//                 {service.linkText} ↗
//               </Link>
//             </motion.article>
//           ))}
//         </div>

//         <div className="section-cta">
//           <Link to="/contact" className="button">
//             Discuss Your Marketing Project ↗
//           </Link>
//         </div>
//       </section>

//       {/* BUSINESS EXAMPLES */}
// {/* BUSINESS EXAMPLES */}
// <section className="section section-soft">
//   <div className="container">
//     <SectionHeading
//       eyebrow="BUSINESSES WE CAN HELP"
//       title="Different businesses. One digital growth partner."
//       description="Every business has a different audience and different goals. We create digital solutions around the type of business, its services and its target market."
//     />

//     <div className="service-grid">
//       <article className="service-card">
//         <span className="service-icon">⚖️</span>
//         <span className="eyebrow">PROFESSIONAL SERVICES</span>
//         <h3>Lawyers & Law Firms</h3>
//         <p>
//           Help advocates and law firms present their legal
//           practice through professional websites, Google
//           visibility, social media content and online
//           inquiry solutions.
//         </p>
//         <Link to="/legal-services" className="text-link">
//           Explore lawyer marketing ↗
//         </Link>
//       </article>

//       <article className="service-card">
//         <span className="service-icon">🏡</span>
//         <span className="eyebrow">PRODUCT & HANDMADE BRANDS</span>
//         <h3>Handmade Decor & Crafts</h3>
//         <p>
//           Help handmade product sellers showcase their
//           creations, build a recognizable brand and receive
//           online inquiries from interested customers.
//         </p>
//         <Link
//           to="/home-made-handicraftiong-and-decorations-items"
//           className="text-link"
//         >
//           Explore handmade decor ↗
//         </Link>
//       </article>

//       <article className="service-card">
//         <span className="service-icon">🏏</span>
//         <span className="eyebrow">SPORTS INDUSTRY</span>
//         <h3>Sports Products & Equipment</h3>
//         <p>
//           Promote sports manufacturers, suppliers and exporters,
//           especially from Sialkot. Showcase cricket bats, balls,
//           footballs, gloves, pads, hockey sticks, polo equipment,
//           fitness products and beach sports accessories to
//           international buyers.
//         </p>
//         <Link to="/sports-products" className="text-link">
//           Explore sports products ↗
//         </Link>
//       </article>

//       <article className="service-card">
//         <span className="service-icon">🌍</span>
//         <span className="eyebrow">MORE INDUSTRIES</span>
//         <h3>Businesses Around the World</h3>
//         <p>
//           We also welcome entrepreneurs, consultants,
//           product brands, service providers and businesses
//           looking to establish or improve their digital
//           presence.
//         </p>
//         <Link to="/contact" className="text-link">
//           Tell us about your business ↗
//         </Link>
//       </article>
//     </div>
//   </div>
// </section>

//       {/* OUR APPLICATIONS */}
//       <section className="section container">
//         <SectionHeading
//           eyebrow="OUR PRODUCTS"
//           title="Applications made for everyday needs."
//           description="Explore our software projects and visit the official store listing when an application is publicly available."
//         />

//         <AppGrid limit={3} />

//         <div className="section-cta">
//           <Link to="/apps" className="button button-ghost">
//             Explore all applications ↗
//           </Link>
//         </div>
//       </section>

//       {/* ARTICLES */}
//       <section className="section section-soft">
//         <div className="container">
//           <SectionHeading
//             eyebrow="ENGINEERING NOTES"
//             title="Knowledge worth sharing."
//             description="Practical guides covering application architecture, web development and app publishing."
//           />

//           <ArticleGrid limit={3} />

//           <div className="section-cta">
//             <Link to="/blog" className="text-link">
//               Read all articles ↗
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="container">
//         <div className="contact-banner">
//           <span className="eyebrow">
//             LET'S GROW YOUR BUSINESS
//           </span>

//           <h2>
//             Have a business idea or want to grow your brand online?
//           </h2>

//           <p>
//             Whether you need a mobile application, a professional
//             website, digital marketing or global brand promotion,
//             tell us about your goals. Let's discuss the right
//             digital solution for your business.
//           </p>

//           <Link to="/contact" className="button">
//             Start a Conversation ↗
//           </Link>
//         </div>
//       </section>
//     </>
//   );
// }

// // =====================================================
// // APPLICATION GRID
// // =====================================================

// function AppGrid({ limit }) {
//   const list =
//     typeof limit === "number" ? apps.slice(0, limit) : apps;

//   return (
//     <div className="app-grid">
//       {list.map((app, index) => (
//         <motion.article
//           className="app-card"
//           key={app.name}
//           initial={{ opacity: 0, y: 14 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{
//             duration: 0.3,
//             delay: index * 0.05,
//           }}
//         >
//           <div className="app-art">
//             <span>
//               {app.name
//                 .split(" ")
//                 .map((word) => word[0])
//                 .join("")
//                 .slice(0, 2)}
//             </span>
//             <div className="app-art-orbit" />
//           </div>

//           <span className="eyebrow">{app.category}</span>
//           <h3>{app.name}</h3>
//           <p>{app.description}</p>

//           <ul className="feature-list">
//             {app.features.map((feature) => (
//               <li key={feature}>{feature}</li>
//             ))}
//           </ul>

//           {app.playUrl ? (
//             <a
//               className="text-link"
//               href={app.playUrl}
//               target="_blank"
//               rel="noreferrer"
//             >
//               View Google Play listing ↗
//             </a>
//           ) : (
//             <span className="coming-note">
//               Project information · Listing link to be added
//             </span>
//           )}
//         </motion.article>
//       ))}
//     </div>
//   );
// }

// // =====================================================
// // APPS PAGE
// // =====================================================

// function AppsPage() {
//   return (
//     <PageLayout
//       path="/apps"
//       title="Our Apps | Bismillah Technology"
//       description="Explore mobile application projects from Bismillah Technology, including features, product details and official Google Play links where available."
//       eyebrow="OUR PRODUCTS"
//       heading="Software designed for real-world needs."
//       intro="Our product portfolio includes mobile utilities and application concepts. Product descriptions below explain the intended purpose and features; public availability is identified separately."
//     >
//       <AppGrid />

//       <div className="notice-panel">
//         <h2>Product availability</h2>
//         <p>
//           Only the official store listings linked above should be treated as
//           confirmed download destinations. Other projects may be under
//           development or awaiting publication.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // SERVICES PAGE
// // =====================================================

// function ServicesPage() {
//   return (
//     <PageLayout
//       path="/services"
//       title="Software & Digital Marketing Services | Bismillah Technology"
//       description="Explore software development, Android, Flutter, web development, SEO and digital marketing solutions from Bismillah Technology."
//       eyebrow="OUR SERVICES"
//       heading="Technology and marketing for business growth."
//       intro="We combine software development and digital marketing to help businesses create useful digital products, build their online presence and reach customers."
//     >
//       <h2>Software Development</h2>

//       <div className="service-grid service-grid-page">
//         {services.map((service) => (
//           <article className="service-card" key={service.number}>
//             <span className="card-number">{service.number}</span>
//             <h2>{service.title}</h2>
//             <p>{service.description}</p>
//             <span className="technology-label">
//               {service.technologies}
//             </span>
//             <Link className="text-link" to="/contact">
//               Discuss your requirements ↗
//             </Link>
//           </article>
//         ))}
//       </div>

//       <div className="section">
//         <SectionHeading
//           eyebrow="DIGITAL MARKETING"
//           title="Help your business get discovered online."
//           description="We support businesses with digital marketing services designed to strengthen their online presence and connect with relevant audiences."
//         />

//         <div className="service-grid service-grid-page">
//           {marketingServices.map((service) => (
//             <article className="service-card" key={service.number}>
//               <span className="service-icon">{service.icon}</span>
//               <h2>{service.title}</h2>
//               <p>{service.description}</p>
//               <Link className="text-link" to={service.link}>
//                 {service.linkText} ↗
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>

//       <div className="notice-panel">
//         <h2>How a project starts</h2>
//         <p>
//           We first clarify the problem, required platforms, target
//           audience, expected features, available assets and delivery
//           constraints. Scope, timeline and pricing are agreed on
//           before implementation or marketing work begins.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // ARTICLE GRID
// // =====================================================

// function ArticleGrid({ limit }) {
//   const list =
//     typeof limit === "number" ? articles.slice(0, limit) : articles;

//   return (
//     <div className="article-grid">
//       {list.map((article, index) => (
//         <motion.article
//           className="article-card"
//           key={article.slug}
//           initial={{ opacity: 0, y: 12 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{
//             duration: 0.3,
//             delay: index * 0.05,
//           }}
//         >
//           <span className="eyebrow">{article.category}</span>

//           <h3>
//             <Link to={`/blog/${article.slug}`}>
//               {article.title}
//             </Link>
//           </h3>

//           <p>{article.description}</p>

//           <Link
//             className="text-link"
//             to={`/blog/${article.slug}`}
//           >
//             Read article ↗
//           </Link>
//         </motion.article>
//       ))}
//     </div>
//   );
// }

// // =====================================================
// // BLOG PAGE
// // =====================================================

// function BlogPage() {
//   return (
//     <PageLayout
//       path="/blog"
//       title="Technical Articles | Bismillah Technology"
//       description="Read practical articles about Android architecture, responsive React websites and responsible Android app publishing."
//       eyebrow="KNOWLEDGE & INSIGHTS"
//       heading="Practical notes from software development."
//       intro="Explore introductory guides written to explain software engineering decisions, implementation practices and release preparation."
//     >
//       <ArticleGrid />

//       <p className="muted editorial-note">
//         Articles are educational starting points. Always verify current
//         platform documentation and requirements before making production changes.
//       </p>
//     </PageLayout>
//   );
// }

// // =====================================================
// // SINGLE ARTICLE PAGE
// // =====================================================

// function ArticlePage() {
//   const location = useLocation();
//   const slug = location.pathname.split("/").filter(Boolean).pop();

//   const article = articles.find((item) => item.slug === slug);

//   if (!article) return <NotFound />;

//   return (
//     <PageLayout
//       path={`/blog/${article.slug}`}
//       title={`${article.title} | Bismillah Technology`}
//       description={article.description}
//       eyebrow={article.category}
//       heading={article.title}
//       intro={article.description}
//     >
//       <article className="long-article">
//         <div className="article-meta">
//           Bismillah Technology · Technical guide
//         </div>

//         {article.body.map((section, index) => (
//           <section key={section.heading}>
//             <h2>
//               {index + 1}. {section.heading}
//             </h2>
//             <p>{section.text}</p>
//           </section>
//         ))}

//         <div className="notice-panel">
//           <h2>Need help with a software project?</h2>
//           <p>Share your requirements with our development team.</p>
//           <Link className="button" to="/contact">
//             Contact us ↗
//           </Link>
//         </div>
//       </article>
//     </PageLayout>
//   );
// }

// // =====================================================
// // REUSABLE PAGE LAYOUT
// // =====================================================

// function PageLayout({
//   path,
//   title,
//   description,
//   eyebrow,
//   heading,
//   intro,
//   children,
// }) {
//   return (
//     <>
//       <PageMeta
//         title={title}
//         description={description}
//         path={path}
//       />

//       <section className="page-hero">
//         <div className="container">
//           <span className="eyebrow">{eyebrow}</span>
//           <h1>{heading}</h1>
//           <p>{intro}</p>
//         </div>
//       </section>

//       <section className="section container">
//         {children}
//       </section>
//     </>
//   );
// }

// // =====================================================
// // ABOUT PAGE
// // =====================================================

// function AboutPage() {
//   return (
//     <PageLayout
//       path="/about"
//       title="About Us | Bismillah Technology"
//       description="Learn about Bismillah Technology, a software development and digital marketing company helping businesses grow online."
//       eyebrow="ABOUT US"
//       heading="Software, marketing and digital business solutions."
//       intro="Bismillah Technology helps individuals, entrepreneurs and businesses build digital products, establish their online presence and promote their brands to relevant audiences."
//     >
//       <div className="prose">
//         <h2>Who we are</h2>
//         <p>
//           Bismillah Technology is a software development and digital
//           solutions company. Our work combines mobile application
//           development, web development, backend integrations and
//           digital marketing services.
//         </p>

//         <h2>Software development</h2>
//         <p>
//           We work on native Android applications, cross-platform
//           mobile applications, responsive business websites and
//           backend/API integrations. Our goal is to build practical
//           software around real user and business requirements.
//         </p>

//         <h2>Digital marketing and brand promotion</h2>
//         <p>
//           A business needs more than a website to grow online.
//           It also needs visibility, clear communication and
//           meaningful ways to reach its intended audience.
//           Our digital marketing solutions help businesses
//           strengthen their online presence through website
//           development, SEO, social media marketing, content
//           and brand promotion.
//         </p>

// <h2>Working with different industries</h2>
// <p>
//   Our digital solutions can support a variety of businesses.
//   Lawyers and law firms can promote their professional
//   practices online, while handmade decor sellers can showcase
//   their products and receive customer inquiries.

//   We also support sports manufacturers, suppliers and exporters
//   by helping them showcase sports products and equipment to
//   potential international buyers. This includes cricket,
//   football, hockey, polo, fitness, beach sports and other
//   sporting goods.

//   We welcome businesses, service providers and entrepreneurs
//   looking to establish or expand their digital presence.
// </p>

//         <h2>Worldwide digital opportunities</h2>
//         <p>
//           Online platforms allow businesses to introduce their
//           products and services to audiences beyond their local
//           areas. We aim to help businesses establish a digital
//           presence that supports their goals and intended markets.
//         </p>

//         <h2>Honest and practical approach</h2>
//         <p>
//           We discuss project requirements, available resources,
//           expected deliverables and realistic goals before work
//           begins. Marketing results, customer numbers and search
//           rankings are not guaranteed.
//         </p>

//         <h2>Get in touch</h2>
//         <p>
//           For software development, marketing or business inquiries,
//           please visit our <Link to="/contact">contact page</Link>.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // PRIVACY POLICY
// // =====================================================

// function PrivacyPage() {
//   return (
//     <PageLayout
//       path="/privacy-policy"
//       title="Privacy Policy | Bismillah Technology"
//       description="Read the privacy information for visitors to the Bismillah Technology website."
//       eyebrow="LEGAL INFORMATION"
//       heading="Privacy Policy"
//       intro="This policy explains how website information may be handled when you visit our website or contact us."
//     >
//       <div className="prose">
//         <p>
//           <strong>Last updated: October 27, 2026</strong>
//         </p>

//         <h2>1. Scope of this policy</h2>
//         <p>
//           This policy applies to the Bismillah Technology website.
//           Individual mobile applications may have separate privacy
//           policies describing their own features, permissions and
//           data practices.
//         </p>

//         <h2>2. Information you provide</h2>
//         <p>
//           If you contact us by email, we may receive your email
//           address, message and any information you choose to include.
//           We use this information to respond to your inquiry and
//           communicate about your request.
//         </p>

//         <h2>3. Website logs and technical information</h2>
//         <p>
//           Our hosting provider and security services may process
//           technical information such as IP address, browser details,
//           request timestamps and error logs to deliver, secure and
//           troubleshoot the website. Confirm the exact logs and
//           retention periods with your hosting setup.
//         </p>

//         <h2>4. Cookies and advertising</h2>
//         <p>
//           This website may use essential technical storage and,
//           if enabled, analytics or advertising technologies.
//           Third-party advertising providers may use cookies or
//           similar technologies subject to their own policies and
//           applicable consent requirements. Update this section
//           to reflect the actual services enabled on this website.
//         </p>

//         <h2>5. How information is used</h2>
//         <p>
//           Information may be used to answer inquiries, maintain
//           website functionality, protect the service, investigate
//           technical issues and comply with legal obligations.
//           We do not promise that no data is processed by
//           third-party infrastructure providers.
//         </p>

//         <h2>6. Sharing and retention</h2>
//         <p>
//           Information may be processed by service providers needed
//           to operate the website or where disclosure is legally
//           required. Retention depends on the purpose, security
//           needs and applicable obligations.
//         </p>

//         <h2>7. Your choices</h2>
//         <p>
//           You may choose not to send personal information through
//           optional communications. Depending on applicable law,
//           you may have rights to request access, correction or
//           deletion of personal information.
//         </p>

//         <h2>8. Children</h2>
//         <p>
//           This website is intended for a general audience and is
//           not specifically designed to collect personal information
//           from children.
//         </p>

//         <h2>9. Policy changes</h2>
//         <p>
//           We may update this policy when the website or its
//           services change. The revised policy will be published
//           on this page with an updated revision date.
//         </p>

//         <h2>10. Contact</h2>
//         <p>
//           For privacy questions, contact{" "}
//           <a href="mailto:kutabshaiawan786@gmail.com">
//             kutabshaiawan786@gmail.com
//           </a>.
//         </p>

//         <div className="notice-panel">
//           <strong>Important:</strong> Before publishing, verify this policy
//           against the actual cookies, analytics, advertising, contact forms
//           and third-party services used by your website. This template is not
//           a legal review.
//         </div>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // TERMS & CONDITIONS
// // =====================================================

// function TermsPage() {
//   return (
//     <PageLayout
//       path="/terms"
//       title="Terms & Conditions | Bismillah Technology"
//       description="Read the terms for using the Bismillah Technology website and its published informational content."
//       eyebrow="LEGAL INFORMATION"
//       heading="Terms & Conditions"
//       intro="These terms describe the basic conditions for accessing and using this website."
//     >
//       <div className="prose">
//         <p>
//           <strong>Last updated: October 27, 2026</strong>
//         </p>

//         <h2>1. Website use</h2>
//         <p>
//           You may use this website to learn about our services,
//           explore linked products and read informational material.
//           You agree not to misuse the website or interfere with
//           its security or operation.
//         </p>

//         <h2>2. Content and accuracy</h2>
//         <p>
//           Website content is provided for general informational
//           purposes. Product availability, technical details and
//           service scope may change. Confirm important requirements
//           before relying on information for a business or technical
//           decision.
//         </p>

//         <h2>3. Intellectual property</h2>
//         <p>
//           Unless otherwise stated, website text, branding and
//           original materials belong to their respective owners.
//           Third-party product names, logos and services remain
//           the property of their owners.
//         </p>

//         <h2>4. Third-party links</h2>
//         <p>
//           We may link to external websites, including Google Play.
//           We do not control third-party websites and their own
//           terms and privacy policies apply to your use of those
//           services.
//         </p>

//         <h2>5. Project inquiries</h2>
//         <p>
//           Sending an inquiry does not create a contract or guarantee
//           that we will accept a project. Scope, pricing, deliverables
//           and timelines must be agreed separately.
//         </p>

//         <h2>6. Availability</h2>
//         <p>
//           We aim to keep the website accessible but cannot guarantee
//           uninterrupted availability or error-free operation.
//         </p>

//         <h2>7. Limitation</h2>
//         <p>
//           To the extent permitted by applicable law, the website
//           and its informational content are provided without a
//           guarantee of suitability for every purpose. Nothing in
//           these terms removes rights that cannot lawfully be excluded.
//         </p>

//         <h2>8. Changes</h2>
//         <p>
//           These terms may be updated as the website or services
//           evolve. Continued use after an update is subject to
//           applicable law.
//         </p>

//         <h2>9. Contact</h2>
//         <p>
//           Questions about these terms can be sent to{" "}
//           <a href="mailto:kutabshaiawan786@gmail.com">
//             kutabshaiawan786@gmail.com
//           </a>.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // CONTACT PAGE
// // =====================================================

// function ContactPage() {
//   return (
//     <PageLayout
//       path="/contact"
//       title="Contact Us | Bismillah Technology"
//       description="Contact Bismillah Technology about software development, digital marketing, brand promotion and business growth solutions."
//       eyebrow="CONTACT"
//       heading="Tell us about your business or project."
//       intro="Whether you need software development, a professional website, digital marketing or global brand promotion, share your goals and requirements with us."
//     >
//       <div className="contact-grid">
//         <div className="contact-info">
//           <h2>Let's discuss your business goals.</h2>

//           <p>
//             Tell us about your business, products or services,
//             target audience, required platform and the kind of
//             digital solution you are looking for.
//           </p>

//           <div className="contact-detail">
//             <span>Email</span>
//             <a href="mailto:kutabshaiawan786@gmail.com">
//               kutabshaiawan786@gmail.com
//             </a>
//           </div>

//           <div className="contact-detail">
//             <span>Website</span>
//             <a href="https://www.bismillahtechnologies.com">
//               bismillahtechnologies.com
//             </a>
//           </div>
//         </div>

//         <div className="contact-form-card">
//           <h2>Send us your inquiry</h2>

//           <p>
//             This form opens your email application with the details
//             you enter. It does not send or store data on this website.
//           </p>

//           <form
//             onSubmit={(event) => {
//               event.preventDefault();

//               const data = new FormData(event.currentTarget);

//               const subject = encodeURIComponent(
//                 `Business Inquiry: ${data.get("name")}`
//               );

//               const body = encodeURIComponent(
//                 `Name: ${data.get("name")}
// Email: ${data.get("email")}
// Business / Project: ${data.get("project")}
// Inquiry Type: ${data.get("inquiry")}

// Business Goals & Requirements:
// ${data.get("message")}`
//               );

//               window.location.href =
//                 `mailto:kutabshaiawan786@gmail.com?subject=${subject}&body=${body}`;
//             }}
//           >
//             <label>
//               Your name
//               <input
//                 name="name"
//                 required
//                 maxLength="100"
//                 placeholder="Enter your name"
//               />
//             </label>

//             <label>
//               Email address
//               <input
//                 name="email"
//                 type="email"
//                 required
//                 maxLength="200"
//                 placeholder="you@example.com"
//               />
//             </label>

//             <label>
//               What do you need?
//               <select name="inquiry" defaultValue="Digital Marketing">
//                 <option>Digital Marketing</option>
//                 <option>Global Brand Promotion</option>
//                 <option>SEO & Google Visibility</option>
//                 <option>Social Media Marketing</option>
//                 <option>Android Development</option>
//                 <option>Flutter Development</option>
//                 <option>Web Development</option>
//                 <option>Backend / API Integration</option>
//                 <option>Other Inquiry</option>
//                 <option>Lawyer & Law Firm Marketing</option>
// <option>Handmade Decor & Crafts Marketing</option>
// <option>Sports Products & Equipment</option>
// <option>Sports Manufacturing & Export</option>
// <option>Sports Brand Promotion</option>
//               </select>
//             </label>

//             <label>
//               Business or project name
//               <input
//                 name="project"
//                 maxLength="150"
//                 placeholder="Your business or project name"
//               />
//             </label>

//             <label>
//               Business details
//               <textarea
//                 name="message"
//                 required
//                 minLength="20"
//                 maxLength="5000"
//                 rows="5"
//                 placeholder="Tell us about your business, target audience and requirements..."
//               />
//             </label>

//             <button className="button" type="submit">
//               Prepare Email ↗
//             </button>
//           </form>
//         </div>
//       </div>
//     </PageLayout>
//   );
// }

// // =====================================================
// // 404 PAGE
// // =====================================================

// function NotFound() {
//   return (
//     <PageLayout
//       path="/404"
//       title="Page Not Found | Bismillah Technology"
//       description="The requested page could not be found."
//       eyebrow="404"
//       heading="This page could not be found."
//       intro="The link may be outdated or the page may have moved."
//     >
//       <Link to="/" className="button">
//         Return to homepage
//       </Link>
//     </PageLayout>
//   );
// }

// // =====================================================
// // SCROLL TO TOP
// // =====================================================

// function ScrollToTop() {
//   const location = useLocation();

//   React.useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: "auto",
//     });
//   }, [location.pathname]);

//   return null;
// }

// // =====================================================
// // MAIN APP & ALL ROUTES
// // =====================================================

// export default function App() {
//   return (
//     <HelmetProvider>
//       <BrowserRouter>
//         <ScrollToTop />

//         <Shell>
//           <Routes>
//             {/* MAIN WEBSITE ROUTES */}
//             <Route path="/" element={<Home />} />
//             <Route path="/apps" element={<AppsPage />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/blog" element={<BlogPage />} />
//             <Route path="/blog/:slug" element={<ArticlePage />} />
//             <Route path="/about" element={<AboutPage />} />
//             <Route path="/contact" element={<ContactPage />} />
//             <Route path="/privacy-policy" element={<PrivacyPage />} />
//             <Route path="/terms" element={<TermsPage />} />

//             {/* OLD URLS - PRESERVED FOR EXISTING LINKS */}
//             <Route
//               path="/game-box-privacy-policy"
//               element={<GameBoxPrivacyPolicy />}
//             />

//             <Route
//               path="/speed-browser-privacy-policy"
//               element={<SpeedBrowserPrivacyPolicy />}
//             />

//             <Route
//               path="/smart-manager-privacy-policy"
//               element={<SmartManagerPrivacyPolicy />}
//             />

//             <Route
//               path="/flutter-app-bundle-guide"
//               element={<FlutterAppBundleGuide />}
//             />

//             <Route
//               path="/lottie-flutter-blog"
//               element={<LottieFlutterBlog />}
//             />

//             <Route
//               path="/a1"
//               element={<BismillahTechnologyWebsite />}
//             />

//             <Route
//               path="/ai-beauty-terms-and-conditions"
//               element={<AiBeautyCameraTerms />}
//             />

//             {/* HANDMADE DECOR BUSINESS PAGE */}
//             <Route
//               path="/home-made-handicraftiong-and-decorations-items"
//               element={<HandmadeDecor />}
//             />

//             {/* LAWYERS & LAW FIRMS MARKETING PAGE */}
//             <Route
//               path="/legal-services"
//               element={<LegalServicesMarketing />}
//             />

//             <Route path="/sports-products" element={<SportsProducts />} />

// <Route path="/cars" element={<Cars />} />
// <Route path="/visa-services" element={<VisaServices />} />
// <Route path="/property" element={<Property />} />
//             {/* 404 - KEEP LAST */}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </Shell>
//       </BrowserRouter>
//     </HelmetProvider>
//   );
// }


// import React from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   useLocation,
// } from "react-router-dom";
// import { Helmet, HelmetProvider } from "react-helmet-async";
// import { motion } from "framer-motion";
// import "./App.css";

// // // Pages
// import SpeedBrowserPrivacyPolicy from "./components/SpeedBrowserPrivacyPolicy";
// import FlutterAppBundleGuide from "./components/FlutterAppBundleGuide";
// import LottieFlutterBlog from "./components/blogs/LottieBlog";
// import SmartManagerPrivacyPolicy from "./components/SmartManagerPrivacyPolicy";
// import BismillahTechnologyWebsite from "./components/a_1_it_site";
// import GameBoxPrivacyPolicy from "./components/GameBoxPrivacyPolicy";
// import AiBeautyCameraTerms from "./components/AiBeautyCameraTerms";
// import HandmadeDecor from "./HandmadeDecor";
// import LegalServicesMarketing from "./LegalServicesMarketing";


// const apps = [
//     {
//     name: "Python Network Traffic Monitor",
//     category: "Python, FastAPI & Networking",
//     description:
//       "A Python-based network traffic monitoring project that uses proxy configuration and certificate-based HTTPS inspection in authorized test environments to capture, log, store, and review request URLs.",
//     features: [
//       "Python and FastAPI backend",
//       "Proxy-based HTTP/HTTPS traffic inspection",
//       "Certificate configuration for authorized testing",
//       "URL logging and database storage",
//       "Saved request records for later review",
//     ],
//     playUrl: "",
//   },
//   {
//     name: "Call Blocker",
//     category: "Privacy & Productivity",
//     description:
//       "Manage unwanted calls with configurable blocking modes, trusted contacts, block lists, and call history.",
//     features: [
//       "Configurable call blocking modes",
//       "Trusted contacts and block lists",
//       "Call history and number management",
//     ],
//     playUrl:
//       "https://play.google.com/store/apps/details?id=com.paktech.callblocker",
//   },
//   {
//     name: "Anti-Theft: GPS Phone Tracker",
//     category: "Security & Utilities",
//     description:
//       "A phone security utility designed to support anti-theft and lost-device tracking features.",
//     features: [
//       "Anti-theft utility",
//       "Phone security features",
//       "Device protection workflow",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.bismillahtechnolohy.donttouchmyphone",
//   },
//   {
//     name: "Resume Builder CV Maker PDF",
//     category: "Career & Productivity",
//     description:
//       "A CV and resume utility to help users prepare professional career documents.",
//     features: [
//       "Resume creation workflow",
//       "CV formatting",
//       "Career document preparation",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.cv.resume.maker.writer.editor.reader.pdf.doc",
//   },
//   {
//     name: "Baby Browser Safe Family Child",
//     category: "Family & Safety",
//     description:
//       "A family-oriented browsing utility designed around a safer browsing experience for children.",
//     features: [
//       "Family-focused browsing",
//       "Child-friendly experience",
//       "Simple browsing workflow",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.findlostphone",
//   },
//   {
//     name: "Theft Tracker: Find Lost Phone",
//     category: "Security & Utilities",
//     description:
//       "A phone utility focused on helping users access lost-phone and theft-related tracking features.",
//     features: [
//       "Lost-phone utility",
//       "Theft-related tools",
//       "Device security workflow",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.TheftTracker",
//   },
//   {
//     name: "QR Barcode Scanner & Generator",
//     category: "Tools & Utilities",
//     description:
//       "A utility for scanning and generating QR codes and barcodes.",
//     features: [
//       "QR code scanning",
//       "Barcode scanning",
//       "QR code generation",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.qr.barcode.scanner.reader.free",
//   },
//   {
//     name: "Track Phone: All Call Tracker",
//     category: "Phone & Utilities",
//     description:
//       "A phone utility listed in the Bismillah Technology developer portfolio.",
//     features: [
//       "Phone utility tools",
//       "Call-related features",
//       "Convenient mobile workflow",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.shaketoflashlight",
//   },
//   {
//     name: "Filter Selfi Camera & Recorder",
//     category: "Camera & Photography",
//     description:
//       "A camera utility focused on selfie filters and recording features.",
//     features: [
//       "Selfie camera tools",
//       "Filter-focused experience",
//       "Recording features",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.emergencycamera",
//   },
//   {
//     name: "App Locker",
//     category: "Privacy & Security",
//     description:
//       "An app-locking project focused on protecting access to supported apps through a clear setup and permission flow.",
//     features: [
//       "App-lock setup experience",
//       "Permission explanations",
//       "Privacy-focused interface",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
//   },
//   {
//     name: "All-in-One Translator",
//     category: "Language & Utilities",
//     description:
//       "A translation project focused on multilingual communication and on-device translation where supported.",
//     features: [
//       "Language translation workflow",
//       "Offline-first design goals",
//       "Simple language selection",
//     ],
//     playUrl: "https://play.google.com/store/apps/details?id=com.paktech.phonetracker",
//   },
// ];

// const services = [
//   {
//     number: "01",
//     title: "Android App Development",
//     description:
//       "Native Android applications built with Kotlin, Java, Jetpack Compose and AndroidX. Work includes application architecture, API integration, local storage and production preparation.",
//     technologies: "Kotlin · Java · Compose · MVVM",
//   },
//   {
//     number: "02",
//     title: "Flutter Development",
//     description:
//       "Cross-platform application development with reusable interfaces, API integration, structured state management and maintainable project organization.",
//     technologies: "Flutter · Dart · REST APIs",
//   },
//   {
//     number: "03",
//     title: "Web Development",
//     description:
//       "Responsive business websites, product portfolios and web interfaces designed around clear navigation, accessibility, performance and search discoverability.",
//     technologies: "React · JavaScript · CSS",
//   },
//   {
//     number: "04",
//     title: "Backend & API Integration",
//     description:
//       "Application backends and integrations using PHP, MySQL and REST APIs, with attention to data validation and reliable communication between systems.",
//     technologies: "PHP · MySQL · REST APIs",
//   },
// ];

// const articles = [
//   {
//     slug: "android-app-architecture",
//     title: "Choosing an Architecture for an Android Application",
//     category: "Android Development",
//     description:
//       "Learn how presentation, business logic and data responsibilities can be separated to make an Android project easier to maintain and test.",
//     body: [
//       {
//         heading: "Separate responsibilities",
//         text:
//           "A maintainable Android project gives each layer a clear responsibility. The UI displays state and forwards user actions, the domain layer holds reusable business rules when needed, and the data layer manages repositories, network requests and local persistence.",
//       },
//       {
//         heading: "Choose an architecture that fits",
//         text:
//           "MVVM is a practical starting point for many applications. A ViewModel exposes screen state, while repositories coordinate data sources. Smaller applications may not need a separate domain layer for every feature. Architecture should reduce complexity rather than create unnecessary abstractions.",
//       },
//       {
//         heading: "Handle asynchronous work",
//         text:
//           "Kotlin coroutines and Flow can help represent asynchronous operations and observable state. UI code should collect state in a lifecycle-aware way, while network failures, loading states and empty results should be handled explicitly.",
//       },
//       {
//         heading: "Test important behavior",
//         text:
//           "Prioritize tests for business rules, repository behavior and important UI states. Clear interfaces and predictable state transitions make failures easier to reproduce and fix.",
//       },
//     ],
//   },
//   {
//     slug: "responsive-react-websites",
//     title: "Building Responsive React Websites",
//     category: "Web Development",
//     description:
//       "A practical overview of responsive layouts, reusable components, navigation and production build checks for React websites.",
//     body: [
//       {
//         heading: "Start with the content",
//         text:
//           "Identify the information visitors need before choosing animations or decorative effects. A company website should clearly explain its services, products, work and contact options.",
//       },
//       {
//         heading: "Use reusable components",
//         text:
//           "Shared navigation, footers, buttons and content cards make a React site more consistent. Keep components focused and store repeated content in data structures where appropriate.",
//       },
//       {
//         heading: "Design for different screens",
//         text:
//           "Use flexible widths, responsive grids and readable typography. Test menus, buttons, forms and long text on both small and large screens rather than relying on a desktop preview alone.",
//       },
//       {
//         heading: "Check production output",
//         text:
//           "Run the production build before publishing. Verify internal links, browser console errors, page titles, image loading and direct access to important routes.",
//       },
//     ],
//   },
//   {
//     slug: "app-store-release-checklist",
//     title: "An Android App Release Checklist",
//     category: "App Publishing",
//     description:
//       "Review application quality, store listing accuracy, permissions, privacy disclosures and release testing before publishing an update.",
//     body: [
//       {
//         heading: "Test the release build",
//         text:
//           "Install a release-signed build and test core user journeys. Check startup, navigation, permission denial, offline behavior and supported Android versions. Review crash and ANR reports when available.",
//       },
//       {
//         heading: "Review permissions and data",
//         text:
//           "Each permission should support a legitimate, clearly explained feature. Make sure the privacy policy accurately describes actual data collection, sharing, retention and deletion practices.",
//       },
//       {
//         heading: "Prepare the store listing",
//         text:
//           "Screenshots, descriptions and feature claims should accurately represent the released application. Do not advertise capabilities that are not implemented or available to users.",
//       },
//       {
//         heading: "Roll out carefully",
//         text:
//           "Review Play Console warnings and policy notices before rollout. Use staged rollout where appropriate and monitor stability after release.",
//       },
//     ],
//   },
// ];

// function PageMeta({ title, description, path = "" }) {
//   const canonical = `https://bismillahtechnologies.com${path}`;
//   return (
//     <Helmet>
//       <title>{title}</title>
//       <meta name="description" content={description} />
//       <link rel="canonical" href={canonical} />
//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:url" content={canonical} />
//       <meta property="og:type" content="website" />
//     </Helmet>
//   );
// }

// function Header() {
//   const location = useLocation();

//   const links = [
//     ["/", "Home"],
//     ["/apps", "Our Apps"],
//     ["/services", "Services"],
//     ["/blog", "Insights"],
//     ["/about", "About"],
//   ];

//   return (
//     <header className="site-header">
//       <div className="container nav-inner">
//         <Link to="/" className="brand">
//           <span className="brand-mark">B</span>
//           <span>
//             <strong>Bismillah Technology</strong>
//             <small>SOFTWARE & DIGITAL SOLUTIONS</small>
//           </span>
//         </Link>

//         <nav className="main-nav" aria-label="Main navigation">
//           {links.map(([url, label]) => (
//             <Link
//               key={url}
//               to={url}
//               className={location.pathname === url ? "nav-link active" : "nav-link"}
//             >
//               {label}
//             </Link>
//           ))}
//           <Link to="/contact" className="button button-small">
//             Let's Talk <span aria-hidden="true">↗</span>
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// }

// function Footer() {
//   return (
//     <footer className="site-footer">
//       <div className="container footer-grid">
//         <div>
//           <Link to="/" className="brand footer-brand">
//             <span className="brand-mark">B</span>
//             <span>
//               <strong>Bismillah Technology</strong>
//               <small>SOFTWARE & DIGITAL SOLUTIONS</small>
//             </span>
//           </Link>
//           <p className="muted footer-copy">
//             Software development, mobile applications and practical digital
//             solutions.
//           </p>
//         </div>

//         <div>
//           <h3>Explore</h3>
//           <Link to="/apps">Our Apps</Link>
//           <Link to="/services">Services</Link>
//           <Link to="/blog">Technical Articles</Link>
//           <Link to="/contact">Contact Us</Link>
//         </div>

//         <div>
//           <h3>Information</h3>
//           <Link to="/about">About Us</Link>
//           <Link to="/privacy-policy">Privacy Policy</Link>
//           <Link to="/terms">Terms & Conditions</Link>
//         </div>
//       </div>
//       <div className="container footer-bottom">
//         <span>© {new Date().getFullYear()} Bismillah Technology.</span>
//         <span>Built with care for useful digital experiences.</span>
//       </div>
//     </footer>
//   );
// }

// function Shell({ children }) {
//   return (
//     <>
//       <Header />
//       <main>{children}</main>
//       <Footer />
//     </>
//   );
// }

// function SectionHeading({ eyebrow, title, description }) {
//   return (
//     <div className="section-heading">
//       <span className="eyebrow">{eyebrow}</span>
//       <h2>{title}</h2>
//       {description && <p>{description}</p>}
//     </div>
//   );
// }

// function Home() {
//   return (
//     <>
//       <PageMeta
//         title="Bismillah Technology | Android, Flutter & Web Development"
//         description="Explore mobile applications, Android development, Flutter solutions, web development and practical software engineering resources from Bismillah Technology."
//       />

//       <section className="hero">
//         <div className="hero-glow hero-glow-one" />
//         <div className="hero-glow hero-glow-two" />
//         <div className="container hero-grid">
//           <motion.div
//             className="hero-copy"
//             initial={{ opacity: 0, y: 22 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <div className="availability">
//               <span className="status-dot" />
//               SOFTWARE DEVELOPMENT & DIGITAL PRODUCTS
//             </div>
//             <h1>
//               Turning thoughtful ideas into{" "}
//               <span className="gradient-text">useful software.</span>
//             </h1>
//             <p className="hero-description">
//               We build Android applications, cross-platform mobile products
//               and responsive web experiences with a focus on practical
//               functionality, maintainable code and user needs.
//             </p>
//             <div className="hero-actions">
//               <Link className="button" to="/apps">
//                 Explore Our Apps <span aria-hidden="true">↗</span>
//               </Link>
//               <Link className="button button-ghost" to="/contact">
//                 Discuss a Project
//               </Link>
//             </div>
//             <div className="hero-proof">
//               <span><strong>Android</strong> Native development</span>
//               <span><strong>Flutter</strong> Cross-platform apps</span>
//               <span><strong>React</strong> Modern web</span>
//             </div>
//           </motion.div>

//           <motion.div
//             className="hero-visual"
//             initial={{ opacity: 0, scale: 0.94 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.7, delay: 0.15 }}
//           >
//             <div className="visual-orbit orbit-one" />
//             <div className="visual-orbit orbit-two" />
//             <div className="visual-center">
//               <span className="visual-symbol">B.</span>
//               <span>BUILD · IMPROVE · DELIVER</span>
//             </div>
//             <div className="floating-card floating-card-top">
//               <span className="mini-icon">{"</>"}</span>
//               <span><strong>Engineering</strong><small>Clean, maintainable code</small></span>
//             </div>
//             <div className="floating-card floating-card-bottom">
//               <span className="mini-icon">✳</span>
//               <span><strong>User-focused</strong><small>Designed for real needs</small></span>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="trust-strip">
//         <div className="container trust-inner">
//           <span>OUR TECHNOLOGY TOOLKIT</span>
//           <div>KOTLIN</div><div>JAVA</div><div>JETPACK COMPOSE</div>
//           <div>FLUTTER</div><div>REACT</div><div>PHP / MYSQL</div>
//         </div>
//       </section>

//       <section className="section container">
//         <SectionHeading
//           eyebrow="WHAT WE DO"
//           title="Technology built around your goals."
//           description="From mobile application development to web experiences and API integrations, every solution starts with a clear problem to solve."
//         />
//         <div className="service-grid">
//           {services.map((service, index) => (
//             <motion.article
//               className="service-card"
//               key={service.number}
//               initial={{ opacity: 0, y: 18 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.15 }}
//               transition={{ duration: 0.35, delay: index * 0.06 }}
//             >
//               <span className="card-number">{service.number}</span>
//               <h3>{service.title}</h3>
//               <p>{service.description}</p>
//               <span className="technology-label">{service.technologies}</span>
//             </motion.article>
//           ))}
//         </div>
//         <div className="section-cta">
//           <Link to="/services" className="text-link">Explore all services ↗</Link>
//         </div>
//       </section>

//       <section className="section section-soft">
//         <div className="container">
//           <SectionHeading
//             eyebrow="OUR PRODUCTS"
//             title="Applications made for everyday needs."
//             description="Explore our software projects and visit the official store listing when an application is publicly available."
//           />
//           <AppGrid limit={3} />
//           <div className="section-cta">
//             <Link to="/apps" className="button button-ghost">Explore all applications ↗</Link>
//           </div>
//         </div>
//       </section>

//       <section className="section container">
//         <SectionHeading
//           eyebrow="ENGINEERING NOTES"
//           title="Knowledge worth sharing."
//           description="Practical guides covering application architecture, web development and app publishing."
//         />
//         <ArticleGrid limit={3} />
//         <div className="section-cta">
//           <Link to="/blog" className="text-link">Read all articles ↗</Link>
//         </div>
//       </section>

//       <section className="container">
//         <div className="contact-banner">
//           <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
//           <h2>Let's build something useful.</h2>
//           <p>Tell us about your idea, requirements and expected outcome.</p>
//           <Link to="/contact" className="button">Start a conversation ↗</Link>
//         </div>
//       </section>
//     </>
//   );
// }

// function AppGrid({ limit }) {
//   const list = typeof limit === "number" ? apps.slice(0, limit) : apps;
//   return (
//     <div className="app-grid">
//       {list.map((app, index) => (
//         <motion.article
//           className="app-card"
//           key={app.name}
//           initial={{ opacity: 0, y: 14 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.3, delay: index * 0.05 }}
//         >
//           <div className="app-art">
//             <span>{app.name.split(" ").map(word => word[0]).join("").slice(0, 2)}</span>
//             <div className="app-art-orbit" />
//           </div>
//           <span className="eyebrow">{app.category}</span>
//           <h3>{app.name}</h3>
//           <p>{app.description}</p>
//           <ul className="feature-list">
//             {app.features.map(feature => <li key={feature}>{feature}</li>)}
//           </ul>
//           {app.playUrl ? (
//             <a className="text-link" href={app.playUrl} target="_blank" rel="noreferrer">
//               View Google Play listing ↗
//             </a>
//           ) : (
//             <span className="coming-note">Project information · Listing link to be added</span>
//           )}
//         </motion.article>
//       ))}
//     </div>
//   );
// }

// function AppsPage() {
//   return (
//     <PageLayout
//       path="/apps"
//       title="Our Apps | Bismillah Technology"
//       description="Explore mobile application projects from Bismillah Technology, including features, product details and official Google Play links where available."
//       eyebrow="OUR PRODUCTS"
//       heading="Software designed for real-world needs."
//       intro="Our product portfolio includes mobile utilities and application concepts. Product descriptions below explain the intended purpose and features; public availability is identified separately."
//     >
//       <AppGrid />
//       <div className="notice-panel">
//         <h2>Product availability</h2>
//         <p>
//           Only the official store listings linked above should be treated as
//           confirmed download destinations. Other projects may be under
//           development or awaiting publication.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// function ServicesPage() {
//   return (
//     <PageLayout
//       path="/services"
//       title="Software Development Services | Bismillah Technology"
//       description="Learn about Android, Flutter, React website and backend development services offered by Bismillah Technology."
//       eyebrow="OUR SERVICES"
//       heading="Practical engineering. Clear deliverables."
//       intro="We work on mobile and web software with an emphasis on understandable requirements, maintainable implementation and honest communication about scope."
//     >
//       <div className="service-grid service-grid-page">
//         {services.map(service => (
//           <article className="service-card" key={service.number}>
//             <span className="card-number">{service.number}</span>
//             <h2>{service.title}</h2>
//             <p>{service.description}</p>
//             <span className="technology-label">{service.technologies}</span>
//             <Link className="text-link" to="/contact">Discuss your requirements ↗</Link>
//           </article>
//         ))}
//       </div>
//       <div className="notice-panel">
//         <h2>How a project starts</h2>
//         <p>
//           We first clarify the problem, required platforms, expected features,
//           available assets and delivery constraints. Scope, timeline and
//           pricing are agreed on before implementation begins.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// function ArticleGrid({ limit }) {
//   const list = typeof limit === "number" ? articles.slice(0, limit) : articles;
//   return (
//     <div className="article-grid">
//       {list.map((article, index) => (
//         <motion.article
//           className="article-card"
//           key={article.slug}
//           initial={{ opacity: 0, y: 12 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.3, delay: index * 0.05 }}
//         >
//           <span className="eyebrow">{article.category}</span>
//           <h3><Link to={`/blog/${article.slug}`}>{article.title}</Link></h3>
//           <p>{article.description}</p>
//           <Link className="text-link" to={`/blog/${article.slug}`}>Read article ↗</Link>
//         </motion.article>
//       ))}
//     </div>
//   );
// }

// function BlogPage() {
//   return (
//     <PageLayout
//       path="/blog"
//       title="Technical Articles | Bismillah Technology"
//       description="Read practical articles about Android architecture, responsive React websites and responsible Android app publishing."
//       eyebrow="KNOWLEDGE & INSIGHTS"
//       heading="Practical notes from software development."
//       intro="Explore introductory guides written to explain software engineering decisions, implementation practices and release preparation."
//     >
//       <ArticleGrid />
//       <p className="muted editorial-note">
//         Articles are educational starting points. Always verify current
//         platform documentation and requirements before making production changes.
//       </p>
//     </PageLayout>
//   );
// }

// function ArticlePage() {
//   const location = useLocation();
//   const slug = location.pathname.split("/").filter(Boolean).pop();
//   const article = articles.find(item => item.slug === slug);

//   if (!article) return <NotFound />;

//   return (
//     <PageLayout
//       path={`/blog/${article.slug}`}
//       title={`${article.title} | Bismillah Technology`}
//       description={article.description}
//       eyebrow={article.category}
//       heading={article.title}
//       intro={article.description}
//     >
//       <article className="long-article">
//         <div className="article-meta">Bismillah Technology · Technical guide</div>
//         {article.body.map((section, index) => (
//           <section key={section.heading}>
//             <h2>{index + 1}. {section.heading}</h2>
//             <p>{section.text}</p>
//           </section>
//         ))}
//         <div className="notice-panel">
//           <h2>Need help with a software project?</h2>
//           <p>Share your requirements with our development team.</p>
//           <Link className="button" to="/contact">Contact us ↗</Link>
//         </div>
//       </article>
//     </PageLayout>
//   );
// }

// function PageLayout({ path, title, description, eyebrow, heading, intro, children }) {
//   return (
//     <>
//       <PageMeta title={title} description={description} path={path} />
//       <section className="page-hero">
//         <div className="container">
//           <span className="eyebrow">{eyebrow}</span>
//           <h1>{heading}</h1>
//           <p>{intro}</p>
//         </div>
//       </section>
//       <section className="section container">{children}</section>
//     </>
//   );
// }

// function AboutPage() {
//   return (
//     <PageLayout
//       path="/about"
//       title="About Us | Bismillah Technology"
//       description="Learn about Bismillah Technology, our software development focus and approach to mobile and web products."
//       eyebrow="ABOUT US"
//       heading="A software studio focused on useful products."
//       intro="Bismillah Technology works across mobile applications, web experiences and software integrations."
//     >
//       <div className="prose">
//         <h2>What we do</h2>
//         <p>
//           Our work includes native Android development, cross-platform mobile
//           applications, responsive websites and backend/API integrations. We
//           aim to make software understandable, reliable and practical for its
//           intended users.
//         </p>
//         <h2>How we approach projects</h2>
//         <p>
//           We start by understanding the problem and identifying the essential
//           user journeys. We then select suitable technologies, implement
//           functionality in manageable steps and test important behaviors
//           before release.
//         </p>
//         <h2>Honest product information</h2>
//         <p>
//           We distinguish between publicly available applications and projects
//           that are still being developed. Features and service capabilities
//           should be confirmed against the relevant product or project scope.
//         </p>
//         <h2>Get in touch</h2>
//         <p>
//           For software inquiries, project discussions or questions about our
//           products, please use the <Link to="/contact">contact page</Link>.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// function PrivacyPage() {
//   return (
//     <PageLayout
//       path="/privacy-policy"
//       title="Privacy Policy | Bismillah Technology"
//       description="Read the privacy information for visitors to the Bismillah Technology website."
//       eyebrow="LEGAL INFORMATION"
//       heading="Privacy Policy"
//       intro="This policy explains how website information may be handled when you visit our website or contact us."
//     >
//       <div className="prose">
//         <p><strong>Last updated: October 27, 2026</strong></p>
//         <h2>1. Scope of this policy</h2>
//         <p>
//           This policy applies to the Bismillah Technology website. Individual
//           mobile applications may have separate privacy policies describing
//           their own features, permissions and data practices.
//         </p>
//         <h2>2. Information you provide</h2>
//         <p>
//           If you contact us by email, we may receive your email address,
//           message and any information you choose to include. We use this
//           information to respond to your inquiry and communicate about your
//           request.
//         </p>
//         <h2>3. Website logs and technical information</h2>
//         <p>
//           Our hosting provider and security services may process technical
//           information such as IP address, browser details, request timestamps
//           and error logs to deliver, secure and troubleshoot the website.
//           Confirm the exact logs and retention periods with your hosting setup.
//         </p>
//         <h2>4. Cookies and advertising</h2>
//         <p>
//           This website may use essential technical storage and, if enabled,
//           analytics or advertising technologies. Third-party advertising
//           providers may use cookies or similar technologies subject to their
//           own policies and applicable consent requirements. Update this
//           section to reflect the actual services enabled on this website.
//         </p>
//         <h2>5. How information is used</h2>
//         <p>
//           Information may be used to answer inquiries, maintain website
//           functionality, protect the service, investigate technical issues
//           and comply with legal obligations. We do not promise that no data
//           is processed by third-party infrastructure providers.
//         </p>
//         <h2>6. Sharing and retention</h2>
//         <p>
//           Information may be processed by service providers needed to operate
//           the website or where disclosure is legally required. Retention
//           depends on the purpose, security needs and applicable obligations.
//         </p>
//         <h2>7. Your choices</h2>
//         <p>
//           You may choose not to send personal information through optional
//           communications. Depending on applicable law, you may have rights
//           to request access, correction or deletion of personal information.
//         </p>
//         <h2>8. Children</h2>
//         <p>
//           This website is intended for a general audience and is not
//           specifically designed to collect personal information from children.
//         </p>
//         <h2>9. Policy changes</h2>
//         <p>
//           We may update this policy when the website or its services change.
//           The revised policy will be published on this page with an updated
//           revision date.
//         </p>
//         <h2>10. Contact</h2>
//         <p>
//           For privacy questions, contact{" "}
//           <a href="mailto:kutabshaiawan786@gmail.com">kutabshaiawan786@gmail.com</a>.
//         </p>
//         <div className="notice-panel">
//           <strong>Important:</strong> Before publishing, verify this policy
//           against the actual cookies, analytics, advertising, contact forms
//           and third-party services used by your website. This template is not
//           a legal review.
//         </div>
//       </div>
//     </PageLayout>
//   );
// }

// function TermsPage() {
//   return (
//     <PageLayout
//       path="/terms"
//       title="Terms & Conditions | Bismillah Technology"
//       description="Read the terms for using the Bismillah Technology website and its published informational content."
//       eyebrow="LEGAL INFORMATION"
//       heading="Terms & Conditions"
//       intro="These terms describe the basic conditions for accessing and using this website."
//     >
//       <div className="prose">
//         <p><strong>Last updated: October 27, 2026</strong></p>
//         <h2>1. Website use</h2>
//         <p>
//           You may use this website to learn about our services, explore
//           linked products and read informational material. You agree not to
//           misuse the website or interfere with its security or operation.
//         </p>
//         <h2>2. Content and accuracy</h2>
//         <p>
//           Website content is provided for general informational purposes.
//           Product availability, technical details and service scope may change.
//           Confirm important requirements before relying on information for
//           a business or technical decision.
//         </p>
//         <h2>3. Intellectual property</h2>
//         <p>
//           Unless otherwise stated, website text, branding and original
//           materials belong to their respective owners. Third-party product
//           names, logos and services remain the property of their owners.
//         </p>
//         <h2>4. Third-party links</h2>
//         <p>
//           We may link to external websites, including Google Play. We do not
//           control third-party websites and their own terms and privacy policies
//           apply to your use of those services.
//         </p>
//         <h2>5. Project inquiries</h2>
//         <p>
//           Sending an inquiry does not create a contract or guarantee that we
//           will accept a project. Scope, pricing, deliverables and timelines
//           must be agreed separately.
//         </p>
//         <h2>6. Availability</h2>
//         <p>
//           We aim to keep the website accessible but cannot guarantee
//           uninterrupted availability or error-free operation.
//         </p>
//         <h2>7. Limitation</h2>
//         <p>
//           To the extent permitted by applicable law, the website and its
//           informational content are provided without a guarantee of
//           suitability for every purpose. Nothing in these terms removes
//           rights that cannot lawfully be excluded.
//         </p>
//         <h2>8. Changes</h2>
//         <p>
//           These terms may be updated as the website or services evolve.
//           Continued use after an update is subject to applicable law.
//         </p>
//         <h2>9. Contact</h2>
//         <p>
//           Questions about these terms can be sent to{" "}
//           <a href="mailto:kutabshaiawan786@gmail.com">kutabshaiawan786@gmail.com</a>.
//         </p>
//       </div>
//     </PageLayout>
//   );
// }

// function ContactPage() {
//   return (
//     <PageLayout
//       path="/contact"
//       title="Contact Us | Bismillah Technology"
//       description="Contact Bismillah Technology about Android, Flutter, web development and software projects."
//       eyebrow="CONTACT"
//       heading="Tell us what you want to build."
//       intro="Share a brief project overview and the platform, features or problem you need help with."
//     >
//       <div className="contact-grid">
//         <div className="contact-info">
//           <h2>Let's discuss your requirements.</h2>
//           <p>
//             Include your project goal, required features, target platforms and
//             any existing design or technical constraints.
//           </p>
//           <div className="contact-detail">
//             <span>Email</span>
//             <a href="mailto:kutabshaiawan786@gmail.com">kutabshaiawan786@gmail.com</a>
//           </div>
//           <div className="contact-detail">
//             <span>Website</span>
//             <a href="https://bismillahtechnologies.com">bismillahtechnologies.com</a>
//           </div>
//         </div>
//         <div className="contact-form-card">
//           <h2>Email us about your project</h2>
//           <p>
//             This form opens your email application with the details you enter.
//             It does not send or store data on this website.
//           </p>
//           <form
//             onSubmit={event => {
//               event.preventDefault();
//               const data = new FormData(event.currentTarget);
//               const subject = encodeURIComponent(`Project inquiry: ${data.get("name")}`);
//               const body = encodeURIComponent(
//                 `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject type: ${data.get("project")}\n\nRequirements:\n${data.get("message")}`
//               );
//               window.location.href =
//                 `mailto:kutabshaiawan786@gmail.com?subject=${subject}&body=${body}`;
//             }}
//           >
//             <label>
//               Your name
//               <input name="name" required maxLength="100" placeholder="Enter your name" />
//             </label>
//             <label>
//               Email address
//               <input name="email" type="email" required maxLength="200" placeholder="you@example.com" />
//             </label>
//             <label>
//               Project type
//               <select name="project" defaultValue="Android Development">
//                 <option>Android Development</option>
//                 <option>Flutter Development</option>
//                 <option>Web Development</option>
//                 <option>Backend / API Integration</option>
//                 <option>Other inquiry</option>
//               </select>
//             </label>
//             <label>
//               Project details
//               <textarea name="message" required minLength="20" maxLength="5000" rows="5" placeholder="Describe your goals and requirements..." />
//             </label>
//             <button className="button" type="submit">Prepare email ↗</button>
//           </form>
//         </div>
//       </div>
//     </PageLayout>
//   );
// }

// function NotFound() {
//   return (
//     <PageLayout
//       path="/404"
//       title="Page Not Found | Bismillah Technology"
//       description="The requested page could not be found."
//       eyebrow="404"
//       heading="This page could not be found."
//       intro="The link may be outdated or the page may have moved."
//     >
//       <Link to="/" className="button">Return to homepage</Link>
//     </PageLayout>
//   );
// }

// function ScrollToTop() {
//   const location = useLocation();
//   React.useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "auto" });
//   }, [location.pathname]);
//   return null;
// }

// export default function App() {
//   return (
//     <HelmetProvider>
//       <BrowserRouter>
//         <ScrollToTop />
//         <Shell>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/apps" element={<AppsPage />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/blog" element={<BlogPage />} />
//             <Route path="/blog/:slug" element={<ArticlePage />} />
//             <Route path="/about" element={<AboutPage />} />
//             <Route path="/contact" element={<ContactPage />} />
//             <Route path="/privacy-policy" element={<PrivacyPage />} />
//             <Route path="/terms" element={<TermsPage />} />
            

//             {/* Old URLs — Play Store links preserve rahenge */}
//             <Route path="/game-box-privacy-policy" element={<GameBoxPrivacyPolicy />} />
//             <Route path="/speed-browser-privacy-policy" element={<SpeedBrowserPrivacyPolicy />} />
//             <Route path="/smart-manager-privacy-policy" element={<SmartManagerPrivacyPolicy />} />
//             <Route path="/flutter-app-bundle-guide" element={<FlutterAppBundleGuide />} />
//             <Route path="/lottie-flutter-blog" element={<LottieFlutterBlog />} />
//             <Route path="/a1" element={<BismillahTechnologyWebsite />} />


//            <Route path="/ai-beauty-terms-and-conditions" element={<AiBeautyCameraTerms />} />

//           <Route path="/home-made-handicraftiong-and-decorations-items" element={<HandmadeDecor />}/>
//           <Route path="/legal-services" element={<LegalServicesMarketing />}/>
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </Shell>
//       </BrowserRouter>
//     </HelmetProvider>
//   );
// }
 



// import React, { useState, useEffect } from "react";
// import AiBeautyCameraTerms from "./components/AiBeautyCameraTerms";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   NavLink,
//   useLocation,
// } from "react-router-dom";
// import { Helmet, HelmetProvider } from "react-helmet-async";
// import { motion, AnimatePresence } from "framer-motion";
// import "./App.css";

// const EMAIL = "kutabshaiawan786@gmail.com";


// const practiceAreas = [
//   {
//     number: "01",
//     icon: "⚖",
//     title: "Pakistani Law for International Clients",
//     description:
//       "Online legal consultations for overseas individuals, foreign nationals and international clients dealing with legal matters connected to Pakistan.",
//     details: [
//       "Understanding Pakistani legal procedures",
//       "Civil and criminal law guidance",
//       "Family and personal legal matters",
//       "Property and inheritance disputes",
//       "Legal notices and documentation guidance",
//       "Case assessment and advocate coordination",
//     ],
//     tag: "Pakistan Jurisdiction",
//   },
//   {
//     number: "02",
//     icon: "🏛",
//     title: "Pakistani Property & Real Estate Law",
//     description:
//       "Legal assistance for property ownership, transactions, inheritance, disputes and documentation involving property in Pakistan.",
//     details: [
//       "Property ownership and title document review",
//       "Sale, purchase and transfer documentation",
//       "Property disputes and civil proceedings",
//       "Inheritance and succession-related matters",
//       "Possession and tenancy disputes",
//       "Power of attorney coordination",
//     ],
//     tag: "Property Matters",
//   },
//   {
//     number: "03",
//     icon: "👨‍👩‍👧",
//     title: "Overseas Pakistani Family Matters",
//     description:
//       "Legal guidance for overseas Pakistanis dealing with family matters connected to Pakistan, subject to applicable law and advocate authorization.",
//     details: [
//       "Marriage and divorce-related matters",
//       "Khula and family court proceedings",
//       "Child custody and guardianship",
//       "Maintenance and financial support",
//       "Inheritance and family disputes",
//       "Overseas documentation and coordination",
//     ],
//     tag: "Overseas Pakistanis",
//   },
//   {
//     number: "04",
//     icon: "📄",
//     title: "Pakistani Contracts & Legal Drafting",
//     description:
//       "Preparation and review of legal documents and contracts under Pakistani law through appropriately qualified legal professionals.",
//     details: [
//       "Business and commercial agreements",
//       "Property sale and purchase agreements",
//       "Rental and tenancy agreements",
//       "Service and partnership agreements",
//       "Legal notices and replies",
//       "Document review and drafting support",
//     ],
//     tag: "Legal Documentation",
//   },
//   {
//     number: "05",
//     icon: "🌍",
//     title: "Foreign Country Legal Advice",
//     description:
//       "For matters governed by another country's laws, we help connect clients with independently qualified and locally authorized legal professionals.",
//     details: [
//       "Initial matter assessment",
//       "Identification of the relevant jurisdiction",
//       "Coordination with local legal professionals",
//       "Foreign contract and document review",
//       "Cross-border legal matter coordination",
//       "Referral to appropriately licensed counsel",
//     ],
//     tag: "International Legal Network",
//   },
//   {
//     number: "06",
//     icon: "🏢",
//     title: "Foreign Court Representation",
//     description:
//       "Assistance in coordinating legal representation in foreign jurisdictions through advocates or legal practitioners authorized to appear before the relevant courts.",
//     details: [
//       "Identification of the appropriate jurisdiction",
//       "Coordination with local court practitioners",
//       "Case document and information coordination",
//       "Cross-border legal communication",
//       "Representation through authorized local counsel",
//       "Procedural guidance from the relevant professional",
//     ],
//     tag: "Local Authorization Required",
//   },
// ];

// const criminalMatters = [
//   "Criminal defence and trial matters",
//   "FIR registration and related proceedings",
//   "Bail and pre-arrest bail matters",
//   "Fraud, forgery and financial offences",
//   "Cybercrime and electronic evidence matters",
//   "Harassment and intimidation matters",
//   "Assault and bodily injury matters",
//   "Theft, robbery and property offences",
//   "Drug-related criminal proceedings",
//   "Domestic violence-related criminal matters",
//   "Criminal investigations and inquiries",
//   "Appeals and other criminal proceedings",
// ];

// const processSteps = [
//   {
//     number: "01",
//     title: "Submit Your Inquiry",
//     description:
//       "Tell us your country, the legal jurisdiction involved and a short description of your matter.",
//   },
//   {
//     number: "02",
//     title: "Initial Assessment",
//     description:
//       "Your inquiry is reviewed to identify the relevant jurisdiction, type of matter and possible next steps.",
//   },
//   {
//     number: "03",
//     title: "Professional Coordination",
//     description:
//       "Where appropriate, we coordinate with an independently qualified advocate or locally authorized legal professional.",
//   },
//   {
//     number: "04",
//     title: "Direct Engagement",
//     description:
//       "Any legal advice, drafting or representation is provided under a separate engagement with the appropriately authorized professional.",
//   },
// ];

// function PageMeta({ title, description }) {
//   return (
//     <Helmet>
//       <title>{title}</title>
//       <meta name="description" content={description} />
//       <meta name="theme-color" content="#09111f" />
//     </Helmet>
//   );
// }

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "instant" });
//   }, [pathname]);

//   return null;
// }


// function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     setMenuOpen(false);
//   }, [location.pathname]);

//   const links = [
//     { to: "/", label: "Home" },
//     { to: "/services", label: "Legal Services" },
//     { to: "/criminal-law", label: "Criminal Law" },
//     { to: "/about", label: "About" },
//     { to: "/contact", label: "Contact" },
//   ];

//   return (
//     <header className="site-header">
//       <div className="container nav-inner">
//         <Link to="/" className="brand" aria-label="Bismillah Technologies Home">
//           <span className="brand-mark">B</span>
//           <span className="brand-copy">
//             <strong>BISMILLAH</strong>
//             <small>LEGAL SERVICES PLATFORM</small>
//           </span>
//         </Link>

//         <button
//           className="menu-toggle"
//           type="button"
//           aria-label="Toggle navigation"
//           aria-expanded={menuOpen}
//           onClick={() => setMenuOpen((value) => !value)}
//         >
//           <span />
//           <span />
//           <span />
//         </button>

//         <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
//           {links.map((link) => (
//             <NavLink
//               key={link.to}
//               to={link.to}
//               end={link.to === "/"}
//               className={({ isActive }) =>
//                 `nav-link ${isActive ? "active" : ""}`
//               }
//             >
//               {link.label}
//             </NavLink>
//           ))}

//           <Link to="/contact" className="button button-small nav-cta">
//             Request Consultation <span>↗</span>
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// }


// function SectionHeading({ eyebrow, title, description, centered = false }) {
//   return (
//     <div className={`section-heading ${centered ? "centered" : ""}`}>
//       <span className="eyebrow">{eyebrow}</span>
//       <h2>{title}</h2>
//       {description && <p>{description}</p>}
//     </div>
//   );
// }

// function ServiceCard({ service, index }) {
//   return (
//     <motion.article
//       className="service-card"
//       initial={{ opacity: 0, y: 22 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
//     >
//       <div className="service-card-top">
//         <span className="service-icon">{service.icon}</span>
//         <span className="card-number">{service.number}</span>
//       </div>

//       <span className="service-tag">{service.tag}</span>
//       <h3>{service.title}</h3>
//       <p>{service.description}</p>

//       <Link
//         to="/contact"
//         className="text-link"
//         state={{ service: service.title }}
//       >
//         Discuss your matter <span>↗</span>
//       </Link>
//     </motion.article>
//   );
// }

// function ContactCTA() {
//   return (
//     <section className="container cta-wrap">
//       <div className="contact-banner">
//         <div className="cta-decoration cta-decoration-one" />
//         <div className="cta-decoration cta-decoration-two" />

//         <div className="cta-content">
//           <span className="eyebrow">START A CONVERSATION</span>
//           <h2>Need guidance with a legal matter?</h2>
//           <p>
//             Tell us where your matter is based. We will help identify the
//             appropriate next step and professional jurisdiction.
//           </p>
//           <Link to="/contact" className="button">
//             Submit Your Inquiry <span>↗</span>
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

// function LegalDisclaimer({ compact = false }) {
//   return (
//     <div className={`legal-disclaimer ${compact ? "compact" : ""}`}>
//       <span className="disclaimer-icon">ⓘ</span>
//       <div>
//         <strong>Important legal and jurisdiction notice</strong>
//         <p>
//           Bismillah Technologies is an online inquiry and legal-services
//           coordination platform. Legal advice, drafting and representation
//           are provided only by appropriately qualified and authorized legal
//           professionals under separate engagement. Foreign-country matters
//           require professionals authorized in the relevant jurisdiction.
//           Submitting an inquiry does not create a lawyer-client relationship.
//           No outcome is guaranteed.
//         </p>
//       </div>
//     </div>
//   );
// }

// function HomePage() {
//   return (
//     <>
//       <PageMeta
//         title="Bismillah Technologies | Online Legal Services"
//         description="Online legal services coordination for Pakistani law, overseas Pakistani family matters, property disputes, contracts, criminal matters and international legal assistance."
//       />

//       <main>
//         <section className="hero">
//           <div className="hero-glow hero-glow-one" />
//           <div className="hero-glow hero-glow-two" />

//           <div className="container hero-grid">
//             <motion.div
//               className="hero-copy"
//               initial={{ opacity: 0, y: 24 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.7 }}
//             >
//               <div className="availability">
//                 <span className="status-dot" />
//                 ONLINE LEGAL INQUIRIES
//               </div>

//               <h1>
//                 Legal guidance.
//                 <br />
//                 <span className="gradient-text">Beyond borders.</span>
//               </h1>

//               <p className="hero-description">
//                 Connecting individuals, overseas Pakistanis and international
//                 clients with appropriate legal professionals for matters
//                 involving Pakistan and other jurisdictions.
//               </p>

//               <div className="hero-actions">
//                 <Link to="/contact" className="button">
//                   Request a Consultation <span>↗</span>
//                 </Link>
//                 <Link to="/services" className="button button-ghost">
//                   Explore Legal Services
//                 </Link>
//               </div>

//               <div className="hero-proof">
//                 <div>
//                   <strong>Pakistan</strong>
//                   <span>Legal matters</span>
//                 </div>
//                 <div>
//                   <strong>Worldwide</strong>
//                   <span>Online inquiries</span>
//                 </div>
//                 <div>
//                   <strong>Jurisdiction-aware</strong>
//                   <span>Professional coordination</span>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               className="hero-visual"
//               initial={{ opacity: 0, scale: 0.88 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8, delay: 0.15 }}
//             >
//               <div className="visual-orbit orbit-one" />
//               <div className="visual-orbit orbit-two" />
//               <div className="visual-center">
//                 <span className="visual-symbol">§</span>
//                 <span>LEGAL CONNECTIONS</span>
//               </div>

//               <div className="floating-card floating-card-top">
//                 <span className="mini-icon">⚖</span>
//                 <div>
//                   <strong>Pakistan Law</strong>
//                   <small>Professional coordination</small>
//                 </div>
//               </div>

//               <div className="floating-card floating-card-bottom">
//                 <span className="mini-icon">🌐</span>
//                 <div>
//                   <strong>International Matters</strong>
//                   <small>Jurisdiction-based support</small>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         <section className="trust-strip">
//           <div className="container trust-inner">
//             <span>ONLINE INQUIRIES FOR</span>
//             <div>PAKISTAN</div>
//             <div>OVERSEAS PAKISTANIS</div>
//             <div>INTERNATIONAL CLIENTS</div>
//             <div>CROSS-BORDER MATTERS</div>
//           </div>
//         </section>

//         <section className="section container" id="services">
//           <SectionHeading
//             eyebrow="OUR LEGAL SERVICES"
//             title="Legal support across borders and jurisdictions."
//             description="Explore our six principal legal service areas. Each matter is assessed according to the applicable law and professional authorization requirements."
//           />

//           <div className="service-grid">
//             {practiceAreas.map((service, index) => (
//               <ServiceCard
//                 key={service.number}
//                 service={service}
//                 index={index}
//               />
//             ))}
//           </div>

//           <div className="section-cta">
//             <Link to="/services" className="button button-ghost">
//               Explore All Legal Services <span>↗</span>
//             </Link>
//           </div>
//         </section>

//         <section className="section section-soft">
//           <div className="container">
//             <SectionHeading
//               eyebrow="CRIMINAL LAW"
//               title="Criminal matters require the right legal professional."
//               description="Criminal matters can involve complex procedures and serious consequences. In Pakistan-related matters, inquiries may be assessed for referral or coordination with an appropriately enrolled advocate."
//               centered
//             />

//             <div className="criminal-highlight">
//               <div className="criminal-highlight-icon">⚖</div>
//               <div>
//                 <span className="eyebrow">PAKISTAN-RELATED CRIMINAL MATTERS</span>
//                 <h3>From investigation to court proceedings.</h3>
//                 <p>
//                   Criminal law inquiries may include bail, FIR-related
//                   proceedings, fraud, cybercrime, assault, theft, drug-related
//                   allegations, trials and appeals. The appropriate advocate
//                   must assess the facts, applicable law and professional
//                   capacity before accepting any matter.
//                 </p>
//                 <Link to="/criminal-law" className="text-link">
//                   Explore criminal law matters <span>↗</span>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="section container">
//           <SectionHeading
//             eyebrow="HOW IT WORKS"
//             title="A clear process for your legal inquiry."
//             description="Online access starts with understanding the matter and identifying the correct jurisdiction and authorized professional."
//           />

//           <div className="process-grid">
//             {processSteps.map((step) => (
//               <article className="process-card" key={step.number}>
//                 <span className="process-number">{step.number}</span>
//                 <h3>{step.title}</h3>
//                 <p>{step.description}</p>
//               </article>
//             ))}
//           </div>
//         </section>

//         <section className="section section-soft">
//           <div className="container">
//             <SectionHeading
//               eyebrow="INTERNATIONAL APPROACH"
//               title="One online starting point. The right local jurisdiction."
//               description="A legal issue may involve Pakistan, another country or more than one jurisdiction. The professional handling the matter must be authorized for the relevant legal work."
//               centered
//             />

//             <div className="jurisdiction-grid">
//               <div className="jurisdiction-card">
//                 <span>🇵🇰</span>
//                 <h3>Pakistan</h3>
//                 <p>
//                   Pakistani law matters handled through appropriately
//                   qualified Pakistani advocates, subject to their enrollment
//                   and professional rules.
//                 </p>
//               </div>
//               <div className="jurisdiction-card">
//                 <span>🌐</span>
//                 <h3>Other Countries</h3>
//                 <p>
//                   Foreign legal advice and court representation coordinated
//                   through independently authorized local professionals where
//                   required.
//                 </p>
//               </div>
//               <div className="jurisdiction-card">
//                 <span>✈</span>
//                 <h3>Cross-Border Matters</h3>
//                 <p>
//                   Initial inquiry and coordination for matters involving
//                   individuals, documents or legal proceedings across
//                   jurisdictions.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         <ContactCTA />

//         <section className="container disclaimer-section">
//           <LegalDisclaimer />
//         </section>
//       </main>
//     </>
//   );
// }

// function ServicesPage() {
//   return (
//     <>
//       <PageMeta
//         title="Legal Services | Bismillah Technologies"
//         description="Explore Pakistani legal guidance, overseas family matters, property law, contract drafting and international legal coordination."
//       />

//       <PageHero
//         eyebrow="LEGAL PRACTICE AREAS"
//         title="Legal services built around your jurisdiction."
//         intro="Explore our six legal service categories and submit an online inquiry for an initial assessment of your matter."
//       />

//       <section className="section container">
//         <div className="service-grid service-grid-page">
//           {practiceAreas.map((service, index) => (
//             <ServiceCard
//               key={service.number}
//               service={service}
//               index={index}
//             />
//           ))}
//         </div>

//         <div className="notice-panel">
//           <h3>How professional legal work is arranged</h3>
//           <p>
//             Legal advice, document drafting and court representation are
//             undertaken by the relevant authorized legal professional under
//             their own professional engagement. Availability, fees, scope and
//             jurisdiction are confirmed separately.
//           </p>
//         </div>

//         <LegalDisclaimer />
//       </section>
//     </>
//   );
// }

// function CriminalLawPage() {
//   return (
//     <>
//       <PageMeta
//         title="Criminal Law Matters | Bismillah Technologies"
//         description="Online inquiries for Pakistan-related criminal law matters, including bail, FIR proceedings, fraud, cybercrime, criminal trials and appeals."
//       />

//       <PageHero
//         eyebrow="CRIMINAL LAW INQUIRIES"
//         title="Criminal law matters deserve careful legal assessment."
//         intro="Submit an inquiry about a Pakistan-related criminal matter for assessment and possible coordination with an appropriately enrolled criminal law advocate."
//       />

//       <section className="section container">
//         <div className="criminal-intro">
//           <div>
//             <span className="eyebrow">AREAS OF INQUIRY</span>
//             <h2>Different allegations. Different legal procedures.</h2>
//             <p>
//               Criminal matters depend on the facts, evidence, applicable
//               statutes and stage of proceedings. The list below describes
//               categories of inquiries that may be assessed. It does not
//               guarantee that every matter can be accepted.
//             </p>
//           </div>
//           <div className="criminal-emblem">§</div>
//         </div>

//         <div className="criminal-list">
//           {criminalMatters.map((matter, index) => (
//             <div className="criminal-list-item" key={matter}>
//               <span>{String(index + 1).padStart(2, "0")}</span>
//               <p>{matter}</p>
//               <span className="list-arrow">↗</span>
//             </div>
//           ))}
//         </div>

//         <div className="notice-panel warning-panel">
//           <h3>Urgent criminal matters</h3>
//           <p>
//             If someone is detained, facing an imminent court deadline or in
//             immediate danger, contact an appropriately qualified local
//             advocate or the relevant emergency authority directly. Do not
//             wait for an online inquiry response.
//           </p>
//         </div>

//         <div className="section-cta">
//           <Link to="/contact" className="button">
//             Submit a Criminal Law Inquiry <span>↗</span>
//           </Link>
//         </div>

//         <LegalDisclaimer />
//       </section>
//     </>
//   );
// }

// function PageHero({ eyebrow, title, intro }) {
//   return (
//     <section className="page-hero">
//       <div className="container">
//         <span className="eyebrow">{eyebrow}</span>
//         <h1>{title}</h1>
//         <p>{intro}</p>
//       </div>
//     </section>
//   );
// }

// function AboutPage() {
//   return (
//     <>
//       <PageMeta
//         title="About | Bismillah Technologies"
//         description="Learn about Bismillah Technologies' online legal inquiry and professional coordination platform."
//       />

//       <PageHero
//         eyebrow="ABOUT BISMILLAH TECHNOLOGIES"
//         title="Making legal inquiries easier to start."
//         intro="An online platform for individuals and international clients seeking a starting point for legal matters involving Pakistan and other jurisdictions."
//       />

//       <section className="section container">
//         <div className="prose">
//           <h2>Our purpose</h2>
//           <p>
//             Bismillah Technologies aims to make it easier for people to
//             communicate their legal inquiries online and identify the
//             appropriate jurisdiction and professional pathway for their
//             matter.
//           </p>

//           <h2>Pakistan-related legal matters</h2>
//           <p>
//             Our inquiry categories include Pakistani law, property matters,
//             overseas Pakistani family matters, contracts and criminal law
//             inquiries. Legal services are provided by appropriately qualified
//             and authorized advocates under separate professional engagements.
//           </p>

//           <h2>International legal matters</h2>
//           <p>
//             A legal issue arising in another country must be assessed under
//             that country's laws. Where local licensing or court authorization
//             is required, the matter must be handled by an independently
//             authorized local legal professional.
//           </p>

//           <h2>Our approach</h2>
//           <p>
//             We believe in clear communication, careful jurisdiction
//             identification and transparent professional boundaries. We do not
//             promise legal outcomes or claim that one professional can
//             automatically represent clients in every country.
//           </p>

//           <h2>Professional independence</h2>
//           <p>
//             Advocates and legal practitioners remain responsible for their
//             own legal advice, professional duties, acceptance of instructions
//             and representation. Any professional relationship is established
//             directly under the applicable engagement terms.
//           </p>
//         </div>

//         <LegalDisclaimer />
//       </section>
//     </>
//   );
// }

// function ContactPage() {
//   const location = useLocation();
//   const [submitted, setSubmitted] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     country: "",
//     jurisdiction: "Pakistan",
//     service: location.state?.service || "Pakistani Law for International Clients",
//     urgency: "General inquiry",
//     message: "",
//     consent: false,
//   });

//   useEffect(() => {
//     if (location.state?.service) {
//       setForm((previous) => ({
//         ...previous,
//         service: location.state.service,
//       }));
//     }
//   }, [location.state]);

//   const updateField = (event) => {
//     const { name, value, type, checked } = event.target;
//     setForm((previous) => ({
//       ...previous,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const submitInquiry = (event) => {
//     event.preventDefault();

//     if (!form.consent) return;

//     const subject = encodeURIComponent(
//       `Legal Inquiry - ${form.service}`
//     );

//     const body = encodeURIComponent(
//       `ONLINE LEGAL INQUIRY

// Name: ${form.name}
// Email: ${form.email}
// Country of residence: ${form.country}
// Legal jurisdiction: ${form.jurisdiction}
// Service required: ${form.service}
// Urgency: ${form.urgency}

// Matter details:
// ${form.message}

// I understand that submitting this inquiry does not create a lawyer-client relationship.`
//     );

//     setSubmitted(true);

//     window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
//   };

//   return (
//     <>
//       <PageMeta
//         title="Contact & Online Legal Inquiry | Bismillah Technologies"
//         description="Submit an online legal inquiry for Pakistani law, property, family, criminal and international legal matters."
//       />

//       <PageHero
//         eyebrow="ONLINE LEGAL INQUIRY"
//         title="Tell us about your legal matter."
//         intro="Share the country, jurisdiction and type of legal assistance you are seeking. Please avoid sending confidential documents or sensitive personal information in your first inquiry."
//       />

//       <section className="section container">
//         <div className="contact-grid">
//           <div className="contact-info">
//             <span className="eyebrow">GET IN TOUCH</span>
//             <h2>Start with the right information.</h2>
//             <p>
//               Every legal matter is different. Providing the relevant country
//               and a short summary helps identify the appropriate next step.
//             </p>

//             <div className="contact-detail">
//               <span>Email inquiries</span>
//               <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
//             </div>

//             <div className="contact-detail">
//               <span>Online platform</span>
//               <a href="https://bismillahtechnologies.com">
//                 bismillahtechnologies.com
//               </a>
//             </div>

//             <div className="contact-detail">
//               <span>Service approach</span>
//               <p>
//                 Online inquiries, jurisdiction assessment and coordination
//                 with appropriately authorized legal professionals.
//               </p>
//             </div>

//             <div className="contact-note">
//               <span>ⓘ</span>
//               <p>
//                 For urgent legal deadlines, detention or immediate danger,
//                 contact a qualified local advocate or emergency authority
//                 directly.
//               </p>
//             </div>
//           </div>

//           <div className="contact-form-card">
//             <h2>Legal inquiry form</h2>
//             <p>
//               Your email application will open with your inquiry details.
//               This website does not transmit or store this form on a server.
//             </p>

//             <form onSubmit={submitInquiry}>
//               <div className="form-row">
//                 <label>
//                   Full name *
//                   <input
//                     name="name"
//                     value={form.name}
//                     onChange={updateField}
//                     required
//                     maxLength={100}
//                     placeholder="Your full name"
//                   />
//                 </label>

//                 <label>
//                   Email address *
//                   <input
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={updateField}
//                     required
//                     maxLength={200}
//                     placeholder="you@example.com"
//                   />
//                 </label>
//               </div>

//               <div className="form-row">
//                 <label>
//                   Country of residence *
//                   <input
//                     name="country"
//                     value={form.country}
//                     onChange={updateField}
//                     required
//                     maxLength={100}
//                     placeholder="e.g. United Kingdom"
//                   />
//                 </label>

//                 <label>
//                   Legal jurisdiction *
//                   <select
//                     name="jurisdiction"
//                     value={form.jurisdiction}
//                     onChange={updateField}
//                     required
//                   >
//                     <option>Pakistan</option>
//                     <option>United Kingdom</option>
//                     <option>United States</option>
//                     <option>United Arab Emirates</option>
//                     <option>Saudi Arabia</option>
//                     <option>Canada</option>
//                     <option>Australia</option>
//                     <option>European Union country</option>
//                     <option>Other / Multiple jurisdictions</option>
//                   </select>
//                 </label>
//               </div>

//               <label>
//                 Legal service required *
//                 <select
//                   name="service"
//                   value={form.service}
//                   onChange={updateField}
//                   required
//                 >
//                   {practiceAreas.map((service) => (
//                     <option key={service.number} value={service.title}>
//                       {service.title}
//                     </option>
//                   ))}
//                   <option value="Criminal Law Inquiry">
//                     Criminal Law Inquiry
//                   </option>
//                   <option value="Other Legal Inquiry">
//                     Other Legal Inquiry
//                   </option>
//                 </select>
//               </label>

//               <label>
//                 Urgency
//                 <select
//                   name="urgency"
//                   value={form.urgency}
//                   onChange={updateField}
//                 >
//                   <option>General inquiry</option>
//                   <option>Time-sensitive matter</option>
//                   <option>Upcoming court date</option>
//                   <option>Urgent - immediate professional contact needed</option>
//                 </select>
//               </label>

//               <label>
//                 Brief description of your matter *
//                 <textarea
//                   name="message"
//                   value={form.message}
//                   onChange={updateField}
//                   required
//                   minLength={20}
//                   maxLength={4000}
//                   rows={6}
//                   placeholder="Explain the general nature of your legal matter, relevant country and any important dates. Do not include passwords, identity numbers or confidential documents."
//                 />
//               </label>

//               <label className="consent-label">
//                 <input
//                   type="checkbox"
//                   name="consent"
//                   checked={form.consent}
//                   onChange={updateField}
//                   required
//                 />
//                 <span>
//                   I understand that this inquiry does not create a
//                   lawyer-client relationship and that my email application
//                   will be used to send these details.
//                 </span>
//               </label>

//               <button className="button submit-button" type="submit">
//                 Prepare Legal Inquiry Email <span>↗</span>
//               </button>

//               {submitted && (
//                 <p className="form-success" role="status">
//                   Your email application should open. If it does not, contact
//                   us directly at {EMAIL}.
//                 </p>
//               )}
//             </form>
//           </div>
//         </div>

//         <LegalDisclaimer />
//       </section>
//     </>
//   );
// }

// function PrivacyPage() {
//   return (
//     <>
//       <PageMeta
//         title="Privacy Policy | Bismillah Technologies"
//         description="Privacy information for visitors submitting legal inquiries to Bismillah Technologies."
//       />

//       <PageHero
//         eyebrow="WEBSITE POLICIES"
//         title="Privacy Policy"
//         intro="Information about the handling of information when you visit this website or prepare an online legal inquiry."
//       />

//       <section className="section container">
//         <div className="prose">
//           <p><strong>Last updated: December 2026</strong></p>

//           <h2>1. Website inquiries</h2>
//           <p>
//             The contact form on this website prepares an email using your
//             device's email application. The form does not itself transmit
//             information to a website database.
//           </p>

//           <h2>2. Information you choose to provide</h2>
//           <p>
//             If you send an email, we may receive your name, email address,
//             country, jurisdiction and the details you choose to include. This
//             information may be used to respond to your inquiry and coordinate
//             an appropriate next step.
//           </p>

//           <h2>3. Confidential information</h2>
//           <p>
//             Please do not send passwords, identity numbers, payment details,
//             confidential evidence or sensitive legal documents in an initial
//             inquiry. Secure document-sharing arrangements should be agreed
//             separately where appropriate.
//           </p>

//           <h2>4. Third-party services</h2>
//           <p>
//             Website hosting, email providers and security services may process
//             technical information under their own policies. Actual analytics,
//             cookies and advertising technologies should be disclosed here
//             if enabled on the production website.
//           </p>

//           <h2>5. Retention and security</h2>
//           <p>
//             Email communications may remain in the relevant email accounts.
//             Appropriate access controls and retention practices should be
//             maintained by the responsible account holders.
//           </p>

//           <h2>6. Professional legal relationships</h2>
//           <p>
//             Sending an inquiry does not create a lawyer-client relationship.
//             Any legal professional receiving information will be responsible
//             for explaining their engagement terms and applicable professional
//             confidentiality obligations.
//           </p>

//           <h2>7. Contact</h2>
//           <p>
//             Privacy inquiries can be sent to{" "}
//             <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
//           </p>
//         </div>
//       </section>
//     </>
//   );
// }

// function TermsPage() {
//   return (
//     <>
//       <PageMeta
//         title="Terms & Conditions | Bismillah Technologies"
//         description="Terms for using the Bismillah Technologies online legal inquiry platform."
//       />

//       <PageHero
//         eyebrow="WEBSITE POLICIES"
//         title="Terms & Conditions"
//         intro="Please read these terms before using this online legal inquiry platform."
//       />

//       <section className="section container">
//         <div className="prose">
//           <h2>1. Nature of the platform</h2>
//           <p>
//             Bismillah Technologies provides an online inquiry and
//             coordination platform. The website itself does not claim to be a
//             law firm, legal regulator or court.
//           </p>

//           <h2>2. No automatic legal advice</h2>
//           <p>
//             Website content is general information only. It is not a legal
//             opinion or a substitute for advice from a qualified professional
//             who has reviewed the facts and applicable law.
//           </p>

//           <h2>3. Professional authorization</h2>
//           <p>
//             Legal advice, drafting and representation must be undertaken by
//             professionals appropriately qualified and authorized in the
//             relevant jurisdiction. Foreign court representation is subject
//             to local authorization requirements.
//           </p>

//           <h2>4. No guarantee of acceptance or outcome</h2>
//           <p>
//             Submitting an inquiry does not guarantee acceptance, a particular
//             response time, a court appearance or a successful outcome.
//             Professional availability and case suitability must be confirmed.
//           </p>

//           <h2>5. No lawyer-client relationship</h2>
//           <p>
//             A lawyer-client relationship is not created merely by visiting
//             this website, submitting a form or sending an email. Any such
//             relationship requires a separate agreement with the relevant
//             legal professional.
//           </p>

//           <h2>6. Urgent matters</h2>
//           <p>
//             Users facing detention, immediate danger or urgent court deadlines
//             should contact an appropriately qualified local professional or
//             relevant emergency authority directly.
//           </p>

//           <h2>7. External links and changes</h2>
//           <p>
//             External services are governed by their own terms. Website
//             content and these terms may be updated as the platform evolves.
//           </p>

//           <h2>8. Contact</h2>
//           <p>
//             Questions about these terms can be sent to{" "}
//             <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
//           </p>
//         </div>
//       </section>
//     </>
//   );
// }

// function NotFound() {
//   return (
//     <>
//       <PageMeta
//         title="Page Not Found | Bismillah Technologies"
//         description="The requested page could not be found."
//       />
//       <section className="not-found container">
//         <span className="eyebrow">404 — PAGE NOT FOUND</span>
//         <h1>Let's get you back on track.</h1>
//         <p>The page you are looking for may have moved or no longer exists.</p>
//         <Link to="/" className="button">Back to Home ↗</Link>
//       </section>
//     </>
//   );
// }

// function Footer() {
//   return (
//     <footer className="site-footer">
//       <div className="container footer-grid">
//         <div>
//           <Link to="/" className="brand footer-brand">
//             <span className="brand-mark">B</span>
//             <span className="brand-copy">
//               <strong>BISMILLAH</strong>
//               <small>LEGAL SERVICES PLATFORM</small>
//             </span>
//           </Link>

//           <p className="footer-copy">
//             An online starting point for legal inquiries involving Pakistan
//             and international jurisdictions, with professional coordination
//             subject to applicable authorization requirements.
//           </p>
//         </div>

//         <div>
//           <h3>Explore</h3>
//           <Link to="/">Home</Link>
//           <Link to="/services">Legal Services</Link>
//           <Link to="/criminal-law">Criminal Law</Link>
//           <Link to="/about">About Us</Link>
//           <Link to="/contact">Contact</Link>
//         </div>

//         <div>
//           <h3>Information</h3>
//           <Link to="/privacy-policy">Privacy Policy</Link>
//           <Link to="/terms">Terms & Conditions</Link>
//           <a href={`mailto:${EMAIL}`}>Email Us</a>
//         </div>
//       </div>

//       <div className="container footer-disclaimer">
//         Legal advice and representation are provided only by appropriately
//         authorized professionals under separate engagement. No legal outcome
//         is guaranteed.
//       </div>

//       <div className="container footer-bottom">
//         <span>
//           © {new Date().getFullYear()} Bismillah Technologies. All rights
//           reserved.
//         </span>
//         <span>Online Legal Inquiry & Coordination</span>
//       </div>
//     </footer>
//   );
// }

// function AppContent() {
//   return (
//     <>
//       <ScrollToTop />
//       <Header />

//       <AnimatePresence mode="wait">
//         <Routes>
//           <Route path="/ai-beauty-terms-and-conditions" element={<AiBeautyCameraTerms />} />
//           <Route path="/" element={<HomePage />} />
//           <Route path="/services" element={<ServicesPage />} />
//           <Route path="/criminal-law" element={<CriminalLawPage />} />
//           <Route path="/about" element={<AboutPage />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/privacy-policy" element={<PrivacyPage />} />
//           <Route path="/terms" element={<TermsPage />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </AnimatePresence>

//       <Footer />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <HelmetProvider>
//       <BrowserRouter>
//         <AppContent />
//       </BrowserRouter>
//     </HelmetProvider>
//   );
// }




// gfghhggh
