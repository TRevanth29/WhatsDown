// ===== 1. MAKE THE SAME KEY IN BOTH TABS =====

// Web Crypto works with bytes, so keep converters for text and bytes.
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export async function deriveRoomKey(code) {
  // Turn the room code into material that PBKDF2 can use.
  const material = await crypto.subtle.importKey(
    "raw", encoder.encode(code), "PBKDF2", false, ["deriveKey"],
  );

  // Both tabs use the same public salt and settings to get the same AES key.
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: encoder.encode("WhatsDown room key v1"),
      iterations: 600000,
      hash: "SHA-256",
    },
    material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"],
  );
}

// ===== 2. LOCK AND UNLOCK MESSAGES =====

export async function encryptMessage(key, text) {
  // Make a fresh starting value for AES-GCM. Send it with the encrypted bytes.
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv }, key, encoder.encode(text),
  );
  return { iv, ciphertext };
}

export async function decryptMessage(key, packet) {
  // AES-GCM checks the packet before returning the original text as bytes.
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: packet.iv }, key, packet.ciphertext,
  );
  return decoder.decode(plaintext);
}
