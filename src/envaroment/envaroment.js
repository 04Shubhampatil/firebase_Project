// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBryx0wSdZfpCIhzp0gR4MPxdxXhLpHPVw",
  authDomain: "rangers-da7c3.firebaseapp.com",
  projectId: "rangers-da7c3",
  storageBucket: "rangers-da7c3.firebasestorage.app",
  messagingSenderId: "905706542101",
  appId: "1:905706542101:web:c7b92f9719ffc9b6d62a1c",
  measurementId: "G-5G1T8BGLXB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export  { app, auth, db }
