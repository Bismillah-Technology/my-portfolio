
import React from "react";
import { Helmet } from "react-helmet-async";

const WHATSAPP = "923045151363";

const vehicles = [
  {
    title: "Cars for Rent",
    description:
      "Daily, weekly and monthly car rental options. Find a suitable car for family trips, business travel and personal use.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
    action: "rent",
    type: "Car",
  },
  {
    title: "Cars for Sale",
    description:
      "Explore new and used cars from different brands, models and price ranges. Buy or sell your car with our dealer network.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
    action: "buy",
    type: "Car",
  },
  {
    title: "Bikes for Rent",
    description:
      "Find motorcycles for daily or monthly rental. Contact us for available bikes, rental rates and conditions.",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900",
    action: "rent",
    type: "Motorcycle",
  },
  {
    title: "Bikes for Sale",
    description:
      "Buy or sell new and used motorcycles. Explore different brands, models and options according to your budget.",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900",
    action: "buy",
    type: "Motorcycle",
  },
];

const carBrands = [
  "Toyota",
  "Honda",
  "Suzuki",
  "KIA",
  "Hyundai",
  "MG",
  "Changan",
  "Nissan",
  "Mitsubishi",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Land Rover",
  "Other Brands",
];

const carModels = [
  "Toyota Corolla",
  "Toyota Yaris",
  "Toyota Fortuner",
  "Toyota Prado",
  "Toyota Land Cruiser",
  "Suzuki Alto",
  "Suzuki Cultus",
  "Suzuki Mehran",
  "Suzuki Wagon R",
  "Suzuki Swift",
  "Honda Civic",
  "Honda City",
  "KIA Sportage",
  "Hyundai Tucson",
  "MG HS",
  "Other Cars",
];

const bikeBrands = [
  "Honda",
  "Yamaha",
  "Suzuki",
  "United",
  "Road Prince",
  "Super Power",
  "Benelli",
  "Kawasaki",
  "BMW Motorrad",
  "Other Brands",
];

const bikeModels = [
  "Honda CD 70",
  "Honda CG 125",
  "Honda CB 150F",
  "Honda Pridor",
  "Yamaha YBR 125",
  "Yamaha YBR 125G",
  "Suzuki GS 150",
  "Suzuki GR 150",
  "United 70",
  "United 125",
  "Sports Bikes",
  "Electric Bikes",
  "Other Motorcycles",
];

