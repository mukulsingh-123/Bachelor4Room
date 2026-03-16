document.addEventListener("DOMContentLoaded", () => {
  const notifBtn = document.getElementById("notifBtn");
  const notifMenu = document.getElementById("notifMenu");
  const notifCount = document.getElementById("notifCount");

  // Fetch notifications from backend
  async function loadNotifications() {
    try {
      const res = await fetch("/notifications");
      const data = await res.json();

      // Reset dropdown
      notifMenu.innerHTML = `<li><h6 class="dropdown-header">Notifications</h6></li>`;

      if (data.length > 0) {
        notifCount.textContent = data.filter(n => !n.read).length;
        data.forEach(n => {
          notifMenu.innerHTML += `<li>
            <a class="dropdown-item ${n.read ? "text-muted" : ""}" href="#">${n.message}</a>
          </li>`;
        });
      } else {
        notifCount.textContent = "0";
        notifMenu.innerHTML += `<li><a class="dropdown-item text-muted" href="#">No new notifications</a></li>`;
      }
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  }

  // Mark notifications as read when opened
  if (notifBtn) {
    notifBtn.addEventListener("click", async () => {
      try {
        await fetch("/notifications/read", { method: "POST" });
        notifCount.textContent = "0";
      } catch (err) {
        console.error("Error marking notifications as read:", err);
      }
    });
  }

  // Load notifications on page load
  loadNotifications();
});
