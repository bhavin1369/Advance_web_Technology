import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDzVL9ypl1Hm-DOyE8cgymypOEixhHAjP0",
  authDomain: "photo-muse-2fekn.firebaseapp.com",
  projectId: "photo-muse-2fekn",
  storageBucket: "photo-muse-2fekn.firebasestorage.app",
  messagingSenderId: "464443955225",
  appId: "1:464443955225:web:ffd3be815d5f660a8cf288"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
