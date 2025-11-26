const openModalBtn = document.getElementById("openModalBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const saveUserBtn = document.getElementById("saveUserBtn");
const usernameInput = document.getElementById("usernameInput");
const tableBody = document.getElementById("usersTableBody");
const usersCount = document.getElementById("usersCount");

// Current users (same as React useState)
let users = ["Shahd", "Doha", "Roaa", "Reham", "Basma"];

// Update counter
usersCount.textContent = users.length;

// Open modal
openModalBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("hidden");
});

// Close modal
closeModalBtn.addEventListener("click", () => {
  modalOverlay.classList.add("hidden");
});

// Close modal when clicking outside
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add("hidden");
  }
});

// Save user
saveUserBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();
  if (name === "") return;

  users.push(name);

  const row = document.createElement("tr");
  row.innerHTML = `<td>${users.length}</td><td>${name}</td>`;
  tableBody.appendChild(row);

  usersCount.textContent = users.length;

  usernameInput.value = "";
  modalOverlay.classList.add("hidden");
});
