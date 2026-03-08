import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAMkEX2GG3MMOrq1S0PtFctfYUdLHE0wgk",
  authDomain: "first-27f3c.firebaseapp.com",
  projectId: "first-27f3c",
  storageBucket: "first-27f3c.firebasestorage.app",
  messagingSenderId: "1083044282279",
  appId: "1:1083044282279:web:feaa84cb3cb5e959dc0082",
  measurementId: "G-R7K9Y0HLWN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();