const statusMessage = document.querySelector("#action-status");
let statusTimeout;

function showStatus(message) {
  statusMessage.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => {
    statusMessage.textContent = "";
  }, 4000);
}

document.querySelector("#copy-link").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showStatus("Invitation link copied.");
  } catch (error) {
    showStatus("Could not copy the link. Please copy it from your address bar.");
  }
});