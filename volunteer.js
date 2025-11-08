// volunteer.js
document.addEventListener("DOMContentLoaded", () => {
  const sosContainer = document.getElementById("sos-list");
  const profileInfo = document.getElementById("profile-info");

  const sosAlerts = [
    { id: 1, location: "Thanjavur", status: "Pending" },
    { id: 2, location: "Salem", status: "Rescued" },
  ];

  sosAlerts.forEach((alert) => {
    const div = document.createElement("div");
    div.classList.add("alert-card");
    div.innerHTML = `
      <h3>${alert.location}</h3>
      <p>Status: ${alert.status}</p>
      <button class="rescue-btn">Confirm Rescue</button>
    `;
    sosContainer.appendChild(div);
  });

  // Volunteer Profile Info (sample)
  if (profileInfo) {
    profileInfo.innerHTML = `
      <img src="assets/profile.jpg" class="profile-pic" />
      <h2>Volunteer: Neelima</h2>
      <p>ID: V1023</p>
      <p>Area: Madurai</p>
    `;
  }
});
