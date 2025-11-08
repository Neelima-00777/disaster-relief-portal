// Firebase CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// ✅ Your Firebase configuration (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyBo49HNPzIDkrTDsVZkGwHxpMSWSfR9ZC4",
  authDomain: "disaster-relief-portal1.firebaseapp.com",
  projectId: "disaster-relief-portal1",
  storageBucket: "disaster-relief-portal1.firebasestorage.app",
  messagingSenderId: "139573021465",
  appId: "1:139573021465:web:7fafb54fad0f9146059388",
  databaseURL: "https://disaster-relief-portal1.firebaseio.com"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
