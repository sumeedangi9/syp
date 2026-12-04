// simple local auth using localStorage
const USERS_KEY = "sp_users";
const SESSION_KEY = "sp_current_user";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

function showStatus(msg, isError) {
  const el = document.getElementById("auth-status");
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
  el.style.color = isError ? "#b91c1c" : "#111111";
}

// login form handler
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      showStatus("invalid email or password", true);
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    window.location.href = "home.html";
  });
}

// register form handler
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const username = document.getElementById("reg-user").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const department = document.getElementById("reg-dept").value;
    const password = document.getElementById("reg-pass").value;

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      showStatus("account already exists with this email", true);
      return;
    }

    const newUser = { name, username, email, department, password };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    window.location.href = "home.html";
  });
}

// forgot password link
const forgotLink = document.getElementById("forgot-link");
if (forgotLink) {
  forgotLink.addEventListener("click", function (e) {
    e.preventDefault();
    showStatus("contact admin to reset your student password", false);
  });
}

// home page user display and logout
const logoutBtn = document.getElementById("logout-btn");
const navUser = document.getElementById("nav-user");
if (logoutBtn) {
  const current = getCurrentUser();
  if (current && navUser) {
    navUser.textContent = current.username || current.email;
  }

  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
  });
}
