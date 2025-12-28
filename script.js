const usersContainer = document.getElementById("usersList");
const paginationDiv = document.getElementById("pagination");
const chatPanel = document.querySelector(".chat-panel");
const chatWith = document.getElementById("chat-with");
const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

let currentUser = null;
const chatHistory = {}; // Store last 3 messages per user

// 🔹 CONFIG
const TOTAL_USERS = 3000;       // change to adjust total users
const USERS_PER_PAGE = 100;     // change to adjust pagination
let currentPage = 1;

// 🔹 Generate ALL users data (not DOM)
const users = Array.from({ length: TOTAL_USERS }, (_, i) => ({
  name: `User ${i + 1}`,
  avatar: `https://i.pravatar.cc/40?img=${(i + 1) % 70}`
}));

const totalPages = Math.ceil(TOTAL_USERS / USERS_PER_PAGE);

// 🔹 Render users for page
function renderUsers(page) {
  usersContainer.innerHTML = "";

  const start = (page - 1) * USERS_PER_PAGE;
  const end = start + USERS_PER_PAGE;
  const pageUsers = users.slice(start, end);

  pageUsers.forEach(user => {
    const row = document.createElement("div");
    row.className = "user-row";
    row.dataset.user = user.name;
    
    // Add green background if chat history exists
    if (chatHistory[user.name] && chatHistory[user.name].length > 0) {
      row.style.backgroundColor = "#90EE90";
    }

    row.innerHTML = `
      <img src="${user.avatar}" />
      <span class="username">${user.name}</span>
    `;

    row.addEventListener("click", () => {
      currentUser = user.name;
      chatWith.innerText = `Chat with ${currentUser}`;
      messagesDiv.innerHTML = "";
      
      // Load saved messages for this user
      if (chatHistory[currentUser]) {
        chatHistory[currentUser].forEach(msgData => {
          const msg = document.createElement("div");
          msg.className = msgData.class;
          msg.innerText = msgData.text;
          messagesDiv.appendChild(msg);
        });
      }
      
      chatPanel.classList.remove("hidden");
    });

    usersContainer.appendChild(row);
  });
}

// 🔹 Render pagination
function renderPagination() {
  paginationDiv.innerHTML = "";

  const prev = document.createElement("button");
  prev.textContent = "◀";
  prev.disabled = currentPage === 1;
  prev.onclick = () => changePage(currentPage - 1);
  paginationDiv.appendChild(prev);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.onclick = () => changePage(i);
    paginationDiv.appendChild(btn);
  }

  const next = document.createElement("button");
  next.textContent = "▶";
  next.disabled = currentPage === totalPages;
  next.onclick = () => changePage(currentPage + 1);
  paginationDiv.appendChild(next);
}

// 🔹 Change page
function changePage(page) {
  currentPage = page;
  renderUsers(currentPage);
  renderPagination();
}

// 🔹 Send message
sendBtn.addEventListener("click", () => {
  if (!input.value || !currentUser) return;

  const msg = document.createElement("div");
  msg.className = "message me";
  msg.innerText = input.value;
  messagesDiv.appendChild(msg);
  
  // Save to chat history (keep last 3 messages)
  if (!chatHistory[currentUser]) {
    chatHistory[currentUser] = [];
  }
  chatHistory[currentUser].push({ class: "message me", text: input.value });
  if (chatHistory[currentUser].length > 3) {
    chatHistory[currentUser].shift(); // Remove oldest
  }
  
  input.value = "";

  setTimeout(() => {
    const reply = document.createElement("div");
    reply.className = "message";
    reply.innerText = `Auto-reply from ${currentUser}`;
    messagesDiv.appendChild(reply);
    
    // Save reply to chat history
    chatHistory[currentUser].push({ class: "message", text: `Auto-reply from ${currentUser}` });
    if (chatHistory[currentUser].length > 3) {
      chatHistory[currentUser].shift(); // Remove oldest
    }
    
    // Re-render users to update green background
    renderUsers(currentPage);
  }, 700);
});

// 🔹 Initial render
renderUsers(currentPage);
renderPagination();

// const usersContainer = document.getElementById("usersList");
// const chatPanel = document.querySelector(".chat-panel");
// const chatWith = document.getElementById("chat-with");
// const messagesDiv = document.getElementById("messages");
// const input = document.getElementById("messageInput");
// const sendBtn = document.getElementById("sendBtn");

// let currentUser = null;

// // 🔹 Generate users dynamically
// const TOTAL_USERS = 3000; // 🔁 change to 3000 later if needed

// for (let i = 1; i <= TOTAL_USERS; i++) {
//   const userRow1 = document.createElement("div");
//   userRow1.className = "user-row";
//   userRow1.dataset.user = `User ${i}`;

//   userRow1.innerHTML = `
//     <img src="https://i.pravatar.cc/40?img=${i % 70}" />
//     <span class="username">User ${i}</span>
//   `;

//   userRow1.addEventListener("click", () => {
//     currentUser = userRow1.dataset.user;
//     chatWith.innerText = `Chat with ${currentUser}`;
//     messagesDiv.innerHTML = "";
//     chatPanel.classList.remove("hidden");
//   });

//   usersContainer.appendChild(userRow1);
// }

// // 🔹 Send message
// sendBtn.addEventListener("click", () => {
//   if (!input.value || !currentUser) return;

//   const msg = document.createElement("div");
//   msg.className = "message me";
//   msg.innerText = input.value;
//   messagesDiv.appendChild(msg);
//   input.value = "";

//   // Fake reply
//   setTimeout(() => {
//     const reply = document.createElement("div");
//     reply.className = "message";
//     reply.innerText = `Auto-reply from ${currentUser}`;
//     messagesDiv.appendChild(reply);
//   }, 700);
// });
