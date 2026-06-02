const form = document.querySelector("#login-form");
const usernameInput = document.querySelector("#login-username");
const passwordInput = document.querySelector("#login-password");
const roleInput = document.querySelector("#login-role");
const groupInput = document.querySelector("#login-group");
const errorBox = document.querySelector("#login-error");
const submitButton = document.querySelector("#login-submit");
const togglePassword = document.querySelector("#toggle-login-password");

togglePassword?.addEventListener("click", () => {
  const nextType = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = nextType;
  togglePassword.textContent = nextType === "password" ? "显示" : "隐藏";
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  setError("");
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "正在验证";
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: usernameInput.value.trim(),
        password: passwordInput.value,
        role: roleInput.value,
        group_name: groupInput.value.trim(),
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "登录失败");
    }
    window.location.href = "/";
  } catch (error) {
    setError(error.message || "登录失败");
    passwordInput.focus();
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "进入数据库";
  }
});

function setError(message) {
  if (!errorBox) return;
  errorBox.textContent = message;
  errorBox.classList.toggle("hidden", !message);
}
