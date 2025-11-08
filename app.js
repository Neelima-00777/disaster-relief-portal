import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import {
  ref,
  get
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Login Handler
const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = loginForm["email"].value;
    const password = loginForm["password"].value;

    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCred.user.uid;

      // Fetch role from DB
      const userRef = ref(db, "users/" + uid);
      const snap = await get(userRef);

      if (snap.exists()) {
        const userData = snap.val();
        
        if (userData.role === "admin") {
          window.location.href = "admin-dashboard.html";
        } 
        else if (userData.role === "volunteer") {
          window.location.href = "volunteer-dashboard.html";
        } 
        else {
          alert("No role assigned!");
        }
      } 
      else {
        alert("User data not found!");
      }

    } catch (err) {
      alert("Login failed: " + err.message);
    }
  });
}

// Logout Handler
const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
  });
}
import { db } from "./firebase-config.js";
import { ref, onValue, update } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// ✅ SOS Alerts Table
const sosTable = document.querySelector("#sos-table tbody");

if (sosTable) {
  const alertsRef = ref(db, "sosAlerts");

  onValue(alertsRef, (snapshot) => {
    sosTable.innerHTML = ""; 
    const alerts = snapshot.val();

    if (alerts) {
      Object.entries(alerts).forEach(([id, alert]) => {
        const row = `
          <tr>
            <td>${alert.name}</td>
            <td>${alert.location}</td>
            <td class="${alert.status}">${alert.status}</td>
            <td>
              <button class="rescue-btn" data-id="${id}"
              ${alert.status === "Completed" ? "disabled" : ""}>
              Mark Completed
              </button>
            </td>
          </tr>`;
        sosTable.innerHTML += row;
      });

      document.querySelectorAll(".rescue-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.target.dataset.id;
          update(ref(db, "sosAlerts/" + id), { status: "Completed" });
        });
      });
    }
  });
}
