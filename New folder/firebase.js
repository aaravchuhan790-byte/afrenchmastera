// firebase.js - placeholder init. Replace with your Firebase config.
// Example:
// const firebaseConfig = { apiKey: "...", authDomain: "...", projectId: "..." };
// firebase.initializeApp(firebaseConfig);

// Minimal shim so app.js can run without Firebase during local testing.
window.firebase = window.firebase || { auth: () => null, firestore: () => null };
<h1 class="logo">
    🇫🇷 FRENCH <span>MASTER</span>
</h1>
