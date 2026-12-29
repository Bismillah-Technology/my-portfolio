
import React from "react";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By downloading, installing, accessing, or using AI Beauty Camera, you agree to these Terms of Service.",
      "If you do not agree with these terms, please discontinue using the application."
    ]
  },
  {
    title: "2. About the Application",
    content: [
      "AI Beauty Camera is a photography and photo-editing application developed and published by Bismillah Technology.",
      "The application may provide camera tools, beauty effects, makeup filters, photo filters, stickers, emojis, text overlays, color adjustments, cropping, resizing, image compression, and image format conversion.",
      "Features may be updated, modified, added, or discontinued over time."
    ]
  },
  {
    title: "3. Camera and Gallery Permissions",
    content: [
      "The application may request access to your camera to capture photographs and access to your device's photos or media to select and edit images.",
      "You can manage application permissions through your device settings. Some features may not work without the relevant permissions.",
      "You are responsible for ensuring that you have permission to access and edit any photographs or other content you select."
    ]
  },
  {
    title: "4. Photo Editing and AI Features",
    content: [
      "The application provides editing tools and visual effects intended for creative and personal photography purposes.",
      "Edited results may vary depending on image quality, lighting, device capabilities, and selected effects.",
      "AI-generated or automated effects may not always produce accurate or expected results. We do not guarantee that every editing result will be perfect or suitable for every purpose."
    ]
  },
  {
    title: "5. User Content and Ownership",
    content: [
      "You retain your rights to photographs, images, text, and other content that you own or are legally authorized to use.",
      "You are responsible for the content you capture, import, edit, save, or share using the application.",
      "You must not use the application to create, edit, or distribute content that violates another person's rights or applicable laws."
    ]
  },
  {
    title: "6. Acceptable Use",
    content: [
      "You agree not to misuse the application, interfere with its operation, attempt unauthorized access, reverse engineer it where prohibited by law, or use it for unlawful activities.",
      "You must not use the application to harass, defame, impersonate, exploit, or violate the privacy of other people."
    ]
  },
  {
    title: "7. Advertisements and Third-Party Services",
    content: [
      "The application may display advertisements or use third-party services to support certain features and operations.",
      "Third-party services operate under their own terms and privacy policies. Bismillah Technology does not control the policies or practices of independent third-party providers.",
      "Availability and functionality of third-party services may change without notice."
    ]
  },
  {
    title: "8. Privacy",
    content: [
      "Your use of AI Beauty Camera is also subject to our Privacy Policy, which explains how information and permissions are handled.",
      "Please review the Privacy Policy before using the application."
    ]
  },
  {
    title: "9. Intellectual Property",
    content: [
      "The application's name, branding, interface, design, software, and original materials are owned by or licensed to Bismillah Technology, unless otherwise stated.",
      "You may not copy, redistribute, commercially exploit, or reproduce protected application materials without appropriate authorization, except where permitted by law."
    ]
  },
  {
    title: "10. Disclaimer",
    content: [
      "The application is provided on an as-available basis. We do not guarantee uninterrupted operation, error-free performance, or compatibility with every device.",
      "To the extent permitted by applicable law, Bismillah Technology disclaims warranties that are not expressly provided in these terms."
    ]
  },
  {
    title: "11. Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, Bismillah Technology will not be liable for indirect, incidental, special, or consequential losses arising from the use of or inability to use the application.",
      "Nothing in these terms excludes or limits liability that cannot legally be excluded or limited under applicable law."
    ]
  },
  {
    title: "12. Changes to the Application and Terms",
    content: [
      "We may update application features and these Terms of Service from time to time.",
      "Updated terms will be published on this webpage with a revised effective date. Continued use of the application after an update means you acknowledge the updated terms, subject to applicable law."
    ]
  },
  {
    title: "13. Termination",
    content: [
      "You may stop using the application at any time by uninstalling it.",
      "We may restrict or discontinue access to the application where reasonably necessary, including for security, maintenance, legal compliance, or misuse."
    ]
  },
  {
    title: "14. Governing Law",
    content: [
      "These terms are intended to be interpreted in accordance with the applicable laws of Pakistan, subject to mandatory consumer protection laws and legal rights that apply in your country or region."
    ]
  },
  {
    title: "15. Contact Us",
    content: [
      "If you have questions about these Terms of Service, please contact Bismillah Technology through our official website."
    ]
  }
];

