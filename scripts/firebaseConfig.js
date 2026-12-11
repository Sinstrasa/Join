/**
 * Firebase configuration for the Join application.
 */
const firebaseConfig = {
  apiKey: "AIzaSyBflGmV08qI6_6ucJUmhthudNak6ratyg0",
  authDomain: "join-38909.firebaseapp.com",
  databaseURL:
    "https://join-38909-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "join-38909",
  storageBucket: "join-38909.firebasestorage.app",
  messagingSenderId: "147366150685",
  appId: "1:147366150685:web:d04edbedefbf510f077cf4",
};

firebase.initializeApp(firebaseConfig);

window.joinAuth = firebase.auth();
window.joinDatabase = firebase.database();