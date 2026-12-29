
import React from "react";
import { Helmet } from "react-helmet-async";

const WHATSAPP = "923045151363";

const countries = [
  { name: "United Arab Emirates", short: "UAE", flag: "🇦🇪", highlight: true },
  { name: "Saudi Arabia", short: "KSA", flag: "🇸🇦" },
  { name: "United Kingdom", short: "UK", flag: "🇬🇧" },
  { name: "United States", short: "USA", flag: "🇺🇸" },
  { name: "Canada", short: "Canada", flag: "🇨🇦" },
  { name: "Australia", short: "Australia", flag: "🇦🇺" },
  { name: "Germany", short: "Germany", flag: "🇩🇪" },
  { name: "France", short: "France", flag: "🇫🇷" },
  { name: "Italy", short: "Italy", flag: "🇮🇹" },
  { name: "Spain", short: "Spain", flag: "🇪🇸" },
  { name: "Portugal", short: "Portugal", flag: "🇵🇹" },
  { name: "Netherlands", short: "Netherlands", flag: "🇳🇱" },
  { name: "Sweden", short: "Sweden", flag: "🇸🇪" },
  { name: "Norway", short: "Norway", flag: "🇳🇴" },
  { name: "Switzerland", short: "Switzerland", flag: "🇨🇭" },
  { name: "Turkey", short: "Turkey", flag: "🇹🇷" },
  { name: "Malaysia", short: "Malaysia", flag: "🇲🇾" },
  { name: "Thailand", short: "Thailand", flag: "🇹🇭" },
  { name: "Japan", short: "Japan", flag: "🇯🇵" },
  { name: "South Korea", short: "South Korea", flag: "🇰🇷" },
  { name: "Qatar", short: "Qatar", flag: "🇶🇦" },
  { name: "Oman", short: "Oman", flag: "🇴🇲" },
  { name: "Kuwait", short: "Kuwait", flag: "🇰🇼" },
  { name: "Bahrain", short: "Bahrain", flag: "🇧🇭" },
  { name: "New Zealand", short: "New Zealand", flag: "🇳🇿" },
  { name: "Azerbaijan", short: "Azerbaijan", flag: "🇦🇿" },
  { name: "Other Countries", short: "Worldwide", flag: "🌍" },
];

const visaServices = [
  {
    icon: "✈️",
    title: "Visit & Tourist Visa",
    text: "Travel abroad for holidays, tourism, sightseeing, personal visits and exploring new destinations.",
  },
  {
    icon: "💼",
    title: "Work & Employment Visa",
    text: "Guidance for employment visa pathways, employer-sponsored applications and overseas job-related documentation.",
  },
  {
    icon: "🎓",
    title: "Student Visa",
    text: "Study abroad guidance, university admission documentation and student visa application support.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family & Spouse Visa",
    text: "Family visits, spouse applications, dependent visas and eligible family reunification pathways.",
  },
  {
    icon: "🏢",
    title: "Business Visa",
    text: "Business travel, meetings, conferences, trade visits and eligible business-related visa applications.",
  },
  {
    icon: "🌍",
    title: "Immigration & PR",
    text: "Explore eligible skilled immigration, permanent residency and long-term settlement pathways.",
  },
  {
    icon: "🏥",
    title: "Medical Visa",
    text: "Travel documentation guidance for eligible applicants seeking medical treatment abroad.",
  },
  {
    icon: "🛫",
    title: "Transit Visa",
    text: "Guidance for transit requirements when travelling through international airports and destinations.",
  },
  {
    icon: "🔄",
    title: "Visa Extension & Renewal",
    text: "Information and assistance for eligible visa extensions, renewals and change-of-status applications.",
  },
  {
    icon: "📑",
    title: "Visa Documentation",
    text: "Application forms, document checklists, cover letters, appointment guidance and file preparation.",
  },
  {
    icon: "🏅",
    title: "Skilled & Professional Visa",
    text: "Explore professional, skilled-worker and eligible talent-based international opportunities.",
  },
  {
    icon: "👔",
    title: "Overseas Job Guidance",
    text: "Guidance for overseas employment opportunities and verification of recruitment pathways.",
  },
];

