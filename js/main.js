const THEME_KEY = "dhaarmi-lab-theme";
const defaults = {
  fullName: "Dhaarmi Kanjiya",
  role: "AI & Data Science undergraduate",
  message:
    "A B.S. Artificial Intelligence & Data Science undergraduate at Marwadi University, with a strong interest in Data Science, Artificial Intelligence, and Data Structures & Algorithms.",
  accent: "green",
};

const nameInput = document.querySelector("#full-name");
const roleInput = document.querySelector("#role-line");
const msgInput = document.querySelector("#message");
const accentInput = document.querySelector("#accent");
const form = document.querySelector("#preview-form");
const previewName = document.querySelector("#preview-name");
const previewRole = document.querySelector("#preview-role");
const previewMsg = document.querySelector("#preview-msg");
const previewCard = document.querySelector("#preview-card");
const previewStatus = document.querySelector("#preview-status");
const previewValid = document.querySelector("#preview-valid");
const nameError = document.querySelector("#name-error");
const roleError = document.querySelector("#role-error");
const msgError = document.querySelector("#msg-error");
const msgCount = document.querySelector("#msg-count");
const themeToggle = document.querySelector("#theme-toggle");

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
};

applyTheme((() => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch (e) {}
  return "dark";
})());

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "light" ? "dark" : "light");
});

const validate = () => {
  const name = nameInput.value.trim();
  const role = roleInput.value.trim();
  const message = msgInput.value.trim();
  const errors = { name: "", role: "", message: "" };
  if (!name) errors.name = "Please enter a display name.";
  else if (name.length < 2) errors.name = "The name must have at least two characters.";
  if (!role) errors.role = "Please enter a role or headline.";
  if (!message) errors.message = "Please enter a short message.";
  else if (message.length < 10) errors.message = "The message must have at least 10 characters.";
  const show = (el, msg, input) => {
    if (msg) { el.hidden = false; el.textContent = msg; input.classList.add("field-invalid"); }
    else { el.hidden = true; el.textContent = ""; input.classList.remove("field-invalid"); }
  };
  show(nameError, errors.name, nameInput);
  show(roleError, errors.role, roleInput);
  show(msgError, errors.message, msgInput);
  msgCount.textContent = `${msgInput.value.length} / 180 characters`;
  const ok = !errors.name && !errors.role && !errors.message;
  previewValid.textContent = ok ? "Valid" : "Needs attention";
  previewValid.className = ok ? "ok" : "error";
  return { ok, name, role, message, accent: accentInput.value };
};

const render = (source = "live") => {
  const result = validate();
  previewName.textContent = result.name || "Your name";
  previewRole.textContent = result.role || "Your role";
  previewMsg.textContent = result.message || "Your message will appear here.";
  previewCard.setAttribute("data-accent", result.accent);
  previewStatus.textContent = source === "reset"
    ? "The form was reset to the starting values."
    : source === "submit"
      ? (result.ok ? "The preview was applied." : "The preview updated, but some fields still need attention.")
      : "The preview updates as you type.";
};

[nameInput, roleInput, msgInput, accentInput].forEach((el) => {
  el.addEventListener("input", () => render("live"));
  el.addEventListener("change", () => render("live"));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render("submit");
});

form.addEventListener("reset", (event) => {
  event.preventDefault();
  nameInput.value = defaults.fullName;
  roleInput.value = defaults.role;
  msgInput.value = defaults.message;
  accentInput.value = defaults.accent;
  render("reset");
  nameInput.focus();
});

render("live");
