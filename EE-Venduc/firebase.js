// firebase.js - EE Venduc - Firestore Connection
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, onSnapshot, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBsd57VAr7wbQHhV7XdKU3v42GD0zuDck",
  authDomain: "ee-venduc.firebaseapp.com",
  projectId: "ee-venduc",
  storageBucket: "ee-venduc.firebasestorage.app",
  messagingSenderId: "993140239428",
  appId: "1:993140239428:web:774a658426562e3c062011"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Make it available to all pages
window.db = db;
window.fs = { collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, onSnapshot, addDoc, serverTimestamp };

console.log("✅ Firebase Firestore Connected - ee-venduc");