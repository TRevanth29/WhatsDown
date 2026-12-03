import React, { useCallback, useRef, useState } from "react";
import { formatRoomCode } from "../room/formatRoomCode.js";
import { generateRoomCode } from "../room/generateRoomCode.js";
import LiveRoom from "./LiveRoom.jsx";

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

  // Validate the code before opening a room in this tab.
  function handleOpenRoom(event) {
    event.preventDefault();
    const formattedCode = formatRoomCode(enteredCode);

    if (!formattedCode) {
      setError("Enter six letters or digits, like K7P-92X.");
      codeInput.current.focus();
      return;
    }

    setRoomCode(formattedCode);
    setError("");
  }

  // Make a fresh code and open the room with it.
  function handleCreateRoom() {
    setRoomCode(generateRoomCode());
    setError("");
  }

  // Go back to a blank form. React keeps the callback stable for the live room.
  const handleLeaveRoom = useCallback(function leaveRoom() {
    setRoomCode("");
    setEnteredCode("");
    setError("");
  }, []);

  // ===== 3. DRAW THE PAGE =====

  return (
    <div className="page-width">
      {/* Let visitors return to the landing page from this tab. */}
      <header className="chat-header d-flex flex-wrap gap-2">
        <strong>WhatsDown.</strong>
        <a href="./index.html">Back to the landing page</a>
      </header>

      <main className={roomCode ? "chat-layout room-open" : "chat-layout"}>
        {/* Show the conversation after the visitor creates or joins a room. */}
        {roomCode ? <LiveRoom code={roomCode} onLeave={handleLeaveRoom} /> : <>
          {/* Let the visitor make a code or join with one they already have. */}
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
                <button className="action" type="submit">Join room</button>
              </div>
              {error && <p className="form-error" id="room-error" role="alert">{error}</p>}
            </form>
          </section>

          {/* A generated code is the starting point for both tabs. */}
          <section className="room-summary" aria-labelledby="create-room-title">
            <h2 id="create-room-title">Need a code?</h2>
            <p className="create-room-note">Create a room here, then enter the code in your other tab.</p>
            <button className="action ticket-action" type="button" onClick={handleCreateRoom}>Create room</button>
          </section>
        </>}
      </main>
    </div>
  );
}