export default function AiBeautyCameraTerms() {
  return (
    <div className="terms-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .terms-page {
          min-height: 100vh;
          background: #050711;
          color: #e8edf8;
          font-family: Inter, system-ui, -apple-system, sans-serif;
          overflow: hidden;
          position: relative;
        }

        .terms-page::before,
        .terms-page::after {
          content: "";
          position: fixed;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: .18;
          pointer-events: none;
        }

        .terms-page::before {
          background: #d52bff;
          top: -180px;
          left: -160px;
        }

        .terms-page::after {
          background: #00dfff;
          bottom: -180px;
          right: -160px;
        }

        .terms-header {
          padding: 65px 20px 55px;
          text-align: center;
          border-bottom: 1px solid rgba(100, 190, 255, .15);
          background: linear-gradient(
            180deg,
            rgba(33, 25, 75, .45),
            transparent
          );
        }

        .terms-brand {
          color: #45eaff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 5px;
          margin-bottom: 20px;
        }

        .terms-header h1 {
          font-size: clamp(30px, 6vw, 52px);
          font-weight: 900;
          margin: 0;
          color: white;
          letter-spacing: -1.5px;
        }

        .terms-header h1 span {
          background: linear-gradient(90deg, #40eaff, #e65aff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .terms-subtitle {
          color: #9da9c2;
          margin: 17px auto 0;
          max-width: 550px;
          font-size: 15px;
          line-height: 1.8;
        }

        .terms-meta {
          display: inline-flex;
          gap: 9px;
          align-items: center;
          margin-top: 25px;
          padding: 10px 18px;
          border: 1px solid rgba(70, 220, 255, .25);
          background: rgba(20, 35, 65, .5);
          border-radius: 30px;
          color: #54eaff;
          font-size: 12px;
        }

        .terms-container {
          width: min(900px, calc(100% - 36px));
          margin: 45px auto 80px;
          position: relative;
          z-index: 1;
        }

        .terms-intro {
          padding: 24px;
          border: 1px solid rgba(73, 210, 255, .2);
          border-radius: 18px;
          background: linear-gradient(
            135deg,
            rgba(30, 65, 105, .3),
            rgba(85, 35, 100, .16)
          );
          line-height: 1.8;
          color: #c5d0e5;
          margin-bottom: 25px;
        }

        .terms-section {
          padding: 25px 27px;
          margin-bottom: 15px;
          border-radius: 16px;
          background: rgba(14, 20, 38, .85);
          border: 1px solid rgba(130, 160, 210, .12);
          transition: border-color .2s, transform .2s;
        }

        .terms-section:hover {
          border-color: rgba(60, 220, 255, .4);
          transform: translateY(-2px);
        }

        .terms-section h2 {
          color: #59eaff;
          font-size: 17px;
          margin: 0 0 15px;
          font-weight: 750;
        }

        .terms-section p {
          color: #aebbd2;
          font-size: 14px;
          line-height: 1.9;
          margin: 9px 0;
        }

        .terms-footer {
          border-top: 1px solid rgba(100, 190, 255, .15);
          padding: 35px 20px;
          text-align: center;
          color: #8794ac;
          font-size: 13px;
          line-height: 1.9;
        }

        .terms-footer strong {
          color: #55eaff;
        }

        .terms-footer a {
          color: #d36aff;
          text-decoration: none;
        }

        .terms-footer a:hover {
          color: #55eaff;
        }

        @media (max-width: 600px) {
          .terms-header {
            padding: 48px 18px 40px;
          }

          .terms-container {
            width: calc(100% - 28px);
            margin-top: 28px;
          }

          .terms-section {
            padding: 21px 18px;
          }

          .terms-section h2 {
            font-size: 16px;
          }

          .terms-section p {
            font-size: 13px;
          }
        }
      `}</style>

      <header className="terms-header">
        <div className="terms-brand">BISMILLAH TECHNOLOGY</div>

        <h1>
          Terms of <span>Service</span>
        </h1>

        <p className="terms-subtitle">
          AI Beauty Camera — Please read these terms carefully
          before using our application.
        </p>

        <div className="terms-meta">
          <span>✦</span>
          Effective Date: December 29, 2026
        </div>
      </header>

      <main className="terms-container">
        <div className="terms-intro">
          Welcome to <strong>AI Beauty Camera</strong>, developed
          by <strong>Bismillah Technology</strong>. These Terms
          of Service explain the conditions governing your use
          of our application, its photography tools, editing
          features, and related services.
        </div>

        {sections.map((section) => (
          <section className="terms-section" key={section.title}>
            <h2>{section.title}</h2>

            {section.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        ))}
      </main>

      <footer className="terms-footer">
        <strong>AI BEAUTY CAMERA</strong>
        <br />
        Developed with care by Bismillah Technology
        <br />
        <a
          href="https://bismillahtechnologies.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          bismillahtechnologies.com
        </a>
        <br />
        © {new Date().getFullYear()} Bismillah Technology. All rights reserved.
      </footer>
    </div>
  );
}
