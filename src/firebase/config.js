import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCXRVNpxSiMwtvO5jeSbC0gJWlBxpHh-JM",
  authDomain: "tienda-gamer-tp.firebaseapp.com",
  projectId: "tienda-gamer-tp",
  storageBucket: "tienda-gamer-tp.firebasestorage.app",
  messagingSenderId: "831545401742",
  appId: "1:831545401742:web:cad5a82538d1d7d473c4df"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);