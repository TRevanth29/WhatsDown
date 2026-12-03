import React from "react";
import createCode from "../../assets/illustrations/step-create-code.png";
import shareCode from "../../assets/illustrations/step-share-code.png";
import stepChat from "../../assets/illustrations/step-chat.png";
import noNotifications from "../../assets/illustrations/no-notifications.png";
import encryption from "../../assets/illustrations/encryption.png";
import tabCloses from "../../assets/illustrations/tab-closes.png";

// ===== 1. SHOW THE ILLUSTRATED WALKTHROUGH =====

// The six section illustrations share a size and load when they are near the screen.
function Illustration({ src, alt }) {
  return <img className="section-art" src={src} alt={alt} width="1448" height="1086" loading="lazy" />;
}

export function RoomSteps({ children }) {
  return (
    <section className="page-width section-band" id="how-it-works">
      <h2>How it works</h2>
      {/* Put the practice demo above the instructions. */}
      {children}

      <ol className="steps">
        <li>
          <div>
            <h3>Create a code</h3>
            <p>Open the chat and select Create room. You’ll get a short code like <code>K7P-92X</code>.</p>
          </div>
          <Illustration src={createCode} alt="A hand holds a blank paper ticket." />
        </li>
        <li>
          <div>
            <h3>Join from another tab</h3>
            <p>Open chat again in the same browser and enter your code. The group chat can sit this one out.</p>
          </div>
          <Illustration src={shareCode} alt="Two people pass a paper ticket from hand to hand." />
        </li>
        <li>
          <div>
            <h3>Send a message</h3>
            <p>When both tabs say they’re connected, send a message in one and read it in the other.</p>
          </div>
          <Illustration src={stepChat} alt="Two people talk through tin cans connected by a string across a wall." />
        </li>
      </ol>
    </section>
  );
}

// ===== 2. EXPLAIN THE PARODY AND PRIVACY =====

// List familiar chat features that WhatsDown leaves out.
export function Exclusions() {
  return (
    <section className="page-width section-band split-section">
      <h2>What we don’t do</h2>
      <div className="illustrated-row">
        <ul className="ruled-list">
          <li><strong>Push notifications.</strong> The bell is in a sock.
            <p>Come back to the tab when you’re ready to check the conversation.</p>
          </li>
          <li><strong>Read receipts.</strong> You can overthink the silence yourself.
            <p>Reply at your own pace. The chat can handle a little silence.</p>
          </li>
          <li><strong>Cloud backups.</strong> We left the cloud out of it.
            <p>Closing your tab clears its copy of the transcript.</p>
          </li>
        </ul>
        <Illustration src={noNotifications} alt="A bell wrapped in a sock." />
      </div>
    </section>
  );
}

// Describe the chat's privacy and link to the matching demo step.
export function Privacy({ practiceStep }) {
  return (
    <section className="privacy-band" id="privacy">
      <div className="page-width section-band">
        <h2>Honest privacy</h2>
        <div className="privacy-notes">
          <article>
            <h3>Browser encryption</h3>
            <p>Your browser encrypts each message before it leaves the sender’s tab. The short room code can be guessed, so keep sensitive conversations elsewhere.</p>
            <Illustration src={encryption} alt="An envelope sits inside a locked box." />
          </article>
          <article>
            <h3>Chat history lives in the tab</h3>
            <p>Closing or reloading will clear your tab’s chat. Your peer can still have their copy or take a screenshot.</p>
            <a className="demo-link" href={practiceStep === "preview" ? "#demo-close" : "#room-demo"}>
              Try the tab-closing simulation
            </a>
            <Illustration src={tabCloses} alt="A browser tab turns into paper scraps and blows away." />
          </article>
        </div>
      </div>
    </section>
  );
}

// ===== 3. SHOW THE COMMON QUESTIONS =====

// HTML details let visitors open each answer with a mouse or keyboard.
export function Faq() {
  return (
    <section className="page-width section-band split-section" id="faq">
      <h2>FAQ</h2>
      <div className="faq-answers">
        <details>
          <summary>Do I need an account?</summary>
          <p>No. A room code is all you need.</p>
        </details>
        <details>
          <summary>Can I try it by myself?</summary>
          <p>Yes. Open two tabs in the same browser profile at the same site address. Create a code in one tab and join with it in the other.</p>
        </details>
        <details>
          <summary>What happens in the practice demo?</summary>
          <p>It checks your room code and shows a sample conversation on this page. Any text you add stays in the preview and disappears when you clear it or reload.</p>
        </details>
        <details>
          <summary>Can I recover a closed chat?</summary>
          <p>No. Each tab keeps its chat in memory. Closing or reloading it clears the transcript for that tab.</p>
        </details>
      </div>
    </section>
  );
}
