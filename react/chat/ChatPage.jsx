import React, { useRef, useState } from "react";
import { formatRoomCode } from "../room/formatRoomCode.js";

// ===== 1. KEEP TRACK OF THE FORM =====

export default function ChatPage() {
  // Remember what the visitor typed, which code they opened, and any error.
  const [enteredCode, setEnteredCode] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [error, setError] = useState("");
  const codeInput = useRef(null);

  // ===== 2. RESPOND TO TYPING AND SUBMISSION =====

  // Clear old feedback as soon as the visitor edits the code.
  function handleCodeChange(event) {
    setEnteredCode(event.target.value);
    setError("");
  }

  // Prevent a page reload and show either the accepted code or an error.
  function handleOpenRoom(event) {
    event.preventDefault();
    const formattedCode = formatRoomCode(enteredCode);

    if (!formattedCode) {
      setError("Enter six letters or digits, like K7P-92X.");
      codeInput.current.focus();
      return;
    }

    setEnteredCode(formattedCode);
    setRoomCode(formattedCode);
    setError("");
  }

  // ===== 3. DRAW THE PAGE =====

  return (
    <div className="page-width">
      {/* Let visitors return to the landing page from this tab. */}
      <header className="chat-header d-flex flex-wrap gap-2">
        <strong>WhatsDown.</strong>
        <a href="./index.html">Back to the landing page</a>
      </header>

      <main className="chat-layout">
        {/* Let the visitor type and check a code without leaving the page. */}
        <section>
          <h1>Open a room.</h1>
          <form className="room-form" onSubmit={handleOpenRoom} noValidate>
            <label htmlFor="room-code">Room code</label>
            <p id="room-hint">Enter six letters or digits, like <code>K7P-92X</code>.</p>
            <div className="room-controls d-flex flex-wrap gap-2">
              <input
                className="room-field"
                id="room-code"
                ref={codeInput}
                value={enteredCode}
                onChange={handleCodeChange}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                aria-describedby={error ? "room-hint room-error" : "room-hint"}
                aria-invalid={Boolean(error)}
                required
              />
              <button className="action" type="submit">Open room</button>
            </div>
            {error && <p className="form-error" id="room-error" role="alert">{error}</p>}
          </form>
        </section>

        {/* Announce the room summary when a code is accepted. */}
        <section className="room-summary" aria-labelledby="room-summary-title">
          <h2 id="room-summary-title">Current room</h2>
          <div role="status">
            <p className="current-room">{roomCode || "No room selected"}</p>
            <p className="room-status">
              {roomCode ? "Code accepted. Messaging is still under construction." : "Enter a code to preview a room."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
