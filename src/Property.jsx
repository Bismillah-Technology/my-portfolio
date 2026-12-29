
import React from "react";
import { Helmet } from "react-helmet-async";

const WHATSAPP = "923045151363";

const propertyTypes = [
  {
    name: "Residential Plots",
    description:
      "Buy or sell residential plots in different sizes and locations according to your budget.",
    icon: "🏡",
  },
  {
    name: "Commercial Plots",
    description:
      "Explore commercial plots for shops, offices, plazas and investment opportunities.",
    icon: "🏢",
  },
  {
    name: "Houses & Homes",
    description:
      "Find houses for sale or rent in Rawalpindi, Islamabad and surrounding societies.",
    icon: "🏠",
  },
  {
    name: "Apartments & Flats",
    description:
      "Explore apartments and flats for residential living or investment.",
    icon: "🏬",
  },
  {
    name: "Shops & Offices",
    description:
      "Find commercial shops, offices and business spaces for rent or purchase.",
    icon: "🏪",
  },
  {
    name: "Agricultural Land",
    description:
      "Inquire about agricultural land, farmhouses and larger land opportunities.",
    icon: "🌳",
  },
];

const societies = [
  "Bahria Town Rawalpindi",
  "Bahria Town Islamabad",
  "DHA Islamabad",
  "DHA Rawalpindi",
  "DHA Valley",
  "DHA Phase 1",
  "DHA Phase 2",
  "DHA Phase 3",
  "DHA Phase 4",
  "DHA Phase 5",
  "DHA Phase 6",
  "DHA Phase 7",
  "DHA Phase 8",
  "Gulberg Greens Islamabad",
  "Gulberg Residencia",
  "Blue World City",
  "Capital Smart City",
  "Park View City",
  "Top City-1",
  "Faisal Town",
  "Faisal Hills",
  "MPCHS",
  "B-17 Multi Gardens",
  "G-13 Islamabad",
  "G-14 Islamabad",
  "I-14 Islamabad",
  "PWD Housing Society",
  "Soan Garden",
  "Media Town",
  "Pakistan Town",
  "Naval Anchorage",
  "Airport Housing Society",
  "Adyala Road Societies",
  "Other Locations",
];

const plotSizes = [
  "3 Marla",
  "5 Marla",
  "7 Marla",
  "8 Marla",
  "10 Marla",
  "1 Kanal",
  "2 Kanal",
  "Commercial Plot",
  "Other Size",
];

