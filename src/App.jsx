import { Link, Navigate, Route, Routes } from "react-router-dom";
import { usePageMeta } from "./usePageMeta.js";
import CommunityPage from "./CommunityPage.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import TermsOfService from "./TermsOfService.jsx";
import TrainTimetable, { BlockedSeatPairs } from "./TrainTimetable.jsx";
import app from "../assets/app.png";
function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img src={app} alt="" />
    </span>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap topbar">
        <Link className="brand" to="/" aria-label="Train Seat Checker home">
          <BrandMark />
          Train Seat Checker
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link className="timetable-link" to="/app">Train timetable</Link>
          <Link to="/blocked-pairs">Blocked pairs</Link>
          <a
            className="nav-cta"
            href="https://play.google.com/store/apps/details?id=tech.trainseatchecker"
            target="_blank"
            rel="noreferrer"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Link className="brand" to="/">
          <BrandMark />
          Train Seat Checker
        </Link>
        <div className="footer-links">
          <Link className="footer-link" to="/terms-of-service">
            Terms of Service
          </Link>
          <Link className="footer-link" to="/privacy-policy">
            Privacy Policy
          </Link>
          <a
            className="footer-link"
            href="mailto:trainseatchecker.tech@gmail.com"
          >
            Contact
          </a>
          <div className="social-links" aria-label="Social media">
            <a
              href="https://www.facebook.com/profile.php?id=61596487109406"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@TrainseatChecker"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/144169809/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
        <span>Made for Bangladesh rail journeys.</span>
      </div>
    </footer>
  );
}

function PageLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function LandingPage() {
  usePageMeta(
    "Train Seat Checker — Bangladesh Train Timetable & Seat Finder",
    "Plan your journey with Train Seat Checker — the train seat checker and train ticket finder for Bangladesh Railway. Search train timetables, track train seats, and find ticketable seat pairs.",
  );
  return (
    <PageLayout>
      <main>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">Plan your journey with Bangladesh Railway</p>
            <h1 id="hero-title">
              Every seat pair.
              <br />
              <span>One simple journey.</span>
            </h1>
            <p className="hero-copy">
              Your train seat checker and ticket finder for Bangladesh
              Railway. Find your train, track train seats, and discover
              ticketable seat pairs — making your journey easier.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/app">
                Explore the timetable
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <a className="text-link" href="#features">
                Meet the app <span>↓</span>
              </a>
            </div>
            <p className="hero-note">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="m9 12 2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Timetables at a glance. Seat availability when you’re signed in.
            </p>
          </div>

          <div
            className="showcase"
            aria-label="Preview of the Train Seat Checker mobile app"
          >
            <div className="floating-tag tag-one">
              <span aria-hidden="true">↗</span>
              <div>
                <strong>More ways to go</strong>
                <span>Explore seat combinations</span>
              </div>
            </div>
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <span>●●●　◖　▰</span>
                </div>
                <div className="app-heading">
                  <BrandMark />
                  <div>
                    <strong>Train Seat Checker</strong>
                    <small>Bangladesh rail, made clearer</small>
                  </div>
                </div>
                <h2 className="screen-title">Where to next?</h2>
                <p className="screen-caption">Find your journey, your way.</p>
                <div className="search-card">
                  <div className="route-stop">
                    <span className="route-symbol from" />
                    <div>
                      <span>From</span>
                      <strong>Dhaka</strong>
                    </div>
                  </div>
                  <div className="route-divider" />
                  <div className="route-stop">
                    <span className="route-symbol to" />
                    <div>
                      <span>To</span>
                      <strong>Rajshahi</strong>
                    </div>
                  </div>
                  <div className="screen-options">
                    <div className="option">
                      <span>TRAVEL DATE</span>
                      <strong>Today</strong>
                    </div>
                    <div className="option">
                      <span>SEAT CLASS</span>
                      <strong>Shovon Chair</strong>
                    </div>
                  </div>
                  <div className="screen-search">Show seat combinations</div>
                </div>
                <div className="screen-result">
                  <div className="result-head">
                    <span>YOUR JOURNEY</span>
                    <strong>Train timetable</strong>
                  </div>
                  <div className="result-route">
                    <span>Dhaka</span>
                    <i />
                    <span>Rajshahi</span>
                  </div>
                  <p className="result-meta">
                    Train schedules · Stop-by-stop routes
                  </p>
                </div>
              </div>
            </div>
            <div className="floating-tag tag-two">
              <span aria-hidden="true">▦</span>
              <div>
                <strong>See every stop</strong>
                <span>Plan beyond the endpoints</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="wrap features"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Made for the journey</p>
            <h2 id="features-title">Just what you need to get going.</h2>
            <p className="section-intro">
              A simple companion for finding trains and making sense of the
              route ahead.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature">
              <span className="feature-icon" aria-hidden="true">⌕</span>
              <h3>Plan your journey</h3>
              <p>
                Choose your stations, travel date, and seat class to find your
                train.
              </p>
            </article>
            <article className="feature">
              <span className="feature-icon" aria-hidden="true">⌁</span>
              <h3>Find train seats</h3>
              <p>
                Track your seat options — check ticketable combinations between
                stops along your journey.
              </p>
            </article>
            <article className="feature">
              <span className="feature-icon" aria-hidden="true">▤</span>
              <h3>Know the timetable</h3>
              <p>
                Look up Bangladesh Railway train names, numbers, operating
                days, and stop-by-stop schedules.
              </p>
            </article>
          </div>
        </section>

        <section
          className="steps"
          id="how-it-works"
          aria-labelledby="steps-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Three small steps</p>
              <h2 id="steps-title">Make your journey easier, step by step.</h2>
              <p className="section-intro">
                From choosing a route to finding a train that fits.
              </p>
            </div>
            <div className="step-grid">
              <article className="step">
                <span className="step-number">01 / YOUR ROUTE</span>
                <h3>Pick your stations</h3>
                <p>Choose where you’re starting, where you’re going, and when.</p>
              </article>
              <article className="step">
                <span className="step-number">02 / YOUR TRAIN</span>
                <h3>Explore the options</h3>
                <p>
                  See trains that run your route and the stations along the way.
                </p>
              </article>
              <article className="step">
                <span className="step-number">03 / YOUR SEAT</span>
                <h3>Find your seat</h3>
                <p>
                  Check available station-to-station train tickets with your
                  railway session before you book your seat.
                </p>
              </article>
            </div>
            <Link className="button steps-button" to="/app">
              Find your train
            </Link>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}

function AppPage() {
  usePageMeta(
    "Bangladesh Train Timetable & Schedule — Train Seat Checker",
    "Train seat checker and train ticket finder for Bangladesh Railway. Search the Bangladesh train list, view train schedules and stop-by-stop timings, and track your seat with real-time train seat tracking.",
  );
  return (
    <PageLayout>
      <main className="wrap app-page">
        <section className="section-heading">
          <p className="eyebrow">Try it here</p>
          <h1 className="app-title">Find your train.</h1>
          <p className="section-intro">
            Search the Bangladesh train list and explore a train’s full route
            and schedule, or browse shared seat pairs without allocation.
          </p>
        </section>
        <TrainTimetable />
      </main>
    </PageLayout>
  );
}

function BlockedPairsPage() {
  usePageMeta(
    "Blocked Train Seat Pairs — Train Seat Checker",
    "Browse Bangladesh train station pairs reported as having no seat allocation, shared by train and seat type.",
  );
  return (
    <PageLayout>
      <main className="wrap app-page">
        <section className="section-heading">
          <p className="eyebrow">Shared reports</p>
          <h1 className="app-title">Seat pairs without allocation.</h1>
          <p className="section-intro">
            Browse train station pairs reported as having no seat allocation,
            shared here by train and seat type.
          </p>
        </section>
        <BlockedSeatPairs />
      </main>
    </PageLayout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/app" element={<AppPage />} />
      <Route path="/blocked-pairs" element={<BlockedPairsPage />} />
      <Route
        path="/community"
        element={
          <PageLayout>
            <CommunityPage />
          </PageLayout>
        }
      />
      <Route
        path="/terms-of-service"
        element={
          <PageLayout>
            <TermsOfService />
          </PageLayout>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <PageLayout>
            <PrivacyPolicy />
          </PageLayout>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
