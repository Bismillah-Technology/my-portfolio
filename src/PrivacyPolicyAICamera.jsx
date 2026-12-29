
import React from "react";
import { Helmet } from "react-helmet-async";

const PrivacyPolicyAICamera = () => {
  const appName = "AI Advanced Beauty & Filter";
  const lastUpdated = "December 30, 2026";

  return (
    <>
      <Helmet>
        <title>Privacy Policy | {appName}</title>
        <meta
          name="description"
          content="Read the Privacy Policy for AI Advanced Beauty & Filter. Learn how camera access, live beauty effects, makeup filters, photos, advertising ID, and personal information are handled."
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <main>
        {/* Page Header */}
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">LEGAL & PRIVACY</span>

            <h1>
              Privacy <span className="gradient-text">Policy</span>
            </h1>

            <p>
              Your privacy matters to us. This Privacy Policy explains
              how AI Advanced Beauty & Filter accesses and uses information
              when you use live camera, beauty effects, makeup filters,
              and photo features.
            </p>
          </div>
        </section>

        {/* Privacy Content */}
        <section className="section">
          <div className="container">
            <article className="prose">
              <div className="article-meta">
                <span>Application: {appName}</span>
                <br />
                <span>Developer: Bismillah Technology</span>
                <br />
                <span>Last Updated: {lastUpdated}</span>
              </div>

              <p>
                Welcome to <strong>{appName}</strong>, developed by
                Bismillah Technology. This application provides camera-based
                beauty effects, live visual filters, makeup effects, and
                photo-related features.
              </p>

              <p>
                By using the application, you acknowledge that you have
                read this Privacy Policy. Please review the information
                below to understand how permissions and information are
                handled.
              </p>

              <h2>1. Camera Permission</h2>

              <p>
                Our application requests access to your device camera
                through the Android CAMERA permission. Camera access is
                necessary to provide the main camera functionality,
                including:
              </p>

              <ul>
                <li>Live camera preview.</li>
                <li>Real-time beauty filters and visual effects.</li>
                <li>Makeup effects and appearance enhancements.</li>
                <li>Applying filters while using the camera.</li>
                <li>Capturing photos using available camera features.</li>
              </ul>

              <p>
                The camera is accessed when you choose to use camera
                features. You can allow or deny camera permission through
                Android permission settings. If permission is denied,
                camera-dependent features may not work.
              </p>

              <h2>2. Live Beauty Filters and Makeup Effects</h2>

              <p>
                The application allows users to preview and apply beauty
                filters, makeup effects, and visual enhancements through
                the live camera experience.
              </p>

              <p>
                Camera frames may be processed to display the selected
                effects. The processing method depends on the specific
                feature and technology used by the application.
              </p>

              <h2>3. Photos and Camera Content</h2>

              <p>
                You may use the camera to capture photos and apply
                available visual effects. Photos created or selected
                through the application are handled according to the
                features you use and the actions you choose.
              </p>

              <p>
                You remain responsible for the photos and other content
                you create, edit, save, or share using the application.
              </p>

              <h2>4. Personal Information</h2>

              <p>
                We do not require you to create an account or provide
                your name, phone number, or email address to access the
                basic camera and beauty filter features.
              </p>

              <p>
                However, certain information may be processed by
                advertising providers or other integrated services,
                as described in this Privacy Policy.
              </p>

              <h2>5. Advertising ID and Advertisements</h2>

              <p>
                Our application may use Google AdMob or other advertising
                services to display advertisements. The application
                declares the Google Advertising ID permission
                (com.google.android.gms.permission.AD_ID) for applicable
                advertising functionality.
              </p>

              <p>
                Depending on device settings, consent, and applicable
                requirements, advertising providers may process information
                such as:
              </p>

              <ul>
                <li>Google Advertising ID or other advertising identifiers.</li>
                <li>Device information and advertising-related signals.</li>
                <li>Ad impressions, clicks, and interactions.</li>
                <li>App usage and diagnostic information.</li>
              </ul>

              <p>
                Advertising providers may use this information for
                advertising delivery, frequency control, measurement,
                fraud prevention, and other permitted purposes.
              </p>

              <h2>6. Third-Party Services</h2>

              <p>
                The application may integrate third-party services,
                including Google AdMob and Google Play services.
                These services may independently collect or process
                information according to their own privacy policies.
              </p>

              <p>
                For more information about Google's privacy practices,
                please visit:
              </p>

              <p>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Privacy Policy
                </a>
              </p>

              <h2>7. Data Security</h2>

              <p>
                We take reasonable measures to protect information
                associated with the application. However, no method
                of electronic storage or internet transmission can
                be guaranteed to be completely secure.
              </p>

              <p>
                Information processed by third-party providers is also
                subject to their respective security practices and
                privacy policies.
              </p>

              <h2>8. Data Retention and Deletion</h2>

              <p>
                Information handled by the application or its integrated
                services may be retained for as long as necessary for
                the relevant functionality, legal requirements, or
                purposes described in this policy.
              </p>

              <p>
                You can manage application permissions through your
                Android device settings. Advertising-related data
                retention and deletion may also depend on the relevant
                third-party provider.
              </p>

              <h2>9. Children's Privacy</h2>

              <p>
                Our application is not intended to knowingly collect
                personal information from children. We do not knowingly
                request personal contact details from children to use
                the basic camera features.
              </p>

              <p>
                If you believe that personal information has been
                provided through the application inappropriately,
                please contact us.
              </p>

              <h2>10. Your Privacy Choices</h2>

              <p>
                You have control over certain permissions and settings
                on your device. You can:
              </p>

              <ul>
                <li>Allow or revoke camera permission.</li>
                <li>Manage advertising and privacy settings on your device.</li>
                <li>Choose whether to capture, save, or share photos.</li>
                <li>Stop using the application at any time.</li>
              </ul>

              <h2>11. Changes to This Privacy Policy</h2>

              <p>
                We may update this Privacy Policy when application
                features, integrated services, or applicable legal
                requirements change. Any updated version will be
                published on this page with a revised update date.
              </p>

              <h2>12. Contact Us</h2>

              <p>
                If you have questions, concerns, or requests regarding
                this Privacy Policy or the handling of information
                associated with our application, you can contact
                Bismillah Technology through our website.
              </p>

              <p>
                <strong>Developer:</strong> Bismillah Technology
                <br />
                <strong>Application:</strong> {appName}
                <br />
                <strong>Website:</strong>{" "}
                <a
                  href="https://bismillahtechnologies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  bismillahtechnologies.com
                </a>
              </p>

              <div className="notice-panel">
                <h2>Privacy Matters</h2>
                <p>
                  We aim to provide a transparent camera and beauty
                  filter experience. Please review the permissions
                  requested by the application and manage your privacy
                  preferences through your Android device settings.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export default PrivacyPolicyAICamera;