function propertyMessage(action = "buy", type = "", location = "") {
  const actionText = {
    buy: "buy",
    sell: "sell",
    rent: "rent",
    invest: "invest in",
  };

  const message =
    `Assalam-o-Alaikum! I want to ${actionText[action] || "buy"} a property in Pakistan.\n\n` +
    `Property Type: ${type || "Any suitable property"}\n` +
    `Preferred Location: ${location || "Rawalpindi / Islamabad"}\n` +
    `Please share available options, prices and details.`;

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export default function Property() {
  const styles = {
    page: {
      fontFamily: "inherit",
      color: "#172033",
      background: "#ffffff",
      overflow: "hidden",
    },
    container: {
      width: "min(1180px, 92%)",
      margin: "0 auto",
    },
    hero: {
      background:
        "linear-gradient(120deg, rgba(8,18,38,.94), rgba(13,63,91,.88)), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800') center/cover",
      color: "#fff",
      padding: "100px 20px",
      textAlign: "center",
    },
    eyebrow: {
      color: "#67e8f9",
      fontSize: 13,
      fontWeight: 800,
      letterSpacing: 3,
      textTransform: "uppercase",
    },
    heroTitle: {
      fontSize: "clamp(34px, 6vw, 62px)",
      lineHeight: 1.12,
      fontWeight: 900,
      margin: "18px auto",
      maxWidth: 950,
    },
    heroText: {
      maxWidth: 760,
      margin: "0 auto",
      color: "#e2e8f0",
      fontSize: 17,
      lineHeight: 1.8,
    },
    button: {
      display: "inline-block",
      background: "#16a34a",
      color: "#fff",
      padding: "15px 27px",
      borderRadius: 8,
      textDecoration: "none",
      fontWeight: 800,
      marginTop: 25,
    },
    section: {
      padding: "75px 0",
    },
    heading: {
      textAlign: "center",
      fontSize: "clamp(27px, 4vw, 40px)",
      fontWeight: 900,
      margin: "0 0 14px",
      color: "#101828",
    },
    subtitle: {
      textAlign: "center",
      color: "#64748b",
      maxWidth: 790,
      margin: "0 auto 38px",
      lineHeight: 1.8,
      fontSize: 16,
    },
    grid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(min(100%, 245px), 1fr))",
      gap: 22,
    },
    card: {
      border: "1px solid #e5e7eb",
      borderRadius: 13,
      overflow: "hidden",
      background: "#fff",
      boxShadow: "0 5px 22px rgba(15,23,42,.06)",
      display: "flex",
      flexDirection: "column",
    },
    image: {
      width: "100%",
      height: 200,
      objectFit: "cover",
      display: "block",
      background: "#f1f5f9",
    },
    cardBody: {
      padding: 20,
      display: "flex",
      flexDirection: "column",
      flex: 1,
    },
    cardTitle: {
      fontSize: 20,
      fontWeight: 850,
      margin: "9px 0",
      color: "#111827",
    },
    description: {
      color: "#64748b",
      fontSize: 14,
      lineHeight: 1.7,
      flex: 1,
    },
    cardButton: {
      display: "block",
      textAlign: "center",
      background: "#0f172a",
      color: "#fff",
      padding: 12,
      borderRadius: 7,
      textDecoration: "none",
      fontWeight: 750,
      marginTop: 18,
    },
    categoryBox: {
      background: "#f8fafc",
      border: "1px solid #e2e8f0",
      padding: "17px 20px",
      borderRadius: 9,
      textAlign: "center",
      fontWeight: 750,
      color: "#334155",
    },
    contact: {
      background: "#0b172a",
      color: "#fff",
      padding: "75px 20px",
      textAlign: "center",
    },
    societyBox: {
      background: "#fff",
      border: "1px solid #e2e8f0",
      padding: "13px 16px",
      borderRadius: 8,
      color: "#334155",
      fontWeight: 650,
      textAlign: "center",
    },
  };

  const types = [
    {
      title: "Residential Plots",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
      description:
        "Looking for a residential plot? Tell us your preferred society, plot size and budget.",
    },
    {
      title: "Commercial Property",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900",
      description:
        "Explore commercial plots, shops, offices and investment properties.",
    },
    {
      title: "Houses for Sale",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
      description:
        "Find houses in different sizes, locations and price ranges.",
    },
    {
      title: "Houses for Rent",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      description:
        "Find rental homes for families, individuals and businesses.",
    },
    {
      title: "Apartments & Flats",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      description:
        "Explore apartments and flats for rent, sale or investment.",
    },
    {
      title: "Farmhouses & Land",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900",
      description:
        "Ask about farmhouses, agricultural land and larger property options.",
    },
  ];

  return (
    <main style={styles.page}>
      <Helmet>
        <title>
          Buy, Sell & Rent Property in Islamabad & Rawalpindi | Bismillah Technology
        </title>

        <meta
          name="description"
          content="Find residential and commercial plots, houses, apartments and rental properties in Bahria Town, DHA, Islamabad and Rawalpindi. Contact Bismillah Technology property advisors with your budget and preferred location."
        />

        <meta
          name="keywords"
          content="property advisor Islamabad, property dealer Rawalpindi, Bahria Town plots, DHA plots, buy property Islamabad, rent property Rawalpindi, plots for sale Pakistan, commercial property Islamabad"
        />
      </Helmet>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <div style={styles.eyebrow}>
            Bismillah Technology | Property Advisors
          </div>

          <h1 style={styles.heroTitle}>
            Find Your Perfect Property in Islamabad & Rawalpindi
          </h1>

          <p style={styles.heroText}>
            Looking for a plot, house, apartment or commercial property?
            We help you explore property options in Bahria Town, DHA,
            Islamabad, Rawalpindi and surrounding housing societies.
            Whether you want to buy, sell or rent, share your budget
            and preferred location with us.
          </p>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
          }}>
            <a
              href={propertyMessage("buy")}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.button}
            >
              Buy Property
            </a>

            <a
              href={propertyMessage("sell")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.button,
                background: "#0891b2",
              }}
            >
              Sell Property
            </a>

            <a
              href={propertyMessage("rent")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.button,
                background: "#7c3aed",
              }}
            >
              Rent Property
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.heading}>
            Property Solutions for Every Budget
          </h2>

          <p style={styles.subtitle}>
            From affordable plots to premium residential and commercial
            properties, tell us your required size, location and budget.
            We coordinate property inquiries through our local network
            and help you explore suitable options.
          </p>

          <div style={styles.grid}>
            {[
              ["Buy Property", "Find plots, houses and commercial properties for purchase."],
              ["Sell Property", "Offer your plot, house or commercial property for sale."],
              ["Rent Property", "Find rental homes, shops, offices and other spaces."],
              ["Investment Guidance", "Explore property opportunities according to your budget and goals."],
            ].map(([title, description]) => (
              <div key={title} style={styles.categoryBox}>
                <h3 style={{ margin: "0 0 8px", fontSize: 19 }}>
                  {title}
                </h3>
                <p style={{
                  margin: 0,
                  color: "#64748b",
                  lineHeight: 1.6,
                  fontWeight: 400,
                }}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section style={{ ...styles.section, background: "#f8fafc" }}>
        <div style={styles.container}>
          <h2 style={styles.heading}>
            Explore Property Types
          </h2>

          <p style={styles.subtitle}>
            Residential, commercial and investment property options.
            Contact us with your requirements to check current availability.
          </p>
<div style={styles.grid}>
  {propertyTypes.map((item) => (
    <article key={item.name} style={styles.card}>
      <div
        style={{
          padding: "25px 20px 0",
          fontSize: 42,
        }}
      >
        {item.icon}
      </div>

      <div style={styles.cardBody}>
        <h3 style={styles.cardTitle}>
          {item.name}
        </h3>

        <p style={styles.description}>
          {item.description}
        </p>

        <a
          href={propertyMessage("buy", item.name)}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.cardButton}
        >
          Explore Property
        </a>
      </div>
    </article>
  ))}
</div>
          <div style={styles.grid}>
            {types.map((item) => (
              <article key={item.title} style={styles.card}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={styles.image}
                  loading="lazy"
                />

                <div style={styles.cardBody}>
                  <h3 style={styles.cardTitle}>
                    {item.title}
                  </h3>

                  <p style={styles.description}>
                    {item.description}
                  </p>

                  <a
                    href={propertyMessage("buy", item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.cardButton}
                  >
                    Explore Property
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIETIES */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.heading}>
            Property in Bahria, DHA & Other Societies
          </h2>

          <p style={styles.subtitle}>
            Looking for a plot, house or commercial property in a specific
            society? Contact us with the society name and your required
            location. Availability and prices are confirmed individually.
          </p>

          <div style={styles.grid}>
            {societies.map((society) => (
              <a
                key={society}
                href={propertyMessage("buy", "Plot / Property", society)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...styles.societyBox,
                  textDecoration: "none",
                }}
              >
                {society}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PLOT SIZES */}
      <section style={{
        ...styles.section,
        background: "#f8fafc",
      }}>
        <div style={styles.container}>
          <h2 style={styles.heading}>
            Plots in All Sizes
          </h2>

          <p style={styles.subtitle}>
            Need a small plot or a large residential or commercial property?
            Tell us the size you need and your preferred society.
          </p>

          <div style={styles.grid}>
            {plotSizes.map((size) => (
              <a
                key={size}
                href={propertyMessage("buy", `${size} Plot`)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...styles.categoryBox,
                  textDecoration: "none",
                }}
              >
                {size}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.heading}>
            How Our Property Service Works
          </h2>

          <p style={styles.subtitle}>
            Share your requirements and let us help you explore suitable
            property options.
          </p>

          <div style={styles.grid}>
            {[
              ["01", "Share Your Budget", "Tell us your budget or expected selling price."],
              ["02", "Choose Location", "Share your preferred society, sector or area."],
              ["03", "Select Property", "Tell us the plot size and property type you need."],
              ["04", "Discuss Options", "We coordinate inquiries, availability and property details."],
            ].map(([number, title, description]) => (
              <div key={number} style={styles.categoryBox}>
                <div style={{
                  color: "#0891b2",
                  fontSize: 28,
                  fontWeight: 900,
                }}>
                  {number}
                </div>

                <h3 style={{
                  margin: "10px 0",
                  color: "#172033",
                }}>
                  {title}
                </h3>

                <p style={{
                  margin: 0,
                  color: "#64748b",
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section style={styles.contact}>
        <div style={styles.container}>
          <div style={styles.eyebrow}>
            Your Property. Your Budget. Our Assistance.
          </div>

          <h2 style={{
            ...styles.heading,
            color: "#fff",
            marginTop: 15,
          }}>
            Tell Us Your Budget & Preferred Location
          </h2>

          <p style={{
            ...styles.heroText,
            color: "#cbd5e1",
          }}>
            Whether you want to buy, sell or rent a plot, house, apartment
            or commercial property, contact Bismillah Technology.
            Share your budget, required size and preferred location.
            Our property network can help you explore suitable options
            in Rawalpindi, Islamabad, Bahria Town, DHA and nearby societies.
          </p>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
          }}>
            <a
              href={propertyMessage("buy")}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.button}
            >
              I Want to Buy
            </a>

            <a
              href={propertyMessage("sell")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.button,
                background: "#0891b2",
              }}
            >
              I Want to Sell
            </a>

            <a
              href={propertyMessage("rent")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.button,
                background: "#7c3aed",
              }}
            >
              I Need Property on Rent
            </a>
          </div>

          <div style={{
            marginTop: 30,
            color: "#cbd5e1",
            lineHeight: 2,
          }}>
            <p style={{ margin: 5 }}>
              <strong>Business:</strong> Bismillah Technology
            </p>

            <p style={{ margin: 5 }}>
              <strong>Service:</strong> Real Estate & Property Advisory
            </p>

            <p style={{ margin: 5 }}>
              <strong>Locations:</strong> Rawalpindi & Islamabad, Pakistan
            </p>

            <p style={{ margin: 5 }}>
              <strong>WhatsApp:</strong> +92 304 5151363
            </p>

            <p style={{ margin: 5 }}>
              <strong>Website:</strong> bismillahtechnologies.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
