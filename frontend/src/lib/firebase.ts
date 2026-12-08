
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD718BMuR1rTAxeWRPWiuokD_yfQKxCaVM",
  authDomain: "ticketease-c6167.firebaseapp.com",
  projectId: "ticketease-c6167",
  storageBucket: "ticketease-c6167.firebasestorage.app",
  messagingSenderId: "757176519835",
  appId: "1:757176519835:web:0ee9ba92e95cb9dd3a0a3e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

