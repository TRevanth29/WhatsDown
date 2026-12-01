import React, { useEffect, useRef, useState } from "react";
import { formatRoomCode } from "../room/formatRoomCode.js";

// ===== 1. KEEP THE PRACTICE DATA IN MEMORY =====

// These messages are preset examples for every new practice room.
const sampleMessages = [
  { sender: "Sample peer", text: "Did you finish the slides?" },
  { sender: "Sample reply", text: "I’m on the last one." },
];

const ticketStatus = {
  entry: "Waiting for a code.",
  preview: "Code accepted.",
  cleared: "Code and messages cleared.",
};

export default function PracticeRoom({ step, setStep }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const activeControl = useRef(null);
  const transcript = useRef(null);
  const previousStep = useRef(step);

  // Move focus after a visitor changes steps. On first load, leave focus alone.
  useEffect(() => {
    if (previousStep.current !== step) {
      activeControl.current.focus();
      previousStep.current = step;
    }
  }, [step]);

  // Keep the newest message in view when the transcript fills up.
  useEffect(() => {
    if (transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [messages]);

  // ===== 2. CHECK THE CODE =====

  // Remember the typed code and clear the old error.
  function handleCodeChange(event) {
    setCode(event.target.value);
    setError("");
  }

  // Insert an unformatted example so visitors can try checking it.
  function fillExampleCode() {
    setCode("k7p92x");
    setError("");
    activeControl.current.focus();
  }

  // Validate the code and replace the form with a sample conversation.
  function openPracticeRoom(event) {
    event.preventDefault();
    const formattedCode = formatRoomCode(code);

    if (!formattedCode) {
      setError(code.trim()
        ? "Use six letters or digits, with a hyphen only between the groups. Try K7P-92X."
        : "Enter a room code or use the example code.");
      activeControl.current.focus();
      return;
    }

    setCode(formattedCode);
    setMessages(sampleMessages);
    setError("");
    setStep("preview");
  }

  // ===== 3. ADD A MESSAGE OR CLEAR THE ROOM =====

  // Remember the typed message and clear the old error.
  function handleMessageChange(event) {
    setMessage(event.target.value);
    setError("");
  }

  // Save a non-blank message and clear the field for the next one.
  function addPracticeMessage(event) {
    event.preventDefault();
    const text = message.trim();

    if (!text) {
      setError("Type a sample message before adding it.");
      activeControl.current.focus();
      return;
    }

    setMessages([...messages, { sender: "You", text }]);
    setMessage("");
    setError("");
    activeControl.current.focus();
  }

  // Erase the code and messages without closing the actual browser tab.
  function closePracticeRoom() {
    setCode("");
    setMessage("");
    setMessages([]);
    setError("");
    setStep("cleared");
  }

  // Return to the code form after the visitor reads the confirmation.
  function restartPractice() {
    setStep("entry");
  }

  // ===== 4. SHOW THE CURRENT STEP =====

  return (
    <section id="room-demo" className="practice-room" tabIndex={-1} aria-labelledby="practice-title">
      <p className="ticket-label">Practice demo</p>
      <h3 id="practice-title">Try a room code</h3>
      <p>Check a code, add a sample message, then see what closing the tab would clear.</p>

      <div className="practice-layout">
        <div>
          {/* Start by asking for a code or filling in the example. */}
          {step === "entry" && (
            <form onSubmit={openPracticeRoom} noValidate>
              <label htmlFor="demo-code">Room code</label>
              <p className="practice-hint" id="practice-hint">Enter six letters or digits. The hyphen is optional.</p>
              <input
                className="room-field"
                id="demo-code"
                ref={activeControl}
                value={code}
                onChange={handleCodeChange}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                aria-describedby="practice-hint"
                aria-invalid={Boolean(error)}
                required
              />
              <div className="d-flex flex-wrap gap-2">
                <button className="action" type="submit">Check code</button>
                <button className="action secondary-action" type="button" onClick={fillExampleCode}>Use example code</button>
              </div>
            </form>
          )}

          {/* An accepted code unlocks the message form. */}
          {step === "preview" && (
            <>
              <form onSubmit={addPracticeMessage} noValidate>
                <label htmlFor="demo-message">Sample message</label>
                <p className="practice-hint" id="practice-limit">Up to 160 characters.</p>
                <input
                  className="room-field"
                  id="demo-message"
                  ref={activeControl}
                  value={message}
                  onChange={handleMessageChange}
                  maxLength={160}
                  autoComplete="off"
                  aria-describedby="practice-limit"
                  aria-invalid={Boolean(error)}
                  required
                />
                <button className="action" type="submit">Add sample message</button>
              </form>
              <button className="action secondary-action" id="demo-close" type="button" onClick={closePracticeRoom}>
                Simulate closing the tab
              </button>
            </>
          )}

          {/* Confirm the room was cleared and offer a fresh start. */}
          {step === "cleared" && (
            <>
              <h4>Preview cleared</h4>
              <p>The code and sample messages are gone. Your browser tab is still open.</p>
              <button className="action" ref={activeControl} type="button" onClick={restartPractice}>Start over</button>
            </>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}
        </div>

        {/* Show the ticket at every step and the transcript while it is open. */}
        <div>
          <div className="practice-ticket" role="status">
            <p className="ticket-label">Room ticket</p>
            <p className="ticket-code">{step === "preview" ? code : "— — —"}</p>
            <p>{ticketStatus[step]}</p>
          </div>
          {step === "preview" && (
            <section className="practice-conversation" aria-labelledby="transcript-title">
              <h4 id="transcript-title">Practice conversation</h4>
              <ol className="transcript" ref={transcript} tabIndex={0}>
                {messages.map((entry, index) => (
                  <li key={index}><strong>{entry.sender}</strong> {entry.text}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
