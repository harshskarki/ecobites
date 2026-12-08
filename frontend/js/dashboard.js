document.addEventListener("DOMContentLoaded", async () => {
  if (!window.EcoBiteAPI || !window.EcoBiteAPI.getToken()) {
    window.location.href = "login.html";
    return;
  }

  const userNameEl = document.getElementById("userName");
  const userMetaEl = document.getElementById("userMeta");
  const userRoleEl = document.getElementById("userRole");
  const userEmailEl = document.getElementById("userEmail");

  const stat1Label = document.getElementById("stat1Label");
  const stat1Value = document.getElementById("stat1Value");
  const stat1Sub = document.getElementById("stat1Sub");
  const stat2Label = document.getElementById("stat2Label");
  const stat2Value = document.getElementById("stat2Value");
  const stat2Sub = document.getElementById("stat2Sub");

  const donorSection = document.getElementById("donorSection");
  const ngoSection = document.getElementById("ngoSection");
  const postFoodForm = document.getElementById("postFoodForm");
  const postFoodBtn = document.getElementById("postFoodBtn");
  const dashboardMessage = document.getElementById("dashboardMessage");

  const historyHeading = document.getElementById("historyHeading");
  const historyTableHead = document.getElementById("historyTableHead");
  const historyTableBody = document.getElementById("historyTableBody");

  const logoutBtn = document.getElementById("logoutBtn");
  const sidebarLogoutBtn = document.getElementById("sidebarLogoutBtn");

  let currentUser = null;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatStatus(status = "") {
    return status.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function formatContact(person) {
    if (!person) return "Waiting for NGO claim";
    const parts = [escapeHtml(person.name)];
    if (person.email) parts.push(escapeHtml(person.email));
    if (person.phone) parts.push(escapeHtml(person.phone));
    return parts.join("<br>");
  }

  function showMessage(text, isError = false) {
    if (!dashboardMessage) {
      alert(text);
      return;
    }
    dashboardMessage.style.display = "block";
    dashboardMessage.textContent = text;
    dashboardMessage.style.color = isError ? "#b91c1c" : "#166534";
    dashboardMessage.style.borderColor = isError ? "#fca5a5" : "#86efac";
    dashboardMessage.style.backgroundColor = isError ? "#fef2f2" : "#f0fdf4";
  }

  function handleLogout(e) {
    e.preventDefault();
    window.EcoBiteAPI.logout();
  }

  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);
  if (sidebarLogoutBtn) sidebarLogoutBtn.addEventListener("click", handleLogout);

  async function loadDonorDashboard() {
    if (historyHeading) historyHeading.textContent = "Your donation history";
    if (historyTableHead) {
      historyTableHead.innerHTML = `
        <tr>
          <th>Donation</th>
          <th>Quantity</th>
          <th>Status</th>
          <th>Claimed By (NGO)</th>
          <th>Pickup Location</th>
        </tr>
      `;
    }

    try {
      const donations = await window.EcoBiteAPI.get("/food/my-donations");

      const totalCount = donations.length;
      const claimedCount = donations.filter(
        (item) => item.status === "claimed" || item.status === "picked_up"
      ).length;
      const activeCount = donations.filter((item) => item.status === "available").length;

      if (stat1Label) stat1Label.textContent = "Total donations";
      if (stat1Value) stat1Value.textContent = String(totalCount);
      if (stat1Sub) stat1Sub.textContent = `${activeCount} currently live`;

      if (stat2Label) stat2Label.textContent = "Claimed by NGOs";
      if (stat2Value) stat2Value.textContent = String(claimedCount);
      if (stat2Sub) stat2Sub.textContent = "Reserved or picked up";

      if (!historyTableBody) return;

      if (!donations.length) {
        historyTableBody.innerHTML =
          '<tr><td colspan="5">You have not posted any food donations yet. Use the form above to publish your first listing.</td></tr>';
        return;
      }

      historyTableBody.innerHTML = donations
        .map((food) => {
          const expiry = food.expiryTime
            ? new Date(food.expiryTime).toLocaleString()
            : "Not specified";

          return `
            <tr>
              <td>
                <strong>${escapeHtml(food.title)}</strong><br>
                <small class="muted">Expires: ${escapeHtml(expiry)}</small>
              </td>
              <td>${escapeHtml(food.quantity)}</td>
              <td><span class="pill">${escapeHtml(formatStatus(food.status))}</span></td>
              <td>${formatContact(food.claimedBy)}</td>
              <td>${escapeHtml(food.pickupLocation)}</td>
            </tr>
          `;
        })
        .join("");
    } catch (error) {
      if (historyTableBody) {
        historyTableBody.innerHTML = `<tr><td colspan="5">Error loading donation history: ${escapeHtml(
          error.message
        )}</td></tr>`;
      }
    }
  }

  async function loadNgoDashboard() {
    if (historyHeading) historyHeading.textContent = "Your claimed pickups";
    if (historyTableHead) {
      historyTableHead.innerHTML = `
        <tr>
          <th>Donation</th>
          <th>Quantity</th>
          <th>Status</th>
          <th>Donor Contact</th>
          <th>Pickup Location</th>
        </tr>
      `;
    }

    try {
      const [claims, availableFeed] = await Promise.all([
        window.EcoBiteAPI.get("/food/my-claims"),
        window.EcoBiteAPI.get("/food"),
      ]);

      if (stat1Label) stat1Label.textContent = "Claimed pickups";
      if (stat1Value) stat1Value.textContent = String(claims.length);
      if (stat1Sub) stat1Sub.textContent = "Assigned to your NGO";

      if (stat2Label) stat2Label.textContent = "Available in feed";
      if (stat2Value) stat2Value.textContent = String(availableFeed.length);
      if (stat2Sub) stat2Sub.textContent = "Ready to claim now";

      if (!historyTableBody) return;

      if (!claims.length) {
        historyTableBody.innerHTML =
          '<tr><td colspan="5">You have not claimed any pickups yet. <a href="food.html" style="color:var(--green);font-weight:700;">Browse available food</a>.</td></tr>';
        return;
      }

      historyTableBody.innerHTML = claims
        .map((food) => {
          const expiry = food.expiryTime
            ? new Date(food.expiryTime).toLocaleString()
            : "Not specified";

          return `
            <tr>
              <td>
                <strong>${escapeHtml(food.title)}</strong><br>
                <small class="muted">Best before: ${escapeHtml(expiry)}</small>
              </td>
              <td>${escapeHtml(food.quantity)}</td>
              <td><span class="pill">${escapeHtml(formatStatus(food.status))}</span></td>
              <td>${formatContact(food.donor)}</td>
              <td>${escapeHtml(food.pickupLocation)}</td>
            </tr>
          `;
        })
        .join("");
    } catch (error) {
      if (historyTableBody) {
        historyTableBody.innerHTML = `<tr><td colspan="5">Error loading claimed pickups: ${escapeHtml(
          error.message
        )}</td></tr>`;
      }
    }
  }

  async function loadDashboardData() {
    if (!currentUser) return;
    if (currentUser.role === "donor") {
      await loadDonorDashboard();
    } else {
      await loadNgoDashboard();
    }
  }

  // Load authenticated user profile
  try {
    currentUser = await window.EcoBiteAPI.get("/auth/me");
    localStorage.setItem("role", currentUser.role);
    localStorage.setItem("user", JSON.stringify(currentUser));

    if (userNameEl) userNameEl.textContent = currentUser.name;
    if (userRoleEl) userRoleEl.textContent = currentUser.role.toUpperCase();
    if (userEmailEl) userEmailEl.textContent = currentUser.email;
    if (userMetaEl) {
      userMetaEl.textContent =
        currentUser.role === "donor"
          ? "Logged in as a Food Donor. Post surplus food below and track which NGO claims each donation."
          : "Logged in as an NGO / Recipient. Review your claimed pickups below or browse Find Food for more.";
    }

    if (donorSection) {
      donorSection.style.display = currentUser.role === "donor" ? "block" : "none";
    }
    if (ngoSection) {
      ngoSection.style.display = currentUser.role === "ngo" ? "block" : "none";
    }

    await loadDashboardData();
  } catch (error) {
    console.error("Session validation failed:", error);
    window.EcoBiteAPI.logout();
    return;
  }

  // Handle Donor food submission
  if (postFoodForm) {
    postFoodForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const title = document.getElementById("foodTitle").value.trim();
      const quantity = document.getElementById("foodQuantity").value.trim();
      const pickupLocation = document.getElementById("pickupLocation").value.trim();
      const rawExpiry = document.getElementById("expiryTime").value;

      if (!rawExpiry) {
        showMessage("Please select a valid expiry date and time.", true);
        return;
      }

      const expiryTime = new Date(rawExpiry).toISOString();

      postFoodBtn.disabled = true;
      postFoodBtn.textContent = "Publishing...";

      try {
        await window.EcoBiteAPI.post("/food", {
          title,
          quantity,
          pickupLocation,
          expiryTime,
        });

        showMessage("Food listing published! NGOs can now see and claim it.");
        postFoodForm.reset();
        await loadDashboardData();
      } catch (error) {
        showMessage(error.message || "Failed to publish food listing.", true);
      } finally {
        postFoodBtn.disabled = false;
        postFoodBtn.textContent = "Publish food listing";
      }
    });
  }
});