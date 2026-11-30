// ===== 1. CHECK AND FORMAT A ROOM CODE =====

// Accept two groups of three letters or digits, with the hyphen optional.
export function formatRoomCode(value) {
  const match = value.trim().match(/^([a-z0-9]{3})-?([a-z0-9]{3})$/i);

  // An empty string tells the form that the code was invalid.
  if (!match) {
    return "";
  }

  return `${match[1]}-${match[2]}`.toUpperCase();
}
