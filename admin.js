// admin.js
document.addEventListener("DOMContentLoaded", () => {
  const sosContainer = document.getElementById("sos-list");
  const mapArea = document.getElementById("map");

  // Dummy SOS alerts (replace with Firebase later)
  const sosAlerts = [
    { id: 1, location: "Chennai", status: "Pending" },
    { id: 2, location: "Madurai", status: "Rescued" },
    { id: 3, location: "Coimbatore", status: "Pending" },
  ];

  sosAlerts.forEach((alert) => {
    const div = document.createElement("div");
    div.classList.add("alert-card");
    div.innerHTML = `
      <h3>${alert.location}</h3>
      <p>Status: ${alert.status}</p>
      <button class="rescue-btn">Mark as Rescued ✅</button>
    `;
    sosContainer.appendChild(div);
  });

  // Placeholder map
  if (mapArea) {
    mapArea.innerHTML = `
      <iframe
        src="https://www.google.com/maps/d/embed?mid=1yZktjzv_iw3EXAMPLE"
        width="100%"
        height="400"
      ></iframe>
    `;
  }
});
