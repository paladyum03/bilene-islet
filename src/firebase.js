import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCi6sxGDbOQKvfrfoO-tWmabhsE8slJGvY",
  authDomain: "bilene-islet.firebaseapp.com",
  projectId: "bilene-islet",
  storageBucket: "bilene-islet.firebasestorage.app",
  messagingSenderId: "1047725155525",
  appId: "1:1047725155525:web:799a0b5332247f3422bcac"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
