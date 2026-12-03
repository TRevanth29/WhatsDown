import React, { useState } from "react";
import PracticeRoom from "../practice/PracticeRoom.jsx";
import LandingHero from "./LandingHero.jsx";
import { Exclusions, Faq, Privacy, RoomSteps } from "./LandingSections.jsx";

// ===== 1. PUT THE LANDING SECTIONS TOGETHER =====

export default function LandingPage() {
  // Share the demo step so the privacy link can jump to the right control.
  const [practiceStep, setPracticeStep] = useState("entry");

  return (
    <>
      {/* Jump to sections on this page. The hero opens chat. */}
      <header className="page-width site-header d-flex flex-wrap gap-3">
        <a className="wordmark" href="#top">WhatsDown<span>.</span></a>
        <nav className="site-nav d-flex flex-wrap gap-3" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#privacy">Privacy</a>
          <a href="#faq">FAQ</a>
        </nav>
      </header>

      <main>
        <LandingHero />

        {/* Introduce the project before the illustrated walkthrough. */}
        <section className="page-width section-band split-section">
          <h2>What it is</h2>
          <div className="intro">
            <p>WhatsDown is a college parody of WhatsApp. Open two tabs in the same browser and join both with one room code. No accounts, no profile pictures, and no need to decide whether that photo from 2019 still looks like you.</p>
            <a className="demo-link" href="#room-demo">Try the demo</a>
          </div>
        </section>

        <RoomSteps>
          <PracticeRoom step={practiceStep} setStep={setPracticeStep} />
        </RoomSteps>
        <Exclusions />
        <Privacy practiceStep={practiceStep} />
        <Faq />
      </main>

      {/* Credit the college project and link back to the header. */}
      <footer className="page-width site-footer d-flex flex-wrap gap-3">
        <p><strong>WhatsDown.</strong> College project and unofficial WhatsApp parody.</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