const locations = [
  "Rawalpindi",
  "Islamabad",
  "Bahria Town",
  "DHA",
  "Other Areas",
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function inquiryMessage(action, vehicleType = "", model = "") {
  const messages = {
    rent: `Assalam-o-Alaikum! I am interested in renting a ${vehicleType || "vehicle"}${model ? ` (${model})` : ""}. Please share available options, rental rates and terms.`,
    buy: `Assalam-o-Alaikum! I want to buy a ${vehicleType || "vehicle"}${model ? ` (${model})` : ""}. Please share available new and used options, pictures and prices.`,
    sell: `Assalam-o-Alaikum! I want to sell my ${vehicleType || "car or motorcycle"}${model ? ` (${model})` : ""}. Please guide me about your purchasing process. I can share pictures, model, condition and expected price.`,
  };

  return whatsappLink(messages[action] || messages.buy);
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#172033",
    background: "#ffffff",
    lineHeight: 1.6,
  },
  container: {
    width: "min(1160px, 92%)",
    margin: "auto",
  },
  hero: {
    background:
      "linear-gradient(120deg, rgba(5,15,32,.96), rgba(15,48,75,.88)), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600') center/cover",
    color: "#fff",
    padding: "100px 0",
    textAlign: "center",
  },
  eyebrow: {
    color: "#f5b942",
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: "uppercase",
    fontSize: 13,
  },
  heroTitle: {
    fontSize: "clamp(34px, 6vw, 58px)",
    lineHeight: 1.15,
    margin: "18px auto",
    maxWidth: 850,
  },
  heroText: {
    maxWidth: 720,
    margin: "0 auto 28px",
    color: "#e2e8f0",
    fontSize: 17,
  },
  button: {
    display: "inline-block",
    padding: "13px 23px",
    borderRadius: 7,
    background: "#f5b942",
    color: "#172033",
    fontWeight: 700,
    textDecoration: "none",
    margin: 5,
  },
  outlineButton: {
    display: "inline-block",
    padding: "12px 22px",
    borderRadius: 7,
    border: "1px solid #ffffff",
    color: "#ffffff",
    fontWeight: 700,
    textDecoration: "none",
    margin: 5,
  },
  section: {
    padding: "70px 0",
  },
  sectionTitle: {
    fontSize: "clamp(27px, 4vw, 38px)",
    margin: "8px 0 12px",
    lineHeight: 1.2,
  },
  sectionText: {
    color: "#64748b",
    maxWidth: 700,
    margin: "0 auto",
  },
  center: {
    textAlign: "center",
    marginBottom: 35,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
    gap: 22,
  },
  card: {
    border: "1px solid #e5eaf1",
    borderRadius: 12,
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 5px 22px rgba(15,23,42,.06)",
  },
  cardImage: {
    width: "100%",
    height: 205,
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: 22,
  },
  cardTitle: {
    fontSize: 21,
    margin: "0 0 10px",
  },
  description: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 18,
  },
  darkSection: {
    background: "#101c2d",
    color: "#fff",
    padding: "70px 0",
  },
  tagGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 11,
    marginTop: 25,
  },
  tag: {
    padding: "10px 16px",
    background: "#f1f5f9",
    color: "#263449",
    borderRadius: 7,
    fontSize: 14,
    fontWeight: 600,
  },
  step: {
    padding: 22,
    border: "1px solid #e5eaf1",
    borderRadius: 10,
    background: "#fff",
  },
  stepNumber: {
    color: "#d99b20",
    fontSize: 27,
    fontWeight: 800,
  },
  footerCta: {
    background: "#f4f7fb",
    padding: "65px 0",
    textAlign: "center",
  },
};

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div style={styles.center}>
      <div style={styles.eyebrow}>{eyebrow}</div>
      <h2
        style={{
          ...styles.sectionTitle,
          color: light ? "#fff" : "#172033",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          ...styles.sectionText,
          color: light ? "#cbd5e1" : "#64748b",
        }}
      >
        {description}
      </p>
    </div>
  );
}

function VehicleCard({ vehicle }) {
  return (
    <article style={styles.card}>
      <img
        src={vehicle.image}
        alt={vehicle.title}
        style={styles.cardImage}
        loading="lazy"
      />
      <div style={styles.cardBody}>
        <h3 style={styles.cardTitle}>{vehicle.title}</h3>
        <p style={styles.description}>{vehicle.description}</p>

        <a
          href={inquiryMessage(vehicle.action, vehicle.type)}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.button}
        >
          Contact for {vehicle.action === "rent" ? "Rental" : "Purchase"}
        </a>

        <a
          href={inquiryMessage("sell", vehicle.type)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.button,
            background: "#172033",
            color: "#fff",
          }}
        >
          Sell Your {vehicle.type}
        </a>
      </div>
    </article>
  );
}

