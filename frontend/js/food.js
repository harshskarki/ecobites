document.addEventListener("DOMContentLoaded", async () => {
  const foodListContainer = document.getElementById("foodList");
  const foodMessage = document.getElementById("foodMessage");
  const navActions = document.getElementById("navActions");

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showMessage(text, isError = false) {
    if (!foodMessage) {
      alert(text);
      return;
    }
    foodMessage.style.display = "block";
    foodMessage.textContent = text;
    foodMessage.style.color = isError ? "#b91c1c" : "#166534";
    foodMessage.style.borderColor = isError ? "#fca5a5" : "#86efac";
    foodMessage.style.backgroundColor = isError ? "#fef2f2" : "#f0fdf4";
  }

  function pickFoodIcon(title = "") {
    const t = title.toLowerCase();
    if (t.includes("bread") || t.includes("croissant") || t.includes("bakery")) return "🍞";
    if (t.includes("fruit") || t.includes("apple") || t.includes("produce")) return "🍎";
    if (t.includes("rice") || t.includes("curry") || t.includes("meal")) return "🥘";
    if (t.includes("sandwich") || t.includes("wrap")) return "🥪";
    if (t.includes("milk") || t.includes("dairy")) return "🥛";
    return "🍱";
  }

  // If user is not logged in, prompt them cleanly instead of failing with 401
  if (!window.EcoBiteAPI || !window.EcoBiteAPI.getToken()) {
    showMessage("Log in to view and claim live surplus food listings.", true);
    if (foodListContainer) {
      foodListContainer.innerHTML = `
        <article class="card food-card">
          <div class="food-body">
            <h3>Sign in required</h3>
            <p>Live food rescue listings are protected for verified EcoBite donors and NGOs.</p>
            <a class="btn btn-primary mt-24" href="login.html">Log in to view feed</a>
          </div>
        </article>
      `;
    }
    return;
  }

  // Swap header buttons to Dashboard + Log out when authenticated
  if (navActions) {
    navActions.innerHTML = `
      <a class="btn btn-outline btn-small" href="dashboard.html">Dashboard</a>
      <button id="logoutBtn" type="button" class="btn btn-primary btn-small">Log out</button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      window.EcoBiteAPI.logout();
    });
  }

  let currentRole = localStorage.getItem("role") || "";

  async function syncRoleAndLoadFeed() {
    try {
      const user = await window.EcoBiteAPI.get("/auth/me");
      currentRole = user.role;
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));
    } catch (error) {
      window.EcoBiteAPI.logout();
      return;
    }

    await loadAvailableFood();
  }

  async function loadAvailableFood() {
    if (!foodListContainer) return;

    foodListContainer.innerHTML = "<p>Loading available food listings...</p>";

    try {
      const foods = await window.EcoBiteAPI.get("/food");

      if (!foods.length) {
        foodListContainer.innerHTML = `
          <article class="card food-card">
            <div class="food-body">
              <h3>No available listings right now</h3>
              <p>All posted surplus food has been claimed. Check back soon or post a new donation from your dashboard.</p>
              <a class="btn btn-primary mt-24" href="dashboard.html">Go to Dashboard</a>
            </div>
          </article>
        `;
        return;
      }

      foodListContainer.innerHTML = foods
        .map((food) => {
          const donorName = food.donor?.name || "Verified Donor";
          const donorEmail = food.donor?.email ? ` (${food.donor.email})` : "";
          const formattedExpiry = food.expiryTime
            ? new Date(food.expiryTime).toLocaleString()
            : "To be confirmed";

          const actionHtml =
            currentRole === "ngo"
              ? `<button type="button" class="btn btn-primary mt-24 claim-btn" data-id="${escapeHtml(
                  food._id
                )}">Claim food</button>`
              : `<a class="btn btn-outline mt-24" href="dashboard.html">Donor view (NGOs can claim)</a>`;

          return `
            <article class="card food-card">
              <div class="food-photo">${pickFoodIcon(food.title)}</div>
              <div class="food-body">
                <div class="food-top">
                  <h3>${escapeHtml(food.title)}</h3>
                  <span class="pill">${escapeHtml(food.status)}</span>
                </div>
                <div class="food-meta">
                  <span>📦 ${escapeHtml(food.quantity)}</span>
                  <span>📍 ${escapeHtml(food.pickupLocation)}</span>
                </div>
                <p><strong>Best before:</strong> ${escapeHtml(formattedExpiry)}</p>
                <p><strong>Donor:</strong> ${escapeHtml(donorName)}${escapeHtml(donorEmail)}</p>
                ${actionHtml}
              </div>
            </article>
          `;
        })
        .join("");

      // Attach click handlers to NGO Claim buttons
      document.querySelectorAll(".claim-btn").forEach((button) => {
        button.addEventListener("click", async () => {
          const foodId = button.getAttribute("data-id");
          button.disabled = true;
          button.textContent = "Claiming...";

          try {
            await window.EcoBiteAPI.put(`/food/${foodId}/claim`);
            showMessage("Food claimed successfully! It has been reserved for your organization.");
            await loadAvailableFood();
          } catch (error) {
            showMessage(error.message || "Could not claim this food listing.", true);
            button.disabled = false;
            button.textContent = "Claim food";
          }
        });
      });
    } catch (error) {
      showMessage(`Error loading food feed: ${error.message}`, true);
      foodListContainer.innerHTML = "";
    }
  }

  await syncRoleAndLoadFeed();
});