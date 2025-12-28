import { initializeApp } from 'firebase/app';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAz6-pgigj8JWfWveoN8agX7UcQbC2XNWs",
  authDomain: "cookbook-57637.firebaseapp.com",
  projectId: "cookbook-57637",
  storageBucket: "cookbook-57637.firebasestorage.app",
  messagingSenderId: "1015367730750",
  appId: "1:1015367730750:web:e1b53ae43a20a65494736f"
};

const app = initializeApp(firebaseConfig);

export const firestore = getFirestore(app);
