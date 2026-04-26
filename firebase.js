import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔁 Replace with YOUR config
const firebaseConfig = {
    apiKey: "AIzaSyC_Lo6-j7yScNSmnCjB9_4OoFYypNoz2H8",
    authDomain: "exam-countdown-91104.firebaseapp.com",
    projectId: "exam-countdown-91104",
    storageBucket: "exam-countdown-91104.firebasestorage.app",
    messagingSenderId: "623003857927",
    appId: "1:623003857927:web:0e28fde8040543df4826a2"
};

// Initialize
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ EXPORT DATABASE
export { db };