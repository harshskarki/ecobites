document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const authMessage = document.getElementById("authMessage");

  function showMessage(text, isError = false) {
    if (!authMessage) {
      alert(text);
      return;
    }
    authMessage.style.display = "block";
    authMessage.textContent = text;
    authMessage.style.color = isError ? "#b91c1c" : "#166534";
    authMessage.style.borderColor = isError ? "#fca5a5" : "#86efac";
    authMessage.style.backgroundColor = isError ? "#fef2f2" : "#f0fdf4";
  }

  // Handle Registration (register.html)
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!window.EcoBiteAPI) {
        showMessage("api.js failed to load. Check that frontend/js/api.js exists.", true);
        return;
      }

      const fullName = document.getElementById("name").value.trim();
      const orgName = document.getElementById("org").value.trim();
      const email = document.getElementById("email").value.trim();
      const role = document.getElementById("role").value;
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("location").value.trim();
      const password = document.getElementById("pass").value;
      const confirmPassword = document.getElementById("confirm").value;
      const submitBtn = document.getElementById("registerBtn");

      if (!role) {
        showMessage("Please select an account type.", true);
        return;
      }

      if (password !== confirmPassword) {
        showMessage("Passwords do not match.", true);
        return;
      }

      const payload = {
        name: orgName ? `${fullName} (${orgName})` : fullName,
        email,
        password,
        role,
        ...(phone ? { phone } : {}),
        ...(address ? { address } : {}),
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "Creating account...";

      try {
        const data = await window.EcoBiteAPI.post("/auth/register", payload);

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("user", JSON.stringify(data));

        showMessage("Account created! Redirecting to dashboard...");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 600);
      } catch (error) {
        showMessage(error.message || "Registration failed.", true);
        submitBtn.disabled = false;
        submitBtn.textContent = "Create account";
      }
    });
  }

  // Handle Login (login.html)
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!window.EcoBiteAPI) {
        showMessage("api.js failed to load. Check that frontend/js/api.js exists.", true);
        return;
      }

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const submitBtn = document.getElementById("loginBtn");

      submitBtn.disabled = true;
      submitBtn.textContent = "Logging in...";

      try {
        const data = await window.EcoBiteAPI.post("/auth/login", {
          email,
          password,
        });

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("user", JSON.stringify(data));

        showMessage("Login successful! Redirecting to dashboard...");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 500);
      } catch (error) {
        showMessage(error.message || "Invalid email or password.", true);
        submitBtn.disabled = false;
        submitBtn.textContent = "Log in";
      }
    });
  }
});