const uaeServices = [
  "Dubai Visit Visa",
  "UAE Tourist Visa",
  "30 / 60 Day Visa Options",
  "UAE Family Visit Visa",
  "UAE Business Visa",
  "UAE Employment Visa Guidance",
  "UAE Residence Visa Guidance",
  "UAE Transit Visa",
  "UAE Visa Renewal Guidance",
  "UAE Document Assistance",
];

const schengenCountries = [
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Switzerland",
  "Portugal",
  "Greece",
  "Austria",
  "Belgium",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Poland",
  "Other Schengen Destinations",
];

const steps = [
  {
    number: "01",
    title: "Choose Your Destination",
    text: "Tell us which country you want to visit, work, study or settle in.",
  },
  {
    number: "02",
    title: "Select Visa Category",
    text: "Share your travel purpose, personal profile and preferred visa type.",
  },
  {
    number: "03",
    title: "Profile & Document Review",
    text: "Discuss eligibility, official requirements, documents, fees and expected timelines.",
  },
  {
    number: "04",
    title: "Application Assistance",
    text: "Get guidance with the applicable application process and follow-up requirements.",
  },
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function visaMessage(country = "", visaType = "") {
  return whatsappLink(
    `Assalam-o-Alaikum! I am interested in ${visaType || "visa consultancy"} for ${country || "an international destination"}. I am based in Pakistan. Please guide me about eligibility, official requirements, documents, fees and application process.`
  );
}

const css = {
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#172033",
    background: "#fff",
    lineHeight: 1.65,
  },
  container: {
    width: "min(1160px, 92%)",
    margin: "auto",
  },
  hero: {
    background:
      "linear-gradient(115deg, rgba(5,15,35,.96), rgba(10,45,75,.88)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600') center/cover",
    color: "#fff",
    padding: "105px 0",
    textAlign: "center",
  },
  eyebrow: {
    color: "#eab84d",
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: "clamp(35px, 6vw, 61px)",
    lineHeight: 1.12,
    maxWidth: 900,
    margin: "18px auto",
  },
  heroText: {
    maxWidth: 760,
    margin: "0 auto 28px",
    color: "#dce6f2",
    fontSize: 17,
  },
  button: {
    display: "inline-block",
    padding: "13px 23px",
    borderRadius: 7,
    background: "#eab84d",
    color: "#142238",
    textDecoration: "none",
    fontWeight: 800,
    margin: 5,
  },
  outlineButton: {
    display: "inline-block",
    padding: "12px 22px",
    borderRadius: 7,
    border: "1px solid #fff",
    color: "#fff",
    textDecoration: "none",
    fontWeight: 700,
    margin: 5,
  },
  section: {
    padding: "75px 0",
  },
  darkSection: {
    padding: "75px 0",
    background: "#101c2d",
    color: "#fff",
  },
  heading: {
    fontSize: "clamp(27px, 4vw, 39px)",
    lineHeight: 1.2,
    margin: "10px 0",
  },
  center: {
    textAlign: "center",
    marginBottom: 38,
  },
  muted: {
    color: "#64748b",
    maxWidth: 750,
    margin: "0 auto",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff",
    color: "#172033",
    border: "1px solid #e5eaf1",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 5px 20px rgba(15,23,42,.05)",
  },
  icon: {
    fontSize: 34,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 19,
    margin: "0 0 10px",
  },
  description: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 15,
  },
  tagGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 11,
    marginTop: 25,
  },
  tag: {
    background: "#f1f5f9",
    color: "#24334a",
    padding: "10px 16px",
    borderRadius: 7,
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
  },
  uaeBox: {
    background: "linear-gradient(135deg, #10243b, #1b3e56)",
    color: "#fff",
    borderRadius: 16,
    padding: "35px",
    border: "1px solid #314a61",
  },
  step: {
    background: "#fff",
    border: "1px solid #e5eaf1",
    padding: 23,
    borderRadius: 10,
  },
  stepNumber: {
    fontSize: 27,
    fontWeight: 800,
    color: "#d69c2e",
  },
  cta: {
    background: "#f3f6fa",
    textAlign: "center",
    padding: "70px 0",
  },
};

function Heading({ eyebrow, title, description, light = false }) {
  return (
    <div style={css.center}>
      <div style={css.eyebrow}>{eyebrow}</div>
      <h2 style={{ ...css.heading, color: light ? "#fff" : "#172033" }}>
        {title}
      </h2>
      <p style={{ ...css.muted, color: light ? "#cbd5e1" : "#64748b" }}>
        {description}
      </p>
    </div>
  );
}

