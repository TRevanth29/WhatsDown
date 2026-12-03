// ===== 1. FIND THE OTHER TAB =====

export function openRoomChannel(code, onPeerChange, onPacket) {
  // A shared channel name finds the room. A tab ID lets us reply to one tab.
  const channel = new BroadcastChannel(`whatsdown:${code}`);
  const tabId = crypto.randomUUID();
  let peerId = "";

  // Remember the peer and tell the chat screen when Send can be enabled.
  function updatePeer(nextPeerId) {
    peerId = nextPeerId;
    onPeerChange(peerId);
  }

  // Listen first so either tab can say hello and get a reply.
  channel.onmessage = ({ data }) => {
    if (data.type === "hello" && !peerId) {
      updatePeer(data.from);
      channel.postMessage({ type: "ready", from: tabId, to: peerId });
    }

    if (data.type === "ready" && !peerId && data.to === tabId) {
      updatePeer(data.from);
    }

    // Only the selected peer can send us a message or tell us they left.
    if (data.from !== peerId || data.to !== tabId) {
      return;
    }
    if (data.type === "message") {
      onPacket(data.packet);
    }
    if (data.type === "leave") {
      updatePeer("");
    }
  };
  channel.postMessage({ type: "hello", from: tabId });

  // ===== 2. SEND A PACKET OR LEAVE THE ROOM =====

  function send(packet, recipient) {
    // Encryption takes time. The recipient may have left while it was running.
    if (peerId !== recipient) {
      return false;
    }
    channel.postMessage({ type: "message", from: tabId, to: peerId, packet });
    return true;
  }

  function close() {
    // Tell the other tab to wait again, then stop listening in this tab.
    if (peerId) {
      channel.postMessage({ type: "leave", from: tabId, to: peerId });
    }
    channel.close();
  }

  return { send, close };
}
