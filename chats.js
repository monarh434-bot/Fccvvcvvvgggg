const searchInput = document.getElementById("searchInput");
const chatItems = Array.from(document.querySelectorAll(".chat-item"));
const toast = document.getElementById("toast");
const createChatBtn = document.getElementById("createChatBtn");

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.trim().toLowerCase();

  chatItems.forEach((item) => {
    const name = item.dataset.name.toLowerCase();
    item.style.display = name.includes(value) ? "flex" : "none";
  });
});

createChatBtn.addEventListener("click", () => {
  showToast("Кнопка создания чата готова для следующего шага.");
});

document.getElementById("profileTab").addEventListener("click", () => {
  showToast("Дальше сделаем страницу профиля.");
});

document.getElementById("messagesTab").addEventListener("click", () => {
  showToast("Раздел сообщений открыт.");
});

document.getElementById("newsTab").addEventListener("click", () => {
  showToast("Дальше сделаем новостную ленту.");
});

chatItems.forEach((item) => {
  item.addEventListener("click", () => {
    showToast(`Открыть чат: ${item.dataset.name}`);
  });
});

let lastTouchEnd = 0;
document.addEventListener("touchend", function (event) {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, { passive: false });

document.addEventListener("gesturestart", function (e) {
  e.preventDefault();
});

document.addEventListener("gesturechange", function (e) {
  e.preventDefault();
});

document.addEventListener("gestureend", function (e) {
  e.preventDefault();
});