function BrandSection({ title, items }) {
  return (
    <div style={{ marginBottom: 35 }}>
      <h3 style={{ textAlign: "center", fontSize: 23 }}>{title}</h3>
      <div style={styles.tagGrid}>
        {items.map((item) => (
          <a
            key={item}
            href={inquiryMessage("buy", title, item)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.tag, textDecoration: "none" }}
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Cars() {
  return (
    <div style={styles.page}>
      <Helmet>
        <title>
          Car & Bike Rental, Buy and Sell in Pakistan | Bismillah Technology
        </title>
        <meta
          name="description"
          content="Rent, buy or sell new and used cars and motorcycles in Rawalpindi and Islamabad. Contact Bismillah Technology for vehicle rental and dealer network assistance."
        />
        <meta
          name="keywords"
          content="car rental Rawalpindi, car rental Islamabad, buy used cars Pakistan, sell car Pakistan, bike rental Islamabad, buy sell motorcycles Pakistan"
        />
        <link
          rel="canonical"
          href="https://bismillahtechnologies.com/cars"
        />
      </Helmet>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <div style={styles.eyebrow}>Bismillah Technology</div>
          <h1 style={styles.heroTitle}>
            Rent, Buy & Sell Cars and Motorcycles
          </h1>
          <p style={styles.heroText}>
            Looking for a car or bike on rent? Want to buy a new or used
            vehicle? Or planning to sell your own? Explore vehicle options
            through our dealer network in Rawalpindi, Islamabad and other
            locations.
          </p>

          <a
            href={inquiryMessage("rent")}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.button}
          >
            Rent a Vehicle
          </a>

          <a
            href={inquiryMessage("buy")}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.outlineButton}
          >
            Buy a Vehicle
          </a>

          <a
            href={inquiryMessage("sell")}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.outlineButton}
          >
            Sell Your Vehicle
          </a>
        </div>
      </section>

      {/* Main Services */}
      <section style={styles.section}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Our Vehicle Services"
            title="Everything You Need for Your Vehicle"
            description="From short-term rentals to buying and selling vehicles, get connected with suitable options."
          />

          <div style={styles.grid}>
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.title} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* Cars */}
      <section style={{ ...styles.darkSection }}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Cars & Jeeps"
            title="Explore All Types of Cars"
            description="From affordable local cars to luxury vehicles and SUVs, tell us your requirements and budget."
            light
          />

          <BrandSection title="Popular Car Models" items={carModels} />
          <BrandSection title="Car Brands" items={carBrands} />
        </div>
      </section>

      {/* Motorcycles */}
      <section style={styles.section}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Motorcycles & Bikes"
            title="Find the Right Bike for You"
            description="Explore motorcycles for rent, purchase or sale, including daily-use bikes, sports bikes and other models."
          />

          <BrandSection title="Popular Bike Models" items={bikeModels} />
          <BrandSection title="Motorcycle Brands" items={bikeBrands} />
        </div>
      </section>

      {/* Sell vehicle */}
      <section style={{ ...styles.darkSection }}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Sell Your Vehicle"
            title="Want to Sell Your Car or Bike?"
            description="Contact us with your vehicle details. Share its pictures, model, registration year, condition and expected price. We will guide you about the next steps."
            light
          />

          <div style={{ textAlign: "center" }}>
            <a
              href={inquiryMessage("sell", "car")}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.button}
            >
              Sell My Car
            </a>

            <a
              href={inquiryMessage("sell", "motorcycle")}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.button}
            >
              Sell My Bike
            </a>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section style={styles.section}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Service Locations"
            title="Vehicle Services in Your Area"
            description="Contact us with your preferred location to check suitable rental, buying and selling options."
          />

          <div style={styles.tagGrid}>
            {locations.map((location) => (
              <a
                key={location}
                href={whatsappLink(
                  `Assalam-o-Alaikum! I am looking for car and motorcycle rental or buying/selling services in ${location}. Please guide me about available options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...styles.tag, textDecoration: "none" }}
              >
                {location}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ ...styles.section, background: "#f4f7fb" }}>
        <div style={styles.container}>
          <SectionHeading
            eyebrow="Simple Process"
            title="How It Works"
            description="Getting started is easy. Contact us and share what you need."
          />

          <div style={styles.grid}>
            {[
              {
                number: "01",
                title: "Share Your Requirement",
                text: "Tell us whether you want to rent, buy or sell a car or motorcycle.",
              },
              {
                number: "02",
                title: "Discuss Your Budget",
                text: "Share your preferred vehicle, location, budget and other requirements.",
              },
              {
                number: "03",
                title: "Connect with Dealers",
                text: "We help connect you with relevant vehicle options through our network.",
              },
              {
                number: "04",
                title: "Confirm the Deal",
                text: "Verify the vehicle, documents, price and terms directly before completing your transaction.",
              },
            ].map((item) => (
              <div key={item.number} style={styles.step}>
                <div style={styles.stepNumber}>{item.number}</div>
                <h3>{item.title}</h3>
                <p style={styles.description}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={styles.footerCta}>
        <div style={styles.container}>
          <div style={styles.eyebrow}>Contact Bismillah Technology</div>
          <h2 style={styles.sectionTitle}>
            Find Your Next Car or Motorcycle
          </h2>
          <p style={{ ...styles.sectionText, marginBottom: 25 }}>
            Contact us for car rental, bike rental, vehicle buying or selling.
            Share your budget and location to discuss suitable options.
          </p>

          <a
            href={whatsappLink(
              "Assalam-o-Alaikum! I need help with car and motorcycle rental, buying or selling. Please guide me."
            )}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.button}
          >
            Contact Us on WhatsApp
          </a>

          <p style={{ color: "#64748b", marginTop: 22 }}>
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



// import React from "react";
// import { Helmet } from "react-helmet-async";

// const WHATSAPP = "923045151363";

// const vehicles = [
//   {
//     name: "Toyota Corolla",
//     category: "Sedan",
//     description: "Reliable family car, available in different models and budgets.",
//     image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
//   },
//   {
//     name: "Suzuki Mehran",
//     category: "Hatchback",
//     description: "Affordable and economical car for everyday use.",
//     image: "https://images.unsplash.com/photo-1503376780353-7e6696780353?w=900",
//   },
//   {
//     name: "Suzuki Alto",
//     category: "Hatchback",
//     description: "Compact, fuel-efficient and suitable for city driving.",
//     image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900",
//   },
//   {
//     name: "Suzuki Cultus",
//     category: "Hatchback",
//     description: "A practical family option with comfortable city driving.",
//     image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
//   },
//   {
//     name: "Toyota Prado",
//     category: "SUV / 4x4",
//     description: "Premium SUV for comfort, travel and off-road driving.",
//     image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
//   },
//   {
//     name: "Toyota Land Cruiser",
//     category: "SUV / 4x4",
//     description: "Powerful luxury SUV for road and off-road journeys.",
//     image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
//   },
//   {
//     name: "Honda Civic",
//     category: "Sedan",
//     description: "Popular sedan with modern styling and comfortable driving.",
//     image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
//   },
//   {
//     name: "Honda City",
//     category: "Sedan",
//     description: "Comfortable and practical choice for families.",
//     image: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=900",
//   },
//   {
//     name: "Suzuki Wagon R",
//     category: "Hatchback",
//     description: "Spacious and economical option for daily travel.",
//     image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900",
//   },
//   {
//     name: "Suzuki Swift",
//     category: "Hatchback",
//     description: "Sporty design with a practical city-friendly size.",
//     image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
//   },
//   {
//     name: "Toyota Yaris",
//     category: "Sedan",
//     description: "Modern compact sedan for everyday family use.",
//     image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900",
//   },
//   {
//     name: "Kia Sportage",
//     category: "SUV",
//     description: "Popular SUV with modern features and spacious interior.",
//     image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
//   },
//   {
//     name: "Hyundai Tucson",
//     category: "SUV",
//     description: "Comfortable crossover for families and long journeys.",
//     image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
//   },
//   {
//     name: "Honda BR-V",
//     category: "Family SUV",
//     description: "Family-friendly vehicle with additional seating space.",
//     image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
//   },
//   {
//     name: "Toyota Fortuner",
//     category: "SUV / 4x4",
//     description: "Powerful SUV for family travel and adventure.",
//     image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
//   },
//   {
//     name: "Other Cars & Jeeps",
//     category: "All Categories",
//     description: "Many more Pakistani-market cars, SUVs, jeeps and vehicles.",
//     image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
//   },
// ];

// const categories = [
//   "Hatchbacks",
//   "Sedans",
//   "SUVs & Crossovers",
//   "Jeeps & 4x4 Vehicles",
//   "Family Cars",
//   "Luxury Cars",
//   "Pickup Trucks",
//   "Commercial Vehicles",
// ];

// function contactMessage(vehicle = "", action = "buy") {
//   let message = "";

//   if (action === "sell") {
//     message = vehicle
//       ? `Assalam-o-Alaikum! I want to sell my ${vehicle}. Please guide me about your car purchasing process and offer.`
//       : "Assalam-o-Alaikum! I want to sell my new or used car. Please guide me about your purchasing process. I can share car pictures, model, condition and expected price.";
//   } else {
//     message = vehicle
//       ? `Assalam-o-Alaikum! I want to buy ${vehicle}. Please share available new and used options, pictures and prices.`
//       : "Assalam-o-Alaikum! I want to buy a new or used car in Pakistan. Please help me find a suitable vehicle according to my budget.";
//   }

//   return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
// }

// export default function Cars() {
//   const styles = {
//     page: {
//       fontFamily: "inherit",
//       color: "#172033",
//       background: "#ffffff",
//       overflow: "hidden",
//     },
//     container: {
//       width: "min(1180px, 92%)",
//       margin: "0 auto",
//     },
//     hero: {
//       background:
//         "linear-gradient(120deg, rgba(8,18,38,.94), rgba(13,63,91,.88)), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800') center/cover",
//       color: "#fff",
//       padding: "100px 20px",
//       textAlign: "center",
//     },
//     eyebrow: {
//       color: "#67e8f9",
//       fontSize: 13,
//       fontWeight: 800,
//       letterSpacing: 3,
//       textTransform: "uppercase",
//     },
//     heroTitle: {
//       fontSize: "clamp(34px, 6vw, 64px)",
//       lineHeight: 1.12,
//       fontWeight: 900,
//       margin: "18px auto",
//       maxWidth: 900,
//     },
//     heroText: {
//       maxWidth: 720,
//       margin: "0 auto",
//       color: "#e2e8f0",
//       fontSize: 17,
//       lineHeight: 1.8,
//     },
//     button: {
//       display: "inline-block",
//       background: "#16a34a",
//       color: "#fff",
//       padding: "15px 27px",
//       borderRadius: 8,
//       textDecoration: "none",
//       fontWeight: 800,
//       marginTop: 25,
//     },
//     section: {
//       padding: "75px 0",
//     },
//     heading: {
//       textAlign: "center",
//       fontSize: "clamp(27px, 4vw, 40px)",
//       fontWeight: 900,
//       margin: "0 0 14px",
//       color: "#101828",
//     },
//     subtitle: {
//       textAlign: "center",
//       color: "#64748b",
//       maxWidth: 760,
//       margin: "0 auto 38px",
//       lineHeight: 1.8,
//       fontSize: 16,
//     },
//     grid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 245px), 1fr))",
//       gap: 22,
//     },
//     card: {
//       border: "1px solid #e5e7eb",
//       borderRadius: 13,
//       overflow: "hidden",
//       background: "#fff",
//       boxShadow: "0 5px 22px rgba(15,23,42,.06)",
//       display: "flex",
//       flexDirection: "column",
//     },
//     image: {
//       width: "100%",
//       height: 185,
//       objectFit: "cover",
//       display: "block",
//       background: "#f1f5f9",
//     },
//     cardBody: {
//       padding: 20,
//       display: "flex",
//       flexDirection: "column",
//       flex: 1,
//     },
//     category: {
//       color: "#0891b2",
//       fontSize: 12,
//       fontWeight: 800,
//       textTransform: "uppercase",
//       letterSpacing: 1,
//     },
//     cardTitle: {
//       fontSize: 20,
//       fontWeight: 850,
//       margin: "9px 0",
//       color: "#111827",
//     },
//     description: {
//       color: "#64748b",
//       fontSize: 14,
//       lineHeight: 1.7,
//       flex: 1,
//     },
//     cardButton: {
//       display: "block",
//       textAlign: "center",
//       background: "#0f172a",
//       color: "#fff",
//       padding: "12px",
//       borderRadius: 7,
//       textDecoration: "none",
//       fontWeight: 750,
//       marginTop: 18,
//     },
//     categoryBox: {
//       background: "#f8fafc",
//       border: "1px solid #e2e8f0",
//       padding: "17px 20px",
//       borderRadius: 9,
//       textAlign: "center",
//       fontWeight: 750,
//       color: "#334155",
//     },
//     contact: {
//       background: "#0b172a",
//       color: "#fff",
//       padding: "75px 20px",
//       textAlign: "center",
//     },
//   };

//   return (
//     <main style={styles.page}>
//       <Helmet>
//         <title>Buy & Sell New and Used Cars in Pakistan | Bismillah Technology</title>
//         <meta
//           name="description"
//           content="Buy and sell new and used cars in Pakistan through Bismillah Technology. Find Toyota, Suzuki, Honda, Kia, Hyundai, SUVs and jeeps through our Rawalpindi and Islamabad dealer network."
//         />
//         <meta
//           name="keywords"
//           content="buy cars Pakistan, sell cars Pakistan, used cars Pakistan, new cars Pakistan, cars Rawalpindi, cars Islamabad, Toyota Corolla, Suzuki Alto, Honda Civic, Prado, cars for sale"
//         />
//       </Helmet>

//       {/* HERO */}
//       <section style={styles.hero}>
//         <div style={styles.container}>
//           <div style={styles.eyebrow}>Bismillah Technology</div>

//           <h1 style={styles.heroTitle}>
//             Buy & Sell New and Used Cars in Pakistan
//           </h1>

//           <p style={styles.heroText}>
//             Want to buy your dream car or sell your existing vehicle?
//             Bismillah Technology connects customers with car dealers in
//             Rawalpindi and Islamabad. Explore vehicles for every budget,
//             or contact us to sell your car.
//           </p>

//           <div style={{
//             display: "flex",
//             justifyContent: "center",
//             gap: 14,
//             flexWrap: "wrap",
//           }}>
//             <a
//               href={contactMessage("", "buy")}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={styles.button}
//             >
//               Buy a Car
//             </a>

//             <a
//               href={contactMessage("", "sell")}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{
//                 ...styles.button,
//                 background: "#0891b2",
//               }}
//             >
//               Sell Your Car
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* INTRO */}
//       <section style={styles.section}>
//         <div style={styles.container}>
//           <h2 style={styles.heading}>
//             Buy & Sell Cars for Every Budget
//           </h2>

//           <p style={styles.subtitle}>
//             Whether you want an economical car, a comfortable family sedan,
//             a spacious SUV or a powerful jeep, contact us. We help customers
//             explore available vehicles and connect with dealers. You can also
//             offer your own new or used car to us for purchase.
//           </p>

//           <div style={styles.grid}>
//             {[
//               ["Buy New Cars", "Find brand-new vehicles according to your budget."],
//               ["Buy Used Cars", "Explore pre-owned cars through our dealer network."],
//               ["Sell Your Car", "Offer your new or used car to us for a purchase deal."],
//               ["Dealer Network", "Connect with dealers in Rawalpindi and Islamabad."],
//             ].map(([title, description]) => (
//               <div key={title} style={styles.categoryBox}>
//                 <h3 style={{ margin: "0 0 8px", fontSize: 19 }}>
//                   {title}
//                 </h3>
//                 <p style={{
//                   margin: 0,
//                   color: "#64748b",
//                   lineHeight: 1.6,
//                   fontWeight: 400,
//                 }}>
//                   {description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* VEHICLES */}
//       <section style={{ ...styles.section, background: "#f8fafc" }}>
//         <div style={styles.container}>
//           <h2 style={styles.heading}>
//             Explore Popular Cars in Pakistan
//           </h2>

//           <p style={styles.subtitle}>
//             Interested in any of these vehicles? Contact us to buy one,
//             or contact us if you own one and want to sell it. Actual
//             availability, model year, condition and price must be confirmed.
//           </p>

//           <div style={styles.grid}>
//             {vehicles.map((vehicle) => (
//               <article key={vehicle.name} style={styles.card}>
//                 <img
//                   src={vehicle.image}
//                   alt={`${vehicle.name} vehicle`}
//                   style={styles.image}
//                   loading="lazy"
//                 />

//                 <div style={styles.cardBody}>
//                   <span style={styles.category}>
//                     {vehicle.category}
//                   </span>

//                   <h3 style={styles.cardTitle}>
//                     {vehicle.name}
//                   </h3>

//                   <p style={styles.description}>
//                     {vehicle.description}
//                   </p>

//                   <div style={{
//                     display: "flex",
//                     gap: 8,
//                     flexWrap: "wrap",
//                     marginTop: 18,
//                   }}>
//                     <a
//                       href={contactMessage(vehicle.name, "buy")}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       style={{
//                         ...styles.cardButton,
//                         flex: 1,
//                         marginTop: 0,
//                         background: "#16a34a",
//                       }}
//                     >
//                       Buy This Car
//                     </a>

//                     <a
//                       href={contactMessage(vehicle.name, "sell")}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       style={{
//                         ...styles.cardButton,
//                         flex: 1,
//                         marginTop: 0,
//                         background: "#0f172a",
//                       }}
//                     >
//                       Sell This Car
//                     </a>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CATEGORIES */}
//       <section style={styles.section}>
//         <div style={styles.container}>
//           <h2 style={styles.heading}>
//             All Types of Vehicles Welcome
//           </h2>

//           <p style={styles.subtitle}>
//             Looking for a different vehicle? You can contact us about
//             other cars, jeeps and commercial vehicles available in Pakistan.
//           </p>

//           <div style={styles.grid}>
//             {categories.map((category) => (
//               <div key={category} style={styles.categoryBox}>
//                 {category}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SELL YOUR CAR */}
//       <section style={{
//         ...styles.section,
//         background: "#ecfeff",
//       }}>
//         <div style={styles.container}>
//           <h2 style={styles.heading}>
//             Want to Sell Your Car to Us?
//           </h2>

//           <p style={styles.subtitle}>
//             Have a car you want to sell? We welcome inquiries for both
//             brand-new and used vehicles. Share your car details, pictures,
//             model year, condition and expected price. Our team can coordinate
//             with the dealer network and discuss a possible purchase offer.
//           </p>

//           <div style={{ textAlign: "center" }}>
//             <a
//               href={contactMessage("", "sell")}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{
//                 ...styles.button,
//                 background: "#0891b2",
//               }}
//             >
//               Offer Your Car for Sale
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section style={{ ...styles.section, background: "#f8fafc" }}>
//         <div style={styles.container}>
//           <h2 style={styles.heading}>
//             How It Works
//           </h2>

//           <p style={styles.subtitle}>
//             A simple process whether you want to buy or sell a vehicle.
//           </p>

//           <div style={styles.grid}>
//             {[
//               ["01", "Contact Us", "Tell us whether you want to buy or sell a car."],
//               ["02", "Share Details", "Share your budget or your vehicle's model, condition and pictures."],
//               ["03", "Dealer Coordination", "We coordinate with our Rawalpindi and Islamabad dealer network."],
//               ["04", "Discuss the Deal", "Confirm availability, inspection, price and purchase details."],
//             ].map(([number, title, description]) => (
//               <div key={number} style={styles.categoryBox}>
//                 <div style={{
//                   color: "#0891b2",
//                   fontSize: 28,
//                   fontWeight: 900,
//                 }}>
//                   {number}
//                 </div>

//                 <h3 style={{
//                   margin: "10px 0",
//                   color: "#172033",
//                 }}>
//                   {title}
//                 </h3>

//                 <p style={{
//                   margin: 0,
//                   color: "#64748b",
//                   fontWeight: 400,
//                   lineHeight: 1.7,
//                 }}>
//                   {description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section style={styles.contact}>
//         <div style={styles.container}>
//           <div style={styles.eyebrow}>
//             Bismillah Technology
//           </div>

//           <h2 style={{
//             ...styles.heading,
//             color: "#fff",
//             marginTop: 15,
//           }}>
//             Want to Buy or Sell a Car?
//           </h2>

//           <p style={{
//             ...styles.heroText,
//             color: "#cbd5e1",
//           }}>
//             Looking to buy a new or used car? Or want to sell your existing
//             vehicle? Contact Bismillah Technology. We connect buyers and
//             sellers through our Rawalpindi and Islamabad dealer network.
//             All budgets and vehicle categories are welcome.
//           </p>

//           <div style={{
//             display: "flex",
//             justifyContent: "center",
//             gap: 14,
//             flexWrap: "wrap",
//           }}>
//             <a
//               href={contactMessage("", "buy")}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={styles.button}
//             >
//               I Want to Buy
//             </a>

//             <a
//               href={contactMessage("", "sell")}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{
//                 ...styles.button,
//                 background: "#0891b2",
//               }}
//             >
//               I Want to Sell
//             </a>
//           </div>

//           <div style={{
//             marginTop: 30,
//             color: "#cbd5e1",
//             lineHeight: 2,
//           }}>
//             <p style={{ margin: 5 }}>
//               <strong>Business:</strong> Bismillah Technology
//             </p>

//             <p style={{ margin: 5 }}>
//               <strong>Dealer Network:</strong> Rawalpindi & Islamabad, Pakistan
//             </p>

//             <p style={{ margin: 5 }}>
//               <strong>WhatsApp:</strong> +92 304 5151363
//             </p>

//             <p style={{ margin: 5 }}>
//               <strong>Website:</strong> bismillahtechnologies.com
//             </p>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
