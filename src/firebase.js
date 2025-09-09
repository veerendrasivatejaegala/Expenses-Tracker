// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBA2UIbr6sxLFwISSD7YhkebMADbUD5Xhk",
  authDomain: "expenses-tracker-23b8e.firebaseapp.com",
  projectId: "expenses-tracker-23b8e",
  storageBucket: "expenses-tracker-23b8e.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
