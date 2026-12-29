
import React from "react";
import { Helmet } from "react-helmet-async";

const AppLockerTerms = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By downloading, installing, or using APP LOCKER With Phone Tracker, you agree to these Terms and Conditions. If you do not agree, please discontinue using the application.`
    },
    {
      title: "2. About the Application",
      content: `APP LOCKER With Phone Tracker is a mobile security and protection application developed by Bismillah Technology.

      The application primarily provides two main features:

      • App Locker: Helps protect selected applications from unauthorized access using PIN-based security.
      • Anti-Lift Alarm: Helps alert you when your protected phone is picked up or moved while Anti-Lift protection is enabled.

      Features and functionality may change through future updates.`
    },
    {
      title: "3. App Locker Feature",
      content: `The App Locker feature allows users to protect selected applications using a PIN.

      You are responsible for:
      • Setting and maintaining a secure PIN.
      • Keeping your PIN confidential.
      • Managing which applications are protected.
      • Ensuring that your device supports the required permissions and functionality.

      App Locker is designed to provide an additional layer of privacy. It does not guarantee complete protection against every possible method of unauthorized access.`
    },
    {
      title: "4. Anti-Lift Alarm Feature",
      content: `The Anti-Lift Alarm feature is designed to help users detect when their phone is picked up or moved while protection is active.

      Depending on device capabilities and user settings, the application may use device motion or proximity sensors to detect movement and trigger an alarm.

      Important:
      • You must enable Anti-Lift protection to use this feature.
      • The alarm may depend on sensor availability and device configuration.
      • Detection accuracy may vary between devices.
      • The feature is not a guaranteed theft prevention or recovery system.
      • Users should test the feature and configure its settings before relying on it.`
    },
    {
      title: "5. Permissions and Device Access",
      content: `The application may request permissions necessary to provide its features.

      These may include:

      • Usage Access: To identify when protected applications are being accessed.
      • Accessibility Service: If required by the enabled app-locking implementation.
      • Notification Permission: To display notifications related to protection and background services.
      • Foreground Service Permission: To maintain supported protection features while the application is running in the background.
      • Sensor Access: To detect phone movement or pickup activity.
      • Other device permissions: Where required for specific features.

      Permissions are used to provide the functionality described in the application. You can manage permissions through Android settings. Disabling required permissions may affect certain features.`
    },
    {
      title: "6. User Responsibilities",
      content: `You agree to use the application responsibly and lawfully.

      You must not:
      • Use the application to access another person's device without authorization.
      • Use its features for unlawful surveillance or harmful activities.
      • Attempt to modify, reverse engineer, or interfere with the application.
      • Misuse permissions or security features.
      • Attempt to bypass application restrictions for unauthorized purposes.

      You are responsible for your device, PIN, permissions, and application settings.`
    },
    {
      title: "7. Advertisements and Third-Party Services",
      content: `The application may display advertisements and use third-party services to support its development and maintenance.

      Third-party advertising and service providers may collect or process certain information according to their own privacy policies and applicable settings.

      Bismillah Technology does not control independent third-party services.`
    },
    {
      title: "8. Privacy and Data Protection",
      content: `We respect your privacy. The application may access device information, permissions, and sensors necessary to operate its features.

      The collection, processing, storage, and sharing of information are explained in our Privacy Policy.

      Please review our Privacy Policy:

      https://bismillahtechnologies.com/privacy-policy`
    },
    {
      title: "9. No Guarantee of Theft Prevention",
      content: `APP LOCKER With Phone Tracker is designed to provide additional device privacy and movement alerts.

      The Anti-Lift Alarm does not guarantee that theft will be prevented, detected in every situation, or that a lost or stolen device can be recovered.

      App Locker also cannot guarantee protection against every possible unauthorized access method.

      Users should not rely on this application as a replacement for Android security features or other appropriate security measures.`
    },
    {
      title: "10. Intellectual Property",
      content: `The application's original design, branding, graphics, interface, and software components are owned by or licensed to Bismillah Technology.

      You may not copy, distribute, modify, sell, or reproduce protected materials without appropriate authorization, except where permitted by applicable law.`
    },
    {
      title: "11. Disclaimer of Warranties",
      content: `The application is provided on an as-is and as-available basis to the extent permitted by law.

      We do not guarantee uninterrupted operation, error-free functionality, compatibility with every Android device, or continuous background protection.

      Device manufacturers, Android versions, battery optimization, permissions, and hardware limitations may affect application functionality.`
    },
    {
      title: "12. Limitation of Liability",
      content: `To the maximum extent permitted by applicable law, Bismillah Technology shall not be responsible for indirect or consequential damages arising from the use or inability to use the application.

      We are not responsible for theft, unauthorized device access, lost data, missed alarms, or device damage resulting from reliance on the application's features.

      Nothing in these terms excludes rights or liabilities that cannot legally be excluded under applicable law.`
    },
    {
      title: "13. Updates and Termination",
      content: `We may update, modify, suspend, or discontinue application features when necessary.

      Users may stop using the application at any time by uninstalling it.

      We may restrict access where necessary if these terms are seriously violated or the application is used unlawfully.`
    },
    {
      title: "14. Changes to These Terms",
      content: `We may revise these Terms and Conditions from time to time.

      Updated terms will be published on this page with a revised effective date. Continued use of the application after changes become effective constitutes acceptance of the revised terms to the extent permitted by law.`
    },
    {
      title: "15. Governing Law",
      content: `These terms are governed by the applicable laws of Pakistan, subject to mandatory consumer protection laws and rights applicable in the user's country or region.`
    },
    {
      title: "16. Contact Information",
      content: `Developer: Bismillah Technology

      Email: kutabshaiawan786@gmail.com

      Website: https://bismillahtechnologies.com

      Location: Rawalpindi, Pakistan`
    }
  ];

  return (
    <>
      <Helmet>
        <title>
          Terms & Conditions - APP LOCKER With Phone Tracker | Bismillah Technology
        </title>

        <meta
          name="description"
          content="Read the Terms and Conditions of APP LOCKER With Phone Tracker by Bismillah Technology. Learn about App Locker, Anti-Lift Alarm, permissions, user responsibilities and security features."
        />

        <link
          rel="canonical"
          href="https://bismillahtechnologies.com/app-locker-terms-and-conditions"
        />
      </Helmet>

      <main className="app-terms">
        <div className="app-terms-container">

          <header className="app-terms-header">
            <span className="app-terms-label">
              LEGAL INFORMATION
            </span>

            <h1>Terms & Conditions</h1>

            <h2>APP LOCKER With Phone Tracker</h2>

            <p>
              Please read these terms carefully before using our application.
            </p>

            <div className="app-terms-meta">
              <span>Developer: Bismillah Technology</span>
              <span>Effective Date: December 29, 2026</span>
            </div>
          </header>

          <div className="app-terms-intro">
            Welcome to APP LOCKER With Phone Tracker.
            These Terms and Conditions explain your rights,
            responsibilities, and the rules for using our
            application and its security features.
          </div>

          <div className="app-terms-features">
            <div>
              <span>🔒</span>
              <h3>App Locker</h3>
              <p>Protect selected apps with PIN security.</p>
            </div>

            <div>
              <span>🚨</span>
              <h3>Anti-Lift Alarm</h3>
              <p>Get an alarm when your protected phone is moved.</p>
            </div>
          </div>

          <div className="app-terms-sections">
            {sections.map((section, index) => (
              <section key={index} className="app-terms-section">
                <h3>{section.title}</h3>
                <p>{section.content}</p>
              </section>
            ))}
          </div>

          <footer className="app-terms-footer">
            <h3>Bismillah Technology</h3>

            <p>
              Thank you for choosing APP LOCKER With Phone Tracker.
            </p>

            <a href="mailto:kutabshaiawan786@gmail.com">
              Contact Support
            </a>

            <p className="app-terms-copyright">
              © {new Date().getFullYear()} Bismillah Technology.
              All rights reserved.
            </p>
          </footer>

        </div>
      </main>

      <style>{`
        .app-terms {
          min-height: 100vh;
          padding: 55px 20px;
          background: #f6f8fc;
          color: #202b3c;
        }

        .app-terms-container {
          max-width: 900px;
          margin: auto;
          padding: 45px;
          background: white;
          border-radius: 18px;
          box-shadow: 0 8px 35px rgba(20,35,60,.06);
        }

        .app-terms-header {
          text-align: center;
          padding-bottom: 30px;
          border-bottom: 1px solid #e8edf4;
        }

        .app-terms-label {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 30px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .app-terms-header h1 {
          margin: 20px 0 8px;
          color: #17243a;
          font-size: 36px;
        }

        .app-terms-header h2 {
          color: #2563eb;
          font-size: 21px;
        }

        .app-terms-header p {
          color: #64748b;
          line-height: 1.7;
        }

        .app-terms-meta {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px 25px;
          margin-top: 20px;
          color: #64748b;
          font-size: 13px;
        }

        .app-terms-intro {
          margin: 30px 0;
          padding: 20px;
          border-left: 4px solid #2563eb;
          border-radius: 8px;
          background: #f1f6ff;
          line-height: 1.8;
        }

        .app-terms-features {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin: 30px 0;
        }

        .app-terms-features > div {
          padding: 22px;
          border: 1px solid #e8edf4;
          border-radius: 12px;
          background: #fafcff;
        }

        .app-terms-features span {
          font-size: 28px;
        }

        .app-terms-features h3 {
          color: #17243a;
          margin-bottom: 8px;
        }

        .app-terms-features p {
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }

        .app-terms-section {
          padding: 20px 0;
          border-bottom: 1px solid #edf0f5;
        }

        .app-terms-section h3 {
          margin: 0 0 14px;
          color: #17243a;
          font-size: 19px;
        }

        .app-terms-section p {
          margin: 0;
          color: #526176;
          font-size: 15px;
          line-height: 1.9;
          white-space: pre-line;
        }

        .app-terms-footer {
          margin-top: 40px;
          padding-top: 25px;
          border-top: 1px solid #e8edf4;
          text-align: center;
        }

        .app-terms-footer h3 {
          color: #17243a;
        }

        .app-terms-footer p {
          color: #64748b;
        }

        .app-terms-footer a {
          display: inline-block;
          margin: 10px 0;
          color: #2563eb;
          font-weight: 600;
          text-decoration: none;
        }

        .app-terms-copyright {
          margin-top: 25px;
          font-size: 13px;
        }

        @media(max-width: 600px) {
          .app-terms {
            padding: 20px 12px;
          }

          .app-terms-container {
            padding: 25px 18px;
          }

          .app-terms-header h1 {
            font-size: 28px;
          }

          .app-terms-features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default AppLockerTerms;