function VisaCard({ item }) {
  return (
    <article style={css.card}>
      <div style={css.icon}>{item.icon}</div>
      <h3 style={css.cardTitle}>{item.title}</h3>
      <p style={css.description}>{item.text}</p>
      <a
        href={visaMessage("", item.title)}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...css.button, margin: 0, fontSize: 13 }}
      >
        Get Consultation
      </a>
    </article>
  );
}

function CountryCard({ country }) {
  return (
    <a
      href={visaMessage(country.name)}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        ...css.card,
        textAlign: "center",
        padding: 18,
        textDecoration: "none",
        border: country.highlight ? "2px solid #d9a437" : "1px solid #e5eaf1",
      }}
    >
      <div style={{ fontSize: 34 }}>{country.flag}</div>
      <div style={{ fontWeight: 700, color: "#172033", marginTop: 7 }}>
        {country.name}
      </div>
      {country.highlight && (
        <div style={{ ...css.eyebrow, marginTop: 5 }}>Featured Destination</div>
      )}
    </a>
  );
}

export default function VisaServices() {
  return (
    <div style={css.page}>
      <Helmet>
        <title>
          Global Visa & Immigration Consultancy | UAE, Dubai & Worldwide |
          Bismillah Technology
        </title>
        <meta
          name="description"
          content="Explore UAE Dubai visas and worldwide visit, tourist, work, employment, student, family, business and immigration visa consultancy services from Pakistan."
        />
        <meta
          name="keywords"
          content="UAE visa Pakistan, Dubai visit visa, worldwide visa consultant, Rawalpindi visa agent, Islamabad visa consultancy, work visa, study visa, visit visa, immigration consultancy"
        />
        <link
          rel="canonical"
          href="https://bismillahtechnologies.com/visa-services"
        />
      </Helmet>

      {/* HERO */}
      <section style={css.hero}>
        <div style={css.container}>
          <div style={css.eyebrow}>Bismillah Technology · Global Visa Services</div>
          <h1 style={css.heroTitle}>
            Your Gateway to UAE & Worldwide Visa Opportunities
          </h1>
          <p style={css.heroText}>
            Planning to visit Dubai, work abroad, study internationally,
            reunite with family or explore immigration opportunities?
            Get guidance for different visa categories and destinations
            around the world.
          </p>

          <a
            href={visaMessage("United Arab Emirates")}
            target="_blank"
            rel="noopener noreferrer"
            style={css.button}
          >
            UAE / Dubai Visa
          </a>

          <a
            href={visaMessage("Worldwide")}
            target="_blank"
            rel="noopener noreferrer"
            style={css.outlineButton}
          >
            Worldwide Visa Consultation
          </a>
        </div>
      </section>

      {/* UAE FEATURE */}
      <section style={css.section}>
        <div style={css.container}>
          <div style={css.uaeBox}>
            <div style={css.eyebrow}>Special Destination · 🇦🇪 UAE</div>
            <h2 style={{ ...css.heading, color: "#fff" }}>
              UAE & Dubai Visa Assistance
            </h2>
            <p style={{ color: "#d5dfeb", maxWidth: 780 }}>
              Looking for a Dubai or UAE visa from Pakistan? Explore available
              visit, tourist, family, business and other eligible visa
              pathways. Requirements depend on your nationality, purpose
              of travel and current UAE immigration rules.
            </p>

            <div style={css.tagGrid}>
              {uaeServices.map((service) => (
                <a
                  key={service}
                  href={visaMessage("United Arab Emirates", service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...css.tag,
                    background: "#fff",
                  }}
                >
                  {service}
                </a>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 25 }}>
              <a
                href={visaMessage("United Arab Emirates", "UAE / Dubai Visa")}
                target="_blank"
                rel="noopener noreferrer"
                style={css.button}
              >
                Ask About UAE Visa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VISA TYPES */}
      <section style={{ ...css.section, background: "#f7f9fc" }}>
        <div style={css.container}>
          <Heading
            eyebrow="Our Consultancy Services"
            title="Visa Services for Every Travel Purpose"
            description="Choose your visa category and discuss the right application pathway for your destination."
          />

          <div style={css.grid}>
            {visaServices.map((item) => (
              <VisaCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <section style={css.section}>
        <div style={css.container}>
          <Heading
            eyebrow="Global Destinations"
            title="Explore Visa Options Around the World"
            description="From the Middle East to Europe, North America, Asia and beyond, ask about the visa requirements for your preferred country."
          />

          <div style={css.grid}>
            {countries.map((country) => (
              <CountryCard key={country.short} country={country} />
            ))}
          </div>
        </div>
      </section>

      {/* SCHENGEN */}
      <section style={css.darkSection}>
        <div style={css.container}>
          <Heading
            eyebrow="European Travel"
            title="Schengen & European Visa Guidance"
            description="Planning a trip to Europe? Explore eligible short-stay Schengen visa requirements and documentation."
            light
          />

          <div style={css.tagGrid}>
            {schengenCountries.map((country) => (
              <a
                key={country}
                href={visaMessage(country, "Schengen / Visit Visa")}
                target="_blank"
                rel="noopener noreferrer"
                style={css.tag}
              >
                {country}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ ...css.section, background: "#f7f9fc" }}>
        <div style={css.container}>
          <Heading
            eyebrow="How It Works"
            title="A Simple Visa Consultation Process"
            description="Start with your destination and travel purpose. Our team can guide you through the relevant requirements and application steps."
          />

          <div style={css.grid}>
            {steps.map((step) => (
              <div key={step.number} style={css.step}>
                <div style={css.stepNumber}>{step.number}</div>
                <h3>{step.title}</h3>
                <p style={css.description}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RAWALPINDI */}
      <section style={css.section}>
        <div style={css.container}>
          <Heading
            eyebrow="Based in Pakistan"
            title="Visa Consultation from Rawalpindi & Islamabad"
            description="Contact us from Rawalpindi, Islamabad or anywhere in Pakistan. Discuss your destination, travel purpose and visa requirements online."
          />

          <div style={css.grid}>
            {[
              {
                title: "Rawalpindi",
                text: "Visa consultation and application guidance for applicants in Rawalpindi.",
              },
              {
                title: "Islamabad",
                text: "Support and guidance for applicants in Islamabad and surrounding areas.",
              },
              {
                title: "All Pakistan",
                text: "Online inquiries and consultation for applicants from other cities across Pakistan.",
              },
            ].map((item) => (
              <div key={item.title} style={css.card}>
                <h3>{item.title}</h3>
                <p style={css.description}>{item.text}</p>
                <a
                  href={visaMessage("Worldwide")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={css.button}
                >
                  Contact Us
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT NOTICE */}
      <section style={{ padding: "30px 0", background: "#fff8e8" }}>
        <div style={css.container}>
          <h3 style={{ marginTop: 0 }}>Important Visa Information</h3>
          <p style={{ color: "#66532e", fontSize: 14 }}>
            Visa approval is always subject to the relevant embassy,
            consulate or immigration authority. No consultant can guarantee
            visa approval. Visa availability, eligibility, fees and processing
            times vary by country and application category. Work and employment
            visas must follow genuine employer sponsorship and applicable
            government procedures. Always verify the employer, recruitment
            authorization, official fees and application documents before
            making payments.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section style={css.cta}>
        <div style={css.container}>
          <div style={css.eyebrow}>Start Your International Journey</div>
          <h2 style={css.heading}>
            Which Country Do You Want to Visit?
          </h2>
          <p style={{ ...css.muted, marginBottom: 25 }}>
            Tell us your destination, visa type and travel purpose.
            Contact Bismillah Technology for an initial consultation.
          </p>

          <a
            href={visaMessage("Worldwide", "Visa Consultation")}
            target="_blank"
            rel="noopener noreferrer"
            style={css.button}
          >
            Contact on WhatsApp
          </a>

          <p style={{ color: "#64748b", marginTop: 22 }}>
            Bismillah Technology
            <br />
            Global Visa & Immigration Consultancy
            <br />
            Rawalpindi & Islamabad, Pakistan
            <br />
            WhatsApp: +92 304 5151363
            <br />
            bismillahtechnologies.com
          </p>
        </div>
      </section>
    </div>
  );
}
