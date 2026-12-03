import React, { useEffect, useRef, useState } from "react";
import { openRoomChannel } from "../room/openRoomChannel.js";
import { decryptMessage, deriveRoomKey, encryptMessage } from "../room/roomEncryption.js";

// ===== 1. KEEP THE CHAT IN THIS TAB =====

export default function LiveRoom({ code, onLeave }) {
  // These values live in React memory. A fresh room starts with an empty list.
  const [peerId, setPeerId] = useState("");
  const [status, setStatus] = useState("Preparing the room key…");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const session = useRef(null);
  const transcript = useRef(null);

  // ===== 2. OPEN THE CHANNEL AND LISTEN =====

  useEffect(() => {
    let active = true;
    let incoming = Promise.resolve();

    async function startRoom() {
      try {
        // Wait for the key before announcing that this tab is ready to chat.
        const key = await deriveRoomKey(code);
        if (!active) {
          return;
        }
        const channel = openRoomChannel(code, setPeerId, receivePacket);
        session.current = { key, channel };
        setStatus("Waiting for the other tab…");

        // Read messages one at a time so they stay in the order they arrived.
        function receivePacket(packet) {
          incoming = incoming.then(async () => {
            try {
              const text = await decryptMessage(key, packet);
              if (active) {
                setMessages((previous) => [...previous, { sender: "Other tab", text }]);
              }
            } catch {
              if (active) {
                setError("A message could not be decrypted.");
              }
            }
          });
        }
      } catch {
        if (active) {
          setStatus("Could not open the room. Use localhost or HTTPS for the demo.");
        }
      }
    }

    // React runs cleanup when leaving the room. Pagehide also covers tab close.
    function closeRoom() {
      active = false;
      if (session.current) {
        session.current.channel.close();
        session.current = null;
      }
    }

    // The Back button can restore an old page from memory. Show a fresh form.
    function resetRestoredPage(event) {
      if (event.persisted) {
        onLeave();
      }
    }

    startRoom();
    window.addEventListener("pagehide", closeRoom);
    window.addEventListener("pageshow", resetRestoredPage);
    return () => {
      window.removeEventListener("pagehide", closeRoom);
      window.removeEventListener("pageshow", resetRestoredPage);
      closeRoom();
    };
  }, [code, onLeave]);

  // Scroll the transcript when a new line is added.
  useEffect(() => {
    transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [messages]);

  // ===== 3. ENCRYPT AND SEND WHAT THE USER TYPED =====

  async function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    const currentSession = session.current;

    if (!peerId || !text || sending || !currentSession) {
      return;
    }

    setSending(true);
    setError("");

    try {
      const packet = await encryptMessage(currentSession.key, text);
      // The user may have left this room while encryption was running.
      if (session.current !== currentSession) {
        return;
      }
      if (currentSession.channel.send(packet, peerId)) {
        setMessages((previous) => [...previous, { sender: "You", text }]);
        setDraft("");
      } else {
        setError("The other tab left. Your message is still in the box.");
      }
    } catch {
      if (session.current === currentSession) {
        setError("Could not send the message. Try again.");
      }
    } finally {
      if (session.current === currentSession) {
        setSending(false);
      }
    }
  }

  // ===== 4. SHOW THE ROOM CODE AND CONVERSATION =====

  return (
    <>
      {/* Keep the join instructions and status beside the code. */}
      <section className="room-summary" aria-labelledby="room-summary-title">
        <h1 id="room-summary-title">Current room</h1>
        <p className="current-room">{code}</p>
        <p>Use this code in another tab at the same site address.</p>
        <p className="room-status" role="status">{peerId ? "Other tab connected." : status}</p>
        <button className="action ticket-action" type="button" onClick={onLeave}>Leave room</button>
      </section>

      {/* Announce incoming lines and leave the message field available for drafts. */}
      <section className="room-conversation" aria-labelledby="room-conversation-title">
        <h2 id="room-conversation-title">Conversation</h2>
        {messages.length === 0 && <p className="empty-transcript">No messages yet.</p>}
        <div className="room-transcript" role="log" aria-labelledby="room-conversation-title" ref={transcript} tabIndex={messages.length ? 0 : -1}>
          {messages.map((message, index) => (
            <p key={index}><strong>{message.sender}</strong> {message.text}</p>
          ))}
        </div>
        <form className="room-form" onSubmit={handleSend}>
          <label htmlFor="chat-message">Message</label>
          <div className="message-controls d-flex flex-wrap gap-2">
            <input
              className="room-field"
              id="chat-message"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              autoComplete="off"
              readOnly={sending}
            />
            <button className="action" type="submit" disabled={!peerId || !draft.trim() || sending}>Send</button>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
      </section>
    </>
  );
}
