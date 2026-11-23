// ===== 1. FIND THE PRACTICE DEMO CONTROLS =====

const codeForm = document.querySelector("#demo-code-form");
const codeInput = document.querySelector("#demo-code");
const codeError = document.querySelector("#demo-code-error");
const exampleButton = document.querySelector("#demo-example");
const roomControls = document.querySelector("#demo-room-controls");
const messageForm = document.querySelector("#demo-message-form");
const messageInput = document.querySelector("#demo-message");
const messageError = document.querySelector("#demo-message-error");
const closeButton = document.querySelector("#demo-close");
const clearedNotice = document.querySelector("#demo-cleared");
const restartButton = document.querySelector("#demo-restart");
const ticketCode = document.querySelector("#demo-ticket-code");
const ticketStatus = document.querySelector("#demo-ticket-status");
const conversation = document.querySelector("#demo-conversation");
const transcript = document.querySelector("#demo-transcript");
const privacyLink = document.querySelector("#privacy-demo-link");

// ===== 2. CHECK AND FORMAT THE ROOM CODE =====

// Show a specific hint and take the visitor back to the field that needs work.
function showDemoError(input, error, hint) {
  error.textContent = hint;
  input.classList.add("input-error");
  input.focus();
}

// Clear the hint when the visitor edits or resets the field.
function clearDemoError(input, error) {
  error.textContent = "";
  input.classList.remove("input-error");
}

// Find two groups of three letters or digits with an optional hyphen between them.
function formatDemoCode(value) {
  const match = value.trim().match(/^([a-z0-9]{3})-?([a-z0-9]{3})$/i);
  if (!match) {
    return "";
  }

  return (match[1] + "-" + match[2]).toUpperCase();
}

// Fill the field so the visitor can press Check code and see the formatting.
function fillExampleCode() {
  codeInput.value = "k7p92x";
  clearDemoError(codeInput, codeError);
  codeInput.focus();
}

// ===== 3. OPEN AND USE THE PRACTICE ROOM =====

// Show the controls for the current step and update the privacy link target.
function showDemoStep(step) {
  codeForm.hidden = step !== "entry";
  roomControls.hidden = step !== "preview";
  conversation.hidden = step !== "preview";
  clearedNotice.hidden = step !== "cleared";
  privacyLink.setAttribute("href", conversation.hidden ? "#room-demo" : "#demo-close");
}

// Add a message as plain text and keep the latest line in view.
function appendPracticeMessage(sender, message) {
  const line = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = sender + " ";
  line.append(name, message);
  transcript.append(line);
  transcript.scrollTop = transcript.scrollHeight;
}

// Keep the page in place, check the input, and open the sample conversation.
function openPracticeRoom(event) {
  event.preventDefault();
  const code = formatDemoCode(codeInput.value);
  if (!code) {
    const hint = codeInput.value.trim()
      ? "Use six letters or digits, with a hyphen only between the groups. Try K7P-92X."
      : "Enter a room code or use the example code.";
    showDemoError(codeInput, codeError, hint);
    return;
  }

  clearDemoError(codeInput, codeError);
  ticketCode.textContent = code;
  ticketStatus.textContent = "Code accepted.";
  showDemoStep("preview");
  appendPracticeMessage("Sample peer", "Did you finish the slides?");
  appendPracticeMessage("Sample reply", "I’m on the last one.");
  messageInput.focus();
}

// Put a non-blank message in the local transcript and ready the field for another.
function addPracticeMessage(event) {
  event.preventDefault();
  const message = messageInput.value.trim();
  if (!message) {
    showDemoError(messageInput, messageError, "Type a sample message before adding it.");
    return;
  }

  clearDemoError(messageInput, messageError);
  appendPracticeMessage("You", message);
  messageInput.value = "";
  messageInput.focus();
}

// ===== 4. CLEAR AND RESTART THE PRACTICE =====

// Erase the ticket, both form values, their errors, and all messages on the page.
function clearPracticeData() {
  codeForm.reset();
  messageForm.reset();
  clearDemoError(codeInput, codeError);
  clearDemoError(messageInput, messageError);
  ticketCode.textContent = "— — —";
  transcript.replaceChildren();
}

// Simulate the loss of a room while keeping the landing page open.
function simulateTabClose() {
  clearPracticeData();
  ticketStatus.textContent = "Code and messages cleared.";
  showDemoStep("cleared");
  restartButton.focus();
}

// Bring the visitor back to the empty code form.
function restartPractice() {
  ticketStatus.textContent = "Waiting for a code.";
  showDemoStep("entry");
  codeInput.focus();
}

// ===== 5. CONNECT THE CONTROLS AND SHOW THE DEMO =====

// Restore an empty demo on load and listen for the form and button actions.
clearPracticeData();
showDemoStep("entry");
codeForm.addEventListener("submit", openPracticeRoom);
messageForm.addEventListener("submit", addPracticeMessage);
exampleButton.addEventListener("click", fillExampleCode);
closeButton.addEventListener("click", simulateTabClose);
restartButton.addEventListener("click", restartPractice);

// Remove old errors as soon as the corresponding field changes.
codeInput.addEventListener("input", () => clearDemoError(codeInput, codeError));
messageInput.addEventListener("input", () => clearDemoError(messageInput, messageError));

// Keep the demo and its links out of the way when this script is removed.
document.querySelector("#room-demo").hidden = false;
for (const element of document.querySelectorAll(".demo-link, .demo-only")) {
  element.hidden = false;
}
