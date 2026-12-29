
import React, { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "923045151363";

const categories = [
  "All Sports",
  "Football & Soccer",
  "Cricket",
  "Basketball",
  "Volleyball",
  "Rugby & American Football",
  "Tennis & Racket Sports",
  "Boxing & Martial Arts",
  "Gym & Fitness",
  "Swimming & Water Sports",
  "Beach Sports",
  "Polo & Equestrian",
  "Sportswear",
  "Sports Accessories",
];

const products = [
  // FOOTBALL
  {
    name: "Professional Soccer Ball",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    description: "Match and training footballs.",
    tags: ["Match", "Training"],
  },
  {
    name: "FIFA Style Match Ball",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1614632537190-23e4146777db",
    description: "Premium match-quality football.",
    tags: ["Professional"],
  },
  {
    name: "Futsal Ball",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    description: "Indoor football for futsal.",
    tags: ["Indoor"],
  },
  {
    name: "Football Goalkeeper Gloves",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    description: "Goalkeeper gloves for training and matches.",
    tags: ["Gloves"],
  },
  {
    name: "Football Shin Guards",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    description: "Protective shin guards.",
    tags: ["Protection"],
  },
  {
    name: "Football Training Cones",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    description: "Agility and football training equipment.",
    tags: ["Training"],
  },
  {
    name: "Football Goal Nets",
    category: "Football & Soccer",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20",
    description: "Goal nets in different sizes.",
    tags: ["Equipment"],
  },

  // CRICKET
  {
    name: "Leather Cricket Ball",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Professional cricket balls.",
    tags: ["Leather"],
  },
  {
    name: "Cricket Bat",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Cricket bats for all playing levels.",
    tags: ["Bat"],
  },
  {
    name: "Cricket Batting Gloves",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Comfortable batting protection.",
    tags: ["Gloves"],
  },
  {
    name: "Cricket Wicket Keeping Gloves",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Professional wicket keeping gloves.",
    tags: ["Gloves"],
  },
  {
    name: "Cricket Pads",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Batting leg protection.",
    tags: ["Protection"],
  },
  {
    name: "Cricket Helmet",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Protective cricket helmets.",
    tags: ["Protection"],
  },
  {
    name: "Cricket Kit Bag",
    category: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da",
    description: "Bags for cricket equipment.",
    tags: ["Bags"],
  },

  // BASKETBALL
  {
    name: "Professional Basketball",
    category: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    description: "Indoor and outdoor basketballs.",
    tags: ["Ball"],
  },
  {
    name: "Basketball Hoop",
    category: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    description: "Basketball hoops and accessories.",
    tags: ["Equipment"],
  },
  {
    name: "Basketball Training Jersey",
    category: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    description: "Custom basketball uniforms.",
    tags: ["Uniform"],
  },

  // VOLLEYBALL
  {
    name: "Professional Volleyball",
    category: "Volleyball",
    image: "https://images.unsplash.com/photo-1592656094267-764a45160876",
    description: "Indoor and outdoor volleyballs.",
    tags: ["Ball"],
  },
  {
    name: "Beach Volleyball",
    category: "Volleyball",
    image: "https://images.unsplash.com/photo-1592656094267-764a45160876",
    description: "Volleyball for sand and beach games.",
    tags: ["Beach"],
  },
  {
    name: "Volleyball Net",
    category: "Volleyball",
    image: "https://images.unsplash.com/photo-1592656094267-764a45160876",
    description: "Training and competition nets.",
    tags: ["Equipment"],
  },

  // RUGBY / AMERICAN FOOTBALL
  {
    name: "American Football",
    category: "Rugby & American Football",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390",
    description: "Egg-shaped American footballs.",
    tags: ["Ball"],
  },
  {
    name: "Rugby Ball",
    category: "Rugby & American Football",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390",
    description: "Rugby training and match balls.",
    tags: ["Ball"],
  },
  {
    name: "American Football Gloves",
    category: "Rugby & American Football",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390",
    description: "Grip gloves for American football.",
    tags: ["Gloves"],
  },
  {
    name: "Rugby Training Kit",
    category: "Rugby & American Football",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390",
    description: "Rugby teamwear and training equipment.",
    tags: ["Training"],
  },

  // TENNIS / RACKET
  {
    name: "Tennis Racket",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0",
    description: "Tennis rackets for different levels.",
    tags: ["Racket"],
  },
  {
    name: "Tennis Balls",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0",
    description: "Practice and match tennis balls.",
    tags: ["Ball"],
  },
  {
    name: "Badminton Racket",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea",
    description: "Lightweight badminton rackets.",
    tags: ["Racket"],
  },
  {
    name: "Badminton Shuttlecock",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea",
    description: "Feather and synthetic shuttlecocks.",
    tags: ["Equipment"],
  },
  {
    name: "Squash Racket",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0",
    description: "Squash rackets and accessories.",
    tags: ["Racket"],
  },
  {
    name: "Table Tennis Paddle",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1611251135345-18c56206b863",
    description: "Table tennis bats and paddles.",
    tags: ["Racket"],
  },
  {
    name: "Table Tennis Balls",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1611251135345-18c56206b863",
    description: "Practice and competition balls.",
    tags: ["Ball"],
  },
  {
    name: "Padel Racket",
    category: "Tennis & Racket Sports",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0",
    description: "Padel rackets and accessories.",
    tags: ["Racket"],
  },

  // BOXING / MARTIAL ARTS
  {
    name: "Professional Boxing Gloves",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    description: "Boxing gloves for training and competition.",
    tags: ["Gloves"],
  },
  {
    name: "MMA Gloves",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    description: "Mixed martial arts gloves.",
    tags: ["MMA"],
  },
  {
    name: "Boxing Punching Bag",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    description: "Heavy bags and boxing training equipment.",
    tags: ["Training"],
  },
  {
    name: "Boxing Head Guard",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    description: "Protective boxing headgear.",
    tags: ["Protection"],
  },
  {
    name: "MMA Shin Guards",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    description: "Protective shin guards for martial arts.",
    tags: ["Protection"],
  },
  {
    name: "Karate Uniform",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    description: "Karate and martial arts uniforms.",
    tags: ["Uniform"],
  },
  {
    name: "Taekwondo Uniform",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    description: "Taekwondo training uniforms.",
    tags: ["Uniform"],
  },
  {
    name: "Martial Arts Belts",
    category: "Boxing & Martial Arts",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    description: "Colored belts for martial arts.",
    tags: ["Accessories"],
  },

  // GYM
  {
    name: "Gym Training Gloves",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Gym and weightlifting gloves.",
    tags: ["Gloves"],
  },
  {
    name: "Weightlifting Belt",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Support belts for weight training.",
    tags: ["Support"],
  },
  {
    name: "Dumbbells",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Fitness and strength training weights.",
    tags: ["Weights"],
  },
  {
    name: "Kettlebells",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Kettlebells for functional training.",
    tags: ["Weights"],
  },
  {
    name: "Resistance Bands",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Resistance bands for fitness workouts.",
    tags: ["Fitness"],
  },
  {
    name: "Yoga Mat",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b",
    description: "Yoga and exercise mats.",
    tags: ["Yoga"],
  },
  {
    name: "Skipping Rope",
    category: "Gym & Fitness",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description: "Skipping and cardio ropes.",
    tags: ["Cardio"],
  },

  // WATER SPORTS
  {
    name: "Swimming Goggles",
    category: "Swimming & Water Sports",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635",
    description: "Swimming goggles and accessories.",
    tags: ["Swimming"],
  },
  {
    name: "Swimming Cap",
    category: "Swimming & Water Sports",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635",
    description: "Swimming caps for training.",
    tags: ["Swimming"],
  },
  {
    name: "Water Polo Ball",
    category: "Swimming & Water Sports",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635",
    description: "Water polo balls.",
    tags: ["Ball"],
  },
  {
    name: "Swim Fins",
    category: "Swimming & Water Sports",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635",
    description: "Swimming training fins.",
    tags: ["Training"],
  },

  // BEACH
  {
    name: "Beach Football",
    category: "Beach Sports",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f",
    description: "Football for beach and sand games.",
    tags: ["Beach"],
  },
  {
    name: "Beach Volleyball",
    category: "Beach Sports",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f",
    description: "Outdoor beach volleyball equipment.",
    tags: ["Beach"],
  },
  {
    name: "Flying Disc / Frisbee",
    category: "Beach Sports",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f",
    description: "Flying discs for beach and outdoor games.",
    tags: ["Outdoor"],
  },
  {
    name: "Beach Paddle Set",
    category: "Beach Sports",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f",
    description: "Beach paddle and ball sets.",
    tags: ["Beach"],
  },
  {
    name: "Beach Tennis Racket",
    category: "Beach Sports",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f",
    description: "Beach tennis rackets.",
    tags: ["Beach"],
  },

  // POLO / EQUESTRIAN
  {
    name: "Polo Ball",
    category: "Polo & Equestrian",
    image: "https://images.unsplash.com/photo-1534307676843-5e7d1f5baf3b",
    description: "Polo balls for equestrian sport.",
    tags: ["Polo"],
  },
  {
    name: "Polo Mallet",
    category: "Polo & Equestrian",
    image: "https://images.unsplash.com/photo-1534307676843-5e7d1f5baf3b",
    description: "Polo mallets and equipment.",
    tags: ["Polo"],
  },
  {
    name: "Horse Riding Gloves",
    category: "Polo & Equestrian",
    image: "https://images.unsplash.com/photo-1534307676843-5e7d1f5baf3b",
    description: "Equestrian riding gloves.",
    tags: ["Gloves"],
  },

  // SPORTSWEAR
  {
    name: "Custom Football Uniform",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
    description: "Custom team jerseys and shorts.",
    tags: ["Custom"],
  },
  {
    name: "Sports Tracksuit",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    description: "Sports tracksuits and teamwear.",
    tags: ["Teamwear"],
  },
  {
    name: "Gym Compression Wear",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    description: "Compression shirts and leggings.",
    tags: ["Fitness"],
  },
  {
    name: "Sports Shorts",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    description: "Custom sports shorts.",
    tags: ["Apparel"],
  },
  {
    name: "Sports Socks",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    description: "Sports and football socks.",
    tags: ["Apparel"],
  },

  // ACCESSORIES
  {
    name: "Sports Duffel Bag",
    category: "Sports Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    description: "Sports bags and travel bags.",
    tags: ["Bags"],
  },
  {
    name: "Sports Backpack",
    category: "Sports Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    description: "Backpacks for sports and training.",
    tags: ["Bags"],
  },
  {
    name: "Sports Water Bottle",
    category: "Sports Accessories",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504",
    description: "Reusable sports bottles.",
    tags: ["Accessories"],
  },
  {
    name: "Sports Towel",
    category: "Sports Accessories",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504",
    description: "Gym and sports towels.",
    tags: ["Accessories"],
  },
  {
    name: "Sports Protective Pads",
    category: "Sports Accessories",
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    description: "Protective pads and guards.",
    tags: ["Protection"],
  },
];

const whatsappLink = (productName = "") => {
  const message = productName
    ? `Hello Bismillah Technology! I am interested in ${productName}. Please share price, customization, MOQ and shipping details.`
    : "Hello Bismillah Technology! I want to discuss sports products from Sialkot.";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const styles = `
.sialkot-page {
  --sp-bg: #07111d;
  --sp-panel: #101f30;
  --sp-text: #f4f7fb;
  --sp-muted: #aab9c9;
  --sp-accent: #4de2ad;
  background: var(--sp-bg);
  color: var(--sp-text);
  font-family: inherit;
  min-height: 100vh;
  overflow: hidden;
}
.sialkot-page * { box-sizing: border-box; }
.sialkot-page a { text-decoration: none; }
.sp-container { width: min(1180px, calc(100% - 36px)); margin: auto; }
.sp-hero {
  padding: 100px 0 75px;
  background:
    radial-gradient(ellipse at 80% 20%, rgba(41,190,147,.20), transparent 38%),
    linear-gradient(135deg, #07111d, #102a3a 60%, #07111d);
}
.sp-eyebrow {
  display: inline-flex;
  border: 1px solid rgba(77,226,173,.4);
  background: rgba(77,226,173,.09);
  color: var(--sp-accent);
  padding: 9px 15px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
}
.sp-hero h1 {
  font-size: clamp(38px, 7vw, 76px);
  line-height: 1.04;
  letter-spacing: -2px;
  max-width: 850px;
  margin: 25px 0;
}
.sp-hero h1 span { color: var(--sp-accent); }
.sp-hero p {
  color: var(--sp-muted);
  font-size: 17px;
  line-height: 1.8;
  max-width: 700px;
}
.sp-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.sp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 22px;
  border-radius: 9px;
  background: var(--sp-accent);
  color: #062018 !important;
  font-weight: 800;
  transition: .2s;
}
.sp-btn:hover { transform: translateY(-3px); }
.sp-btn-outline {
  background: transparent;
  border: 1px solid rgba(255,255,255,.25);
  color: white !important;
}
.sp-stats {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 15px;
  margin-top: 55px;
  max-width: 720px;
}
.sp-stat {
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.09);
  padding: 19px;
  border-radius: 13px;
}
.sp-stat strong { display:block; font-size: 25px; color: var(--sp-accent); }
.sp-stat span { font-size: 12px; color: var(--sp-muted); }
.sp-section { padding: 65px 0; }
.sp-section-heading { margin-bottom: 30px; }
.sp-section-heading small { color: var(--sp-accent); font-weight: 800; letter-spacing: 2px; }
.sp-section-heading h2 { font-size: clamp(27px,4vw,42px); margin: 10px 0; }
.sp-section-heading p { color: var(--sp-muted); line-height: 1.7; }
.sp-categories {
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  margin: 22px 0 28px;
}
.sp-category {
  border: 1px solid rgba(255,255,255,.13);
  background: #102033;
  color: #dbe6f1;
  padding: 10px 15px;
  border-radius: 50px;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  transition: .2s;
}
.sp-category:hover, .sp-category.active {
  background: var(--sp-accent);
  color: #061d16;
  border-color: var(--sp-accent);
}
.sp-search {
  width: 100%;
  padding: 16px 18px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,.15);
  outline: none;
  color: white;
  background: #102033;
  font: inherit;
}
.sp-search:focus { border-color: var(--sp-accent); }
.sp-product-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 19px;
}
.sp-card {
  background: var(--sp-panel);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 15px;
  overflow: hidden;
  transition: .25s;
}
.sp-card:hover {
  transform: translateY(-5px);
  border-color: rgba(77,226,173,.55);
  box-shadow: 0 15px 35px rgba(0,0,0,.2);
}
.sp-card-image { height: 190px; overflow: hidden; background: #1b3042; }
.sp-card-image img {
  width: 100%; height: 100%; object-fit: cover;
  transition: .35s;
}
.sp-card:hover img { transform: scale(1.06); }
.sp-card-content { padding: 17px; }
.sp-card-category {
  font-size: 10px; color: var(--sp-accent);
  text-transform: uppercase; letter-spacing: 1px; font-weight: 800;
}
.sp-card h3 { font-size: 16px; margin: 10px 0; line-height: 1.4; }
.sp-card p { font-size: 12px; color: var(--sp-muted); line-height: 1.6; min-height: 38px; }
.sp-tags { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0; }
.sp-tag { background: rgba(255,255,255,.07); color: #b8c8d8; padding: 5px 8px; border-radius: 5px; font-size: 10px; }
.sp-card .sp-btn { width: 100%; padding: 11px; font-size: 12px; }
.sp-empty { padding: 45px 15px; text-align: center; color: var(--sp-muted); }
.sp-promo {
  background: linear-gradient(120deg,#123b3b,#10263a);
  border: 1px solid rgba(77,226,173,.2);
  border-radius: 20px;
  padding: 42px;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: center;
  gap: 25px;
}
.sp-promo h2 { font-size: 32px; margin: 0 0 12px; }
.sp-promo p { color: #bfd0dc; line-height: 1.8; }
.sp-feature-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 17px;
  margin-top: 30px;
}
.sp-feature {
  background: #102033;
  padding: 23px;
  border-radius: 13px;
  border: 1px solid rgba(255,255,255,.08);
}
.sp-feature-icon { font-size: 27px; }
.sp-feature h3 { font-size: 16px; }
.sp-feature p { color: var(--sp-muted); font-size: 13px; line-height: 1.7; }
.sp-footer-cta {
  text-align: center;
  padding: 65px 20px;
  background: #0d1d2c;
}
.sp-footer-cta h2 { font-size: clamp(28px,4vw,44px); }
.sp-footer-cta p { color: var(--sp-muted); }
@media(max-width:900px) {
  .sp-product-grid { grid-template-columns: repeat(3,minmax(0,1fr)); }
}
@media(max-width:650px) {
  .sp-hero { padding: 65px 0 50px; }
  .sp-stats { grid-template-columns: 1fr; }
  .sp-product-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 11px; }
  .sp-card-image { height: 145px; }
  .sp-card-content { padding: 12px; }
  .sp-card h3 { font-size: 14px; }
  .sp-card p { font-size: 11px; }
  .sp-promo { grid-template-columns: 1fr; padding: 25px; }
  .sp-feature-grid { grid-template-columns: 1fr; }
}
@media(max-width:370px) {
  .sp-product-grid { grid-template-columns: 1fr; }
}
`;

export default function SportsProducts() {
  const [activeCategory, setActiveCategory] = useState("All Sports");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Sports" ||
        product.category === activeCategory;

      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="sialkot-page">
      <style>{styles}</style>

      {/* HERO */}
      <section className="sp-hero">
        <div className="sp-container">
          <span className="sp-eyebrow">
            SIALKOT SPORTS MANUFACTURING & SOURCING
          </span>

          <h1>
            From Sialkot
            <br />
            <span>To The World.</span>
          </h1>

          <p>
            Discover sports equipment, professional sportswear and
            accessories across multiple sports. Connect with Bismillah
            Technology for product inquiries, customization and
            business sourcing from Sialkot, Pakistan.
          </p>

          <div className="sp-actions">
            <a href="#sports-catalog" className="sp-btn">
              Explore Products →
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="sp-btn sp-btn-outline"
            >
              WhatsApp Inquiry
            </a>
          </div>

          <div className="sp-stats">
            <div className="sp-stat">
              <strong>{products.length}+</strong>
              <span>Product Listings</span>
            </div>
            <div className="sp-stat">
              <strong>14</strong>
              <span>Sports Categories</span>
            </div>
            <div className="sp-stat">
              <strong>Global</strong>
              <span>Business Inquiries</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section className="sp-section" id="sports-catalog">
        <div className="sp-container">
          <div className="sp-section-heading">
            <small>OUR SPORTS COLLECTION</small>
            <h2>Explore Sports Products</h2>
            <p>
              Browse sports equipment, balls, gloves, protective
              gear, uniforms and accessories.
            </p>
          </div>

          <input
            className="sp-search"
            type="search"
            placeholder="Search football, gloves, cricket, polo, gym..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="sp-categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`sp-category ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="sp-section-heading">
            <p>
              Showing <strong>{filteredProducts.length}</strong>{" "}
              products
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="sp-product-grid">
              {filteredProducts.map((product) => (
                <article className="sp-card" key={product.name}>
                  <div className="sp-card-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="sp-card-content">
                    <span className="sp-card-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    <div className="sp-tags">
                      {product.tags.map((tag) => (
                        <span className="sp-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={whatsappLink(product.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="sp-btn"
                    >
                      Ask for Price →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="sp-empty">
              <h3>No products found</h3>
              <p>Try another product name or category.</p>
            </div>
          )}
        </div>
      </section>

      {/* BUSINESS PROMOTION */}
      <section className="sp-section">
        <div className="sp-container">
          <div className="sp-promo">
            <div>
              <span className="sp-eyebrow">BUSINESS & WHOLESALE</span>
              <h2>Looking for a Sports Products Supplier?</h2>
              <p>
                Contact us for product inquiries, custom designs,
                team uniforms, bulk orders and sourcing assistance.
                Share your requirements and let us discuss your
                project.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="sp-btn"
              >
                Discuss Your Requirements →
              </a>
            </div>

            <div>
              <div className="sp-feature">
                <div className="sp-feature-icon">🏭</div>
                <h3>Sialkot Connection</h3>
                <p>
                  Explore sports product sourcing and manufacturing
                  opportunities from Sialkot, Pakistan.
                </p>
              </div>
            </div>
          </div>

          <div className="sp-feature-grid">
            <div className="sp-feature">
              <div className="sp-feature-icon">⚽</div>
              <h3>Sports Equipment</h3>
              <p>
                Balls, gloves, protective equipment and sports
                accessories across different categories.
              </p>
            </div>

            <div className="sp-feature">
              <div className="sp-feature-icon">👕</div>
              <h3>Custom Sportswear</h3>
              <p>
                Team uniforms, jerseys, tracksuits and customized
                apparel inquiries.
              </p>
            </div>

            <div className="sp-feature">
              <div className="sp-feature-icon">🌍</div>
              <h3>Worldwide Inquiries</h3>
              <p>
                Connect with us for international wholesale and
                business opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sp-footer-cta">
        <div className="sp-container">
          <span className="sp-eyebrow">LET'S WORK TOGETHER</span>
          <h2>Have a Sports Product in Mind?</h2>
          <p>
            Tell us what you need. Our team will discuss product
            availability, customization and order requirements.
          </p>

          <div className="sp-actions" style={{ justifyContent: "center" }}>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="sp-btn"
            >
              Contact Us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
