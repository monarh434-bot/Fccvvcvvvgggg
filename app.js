const registerForm = document.getElementById("registerForm");
const statusText = document.getElementById("statusText");

function showStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#ff7b7b" : "#a8b0c0";
}

registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const login = document.getElementById("login").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const repeatPassword = document.getElementById("repeatPassword").value.trim();

  if (!login || !email || !password || !repeatPassword) {
    showStatus("Заполни все поля", true);
    return;
  }

  if (password.length < 6) {
    showStatus("Пароль должен быть не меньше 6 символов", true);
    return;
  }

  if (password !== repeatPassword) {
    showStatus("Пароли не совпадают", true);
    return;
  }

  showStatus("Экран регистрации готов. Дальше подключим Supabase.");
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
