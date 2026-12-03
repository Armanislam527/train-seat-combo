import { usePageMeta } from "./usePageMeta.js";

export default function TermsOfService() {
  usePageMeta("Terms of Service — Train Seat Checker");
  return (
    <main className="wrap policy-page">
      <header className="policy-heading">
        <p className="eyebrow">Train Seat Checker</p>
        <h1 className="app-title">Terms of Service</h1>
        <p className="section-intro">Last updated: November 12, 2026</p>
      </header>

      <div className="policy-content">
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) apply to your use of the
          Train Seat mobile application (&ldquo;the app&rdquo;). By installing or
          using the app, you agree to these Terms. If you do not agree, do not
          use the app.
        </p>

        <section>
          <h2>1. About the app</h2>
          <p>
            Train Seat provides tools to view train schedules and seat-availability
            information and to access the Bangladesh Railway e-ticketing website at
            <a href="https://eticket.railway.gov.bd/"> eticket.railway.gov.bd</a>{" "}
            through an embedded web browser (WebView).
          </p>
          <p>
            Train Seat is an independent application. It is not operated by,
            affiliated with, or endorsed by Bangladesh Railway, Shohoz, or any
            government agency. Names and services belonging to third parties remain
            the property of their respective owners.
          </p>
        </section>

        <section>
          <h2>2. Informational purpose and tickets</h2>
          <p>
            Schedules, routes, fares, and seat-availability information are
            provided for convenience and may be incomplete, delayed, or
            inaccurate. Availability can change at any time. The app does not
            guarantee that a train runs as shown, that a seat is available, or
            that a displayed fare or route is current.
          </p>
          <p>
            The app does not issue or guarantee railway tickets. A ticket is
            booked only through the official Bangladesh Railway e-ticketing
            service, subject to that service&apos;s rules and confirmation. Always
            verify journey details, availability, fare, and booking status on the
            official service before making travel decisions or payments.
          </p>
        </section>

        <section>
          <h2>3. Third-party services</h2>
          <p>
            When you use the Bangladesh Railway e-ticketing service, your use is
            subject to that service&apos;s terms, privacy notices, and availability.
            Information you enter there, including account, passenger, journey,
            booking, or payment details, is handled by Bangladesh Railway and its
            service providers under their practices. Train Seat does not control or
            take responsibility for third-party websites, services, content,
            transactions, or policies.
          </p>
          <p>
            The app may display non-personalized advertisements provided by Google
            AdMob. Such ads and related data processing are subject to Google&apos;s
            terms and policies.
          </p>
        </section>

        <section>
          <h2>4. Your responsibilities</h2>
          <p>You agree to:</p>
          <ul>
            <li>Use the app only for lawful purposes and in accordance with these Terms.</li>
            <li>Provide accurate information when using the Railway e-ticketing service.</li>
            <li>Keep your Railway account credentials and device secure, and promptly sign out when appropriate.</li>
            <li>Not misuse, disrupt, or attempt to interfere with the app, its services, or third-party services.</li>
            <li>Follow all applicable rules and terms when booking or travelling.</li>
          </ul>
          <p>
            You are responsible for activity performed through your device and any
            account you use with a third-party service.
          </p>
        </section>

        <section>
          <h2>5. Privacy</h2>
          <p>
            Use of the app is also subject to the Train Seat Privacy Policy. The
            app may store Railway authentication or session values on your device
            to support Railway-related features. Clearing app data or uninstalling
            the app may remove locally stored data, but does not delete
            information held by Bangladesh Railway, Google, or other third parties.
            Review the Privacy Policy for details.
          </p>
        </section>

        <section>
          <h2>6. Availability and changes</h2>
          <p>
            We may update, suspend, or discontinue any part of the app at any
            time, including to maintain or improve it. Features may depend on data
            or services operated by third parties, which may change or become
            unavailable without notice.
          </p>
        </section>

        <section>
          <h2>7. Disclaimer</h2>
          <p>
            The app is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis to the extent permitted by law. We do not warrant that the app
            will be uninterrupted, error-free, secure, or that its information
            will always be accurate or current. Nothing in these Terms excludes
            rights or remedies that cannot lawfully be excluded.
          </p>
        </section>

        <section>
          <h2>8. Limitation of liability</h2>
          <p>
            To the extent permitted by applicable law, Train Seat and its
            developer are not liable for indirect or consequential loss, or for
            loss arising from inaccurate or unavailable schedule or seat
            information, missed journeys, unsuccessful bookings, payment issues,
            or the acts or omissions of third-party services. This does not limit
            liability that cannot lawfully be limited.
          </p>
        </section>

        <section>
          <h2>9. Changes to these Terms</h2>
          <p>
            These Terms may be updated when the app or its services change. The
            latest version should be made available through the app&apos;s store listing
            or the website where these Terms are published. Continued use of the
            app after updated Terms are made available means you accept the updated
            Terms, to the extent permitted by law.
          </p>
        </section>

        <section>
          <h2>10. Contact</h2>
          <p>
            For questions about these Terms, use the developer contact information
            shown on the Train Seat Google Play listing.
          </p>
        </section>
      </div>
    </main>
  );
}
