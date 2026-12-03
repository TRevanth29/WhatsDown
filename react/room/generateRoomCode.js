// ===== 1. MAKE A RANDOM ROOM CODE =====

export function generateRoomCode() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const randomByte = new Uint8Array(1);
  let code = "";

  // Use the first 252 byte values so each of the 36 characters has seven chances.
  while (code.length < 6) {
    crypto.getRandomValues(randomByte);
    if (randomByte[0] < 252) {
      code += alphabet[randomByte[0] % alphabet.length];
    }
  }

  // Put the hyphen between the two groups of three.
  return `${code.slice(0, 3)}-${code.slice(3)}`;
}
