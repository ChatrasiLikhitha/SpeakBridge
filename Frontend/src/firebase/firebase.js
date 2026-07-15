import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCTb6rEUfwTdBZ4anYFwHpqtSHZg6VBQWU",
  authDomain: "speakbridge-fd6fa.firebaseapp.com",
  projectId: "speakbridge-fd6fa",
  storageBucket: "speakbridge-fd6fa.firebasestorage.app",
  messagingSenderId: "23649925276",
  appId: "1:23649925276:web:0d242400abae478a8e1559",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);