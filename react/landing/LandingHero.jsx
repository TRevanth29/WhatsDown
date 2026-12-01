import React from "react";
import desk from "../../assets/illustrations/hero-desk.png";

// ===== 1. SHOW THE MAIN LINK AND EXAMPLE TICKET =====

export default function LandingHero() {
  return (
    <section className="hero">
      {/* Keep the paper texture behind the headline and ticket. */}
      <img
        className="hero-desk"
        src={desk}
        alt="A pink desk with torn ticket stubs, a paperclip, a pencil, and a coffee ring."
        width="960"
        height="540"
        fetchPriority="high"
      />

      <div className="page-width hero-layout">
        {/* Open a separate tab so the visitor can keep this page visible. */}
        <div className="hero-copy">
          <h1>A chat app with an <span>exit strategy.</span></h1>
          <p>One room code. Two people. Nobody has to “circle back” to a chat from last semester.</p>
          <a className="action" href="./chat.html" target="_blank" rel="noopener">
            Open chat <small>(opens in a new tab)</small>
          </a>
        </div>

        {/* Use real text so the example room code can be selected and copied. */}
        <div className="room-ticket">
          <p className="ticket-label">Example room ticket</p>
          <p className="ticket-code">K7P-92X</p>
          <p className="ticket-stub ticket-label">Admit two <span>Keep the code private</span></p>
        </div>
      </div>
    </section>
  );
}
