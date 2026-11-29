import { usePageMeta } from "./usePageMeta.js";
import playStoreBadge from "../assets/google-play-badge-logo-svgrepo-com.svg";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=tech.trainseatchecker";

export default function CommunityPage() {
  usePageMeta(
    "Get the Seat Combo App — Google Play",
    "Download the Seat Combo app from Google Play to search Bangladesh train timetables, check seat pairs, and track train seats on the go.",
  );
  return (
    <main className="wrap community-page">
      <section className="community-card" aria-labelledby="community-title">
        <p className="eyebrow">Get the full experience</p>
        <h1 id="community-title" className="app-title">
          Download the app
          <br />
          <span>for the best Seat Combo experience.</span>
        </h1>
        <p className="section-intro">
          Install Seat Combo from Google Play to search Bangladesh train
          timetables, check ticketable seat pairs, and track your seat on the
          go. Join our community to share feedback and help us improve the app.
        </p>
        <a
          className="community-button"
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="play-badge"
            src={playStoreBadge}
            alt="Get it on Google Play"
          />
        </a>
        <p className="community-email">
          Community email:{" "}
          <a href="mailto:trainseatchecker@googlegroups.com">
            trainseatchecker@googlegroups.com
          </a>
        </p>
      </section>
    </main>
  );
}
