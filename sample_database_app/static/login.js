const form = document.querySelector("#login-form");
const usernameInput = document.querySelector("#login-username");
const passwordInput = document.querySelector("#login-password");
const errorBox = document.querySelector("#login-error");
const submitButton = document.querySelector("#login-submit");
const togglePassword = document.querySelector("#toggle-login-password");
const identityPreview = document.querySelector("#login-identity-preview");
const identityName = document.querySelector("#login-identity-name");
const identityMeta = document.querySelector("#login-identity-meta");
let identityTimer = null;
let identityRequestId = 0;

togglePassword?.addEventListener("click", () => {
  const nextType = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = nextType;
  togglePassword.textContent = nextType === "password" ? "显示" : "隐藏";
});

usernameInput?.addEventListener("input", () => {
  window.clearTimeout(identityTimer);
  identityTimer = window.setTimeout(() => refreshIdentityPreview(), 260);
});

usernameInput?.addEventListener("blur", () => refreshIdentityPreview());

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  setError("");
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "正在验证";
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: usernameInput.value.trim(),
        password: passwordInput.value,
      }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "登录失败");
    }
    window.location.href = loginRedirectTarget();
  } catch (error) {
    setError(error.message || "登录失败");
    passwordInput.focus();
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "进入数据库";
  }
});

function loginRedirectTarget() {
  const hash = window.location.hash || "";
  if (!hash || hash === "#") return "/";
  return `/${hash}`;
}

function setError(message) {
  if (!errorBox) return;
  errorBox.textContent = message;
  errorBox.classList.toggle("hidden", !message);
}

async function refreshIdentityPreview() {
  const username = usernameInput?.value.trim() || "";
  const requestId = ++identityRequestId;
  if (!username) {
    renderIdentityPreview(null);
    return;
  }
  renderIdentityPreview({ loading: true });
  try {
    const response = await fetch(`/api/login/profile?username=${encodeURIComponent(username)}`, { credentials: "same-origin" });
    const data = await response.json().catch(() => ({}));
    if (requestId !== identityRequestId) return;
    renderIdentityPreview(response.ok ? data : null);
  } catch {
    if (requestId !== identityRequestId) return;
    renderIdentityPreview(null);
  }
}

function renderIdentityPreview(profile) {
  if (!identityPreview || !identityName || !identityMeta) return;
  identityPreview.classList.toggle("is-empty", !profile || !profile.found);
  identityPreview.classList.toggle("is-loading", Boolean(profile?.loading));
  if (profile?.loading) {
    identityName.textContent = "正在识别账号";
    identityMeta.textContent = "请稍候";
    return;
  }
  if (!profile?.found) {
    identityName.textContent = "输入账号后自动识别";
    identityMeta.textContent = "角色和机构由授权账号绑定，登录时不可手动选择。";
    return;
  }
  const name = profile.display_name || profile.username || usernameInput.value.trim();
  const role = profile.role === "admin" ? "管理员" : "普通用户";
  const group = profile.group_name || "未绑定机构";
  identityName.textContent = name;
  identityMeta.textContent = `${role} · ${group}`;
}

refreshIdentityPreview();
