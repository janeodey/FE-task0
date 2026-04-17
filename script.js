const dueDate = new Date("2026-03-01T18:00:00Z");
const timeRemainingEl = document.getElementById("timeRemaining");
const checkbox = document.getElementById("completeToggle");
const card = document.querySelector("[data-testid='test-todo-card']");
const statusEl = document.querySelector("[data-testid='test-todo-status']");

function updateTimeRemaining() {
  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    timeRemainingEl.textContent = "Overdue!";
    return;
  }

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    timeRemainingEl.textContent = `Due in ${days} day(s)`;
  } else if (hours > 0) {
    timeRemainingEl.textContent = `Due in ${hours} hour(s)`;
  } else if (minutes > 0) {
    timeRemainingEl.textContent = `Due in ${minutes} minute(s)`;
  } else {
    timeRemainingEl.textContent = "Due now!";
  }
}

updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    card.classList.add("completed");
    statusEl.textContent = "Done";
  } else {
    card.classList.remove("completed");
    statusEl.textContent = "Pending";
  }
});

// Dummy buttons
document.querySelector("[data-testid='test-todo-edit-button']")
  .addEventListener("click", () => console.log("edit clicked"));

document.querySelector("[data-testid='test-todo-delete-button']")
  .addEventListener("click", () => alert("Delete clicked"));