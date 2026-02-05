<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, get, push, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBAqVXX9PMuirLu1ro8uJfwJxHhyQ0JVRc",
  authDomain: "nexoserver-ruleta.firebaseapp.com",
  projectId: "nexoserver-ruleta",
  storageBucket: "nexoserver-ruleta.firebasestorage.app",
  messagingSenderId: "208944731658",
  appId: "1:208944731658:web:38aedf2d3d698c352cb1f3"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, set, get, push, onValue };
</script>
