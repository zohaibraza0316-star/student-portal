import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  sendPasswordResetEmail,
  EmailAuthProvider,
  reauthenticateWithCredential
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  writeBatch,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCqYz2bWLAICelsTHYs9wrU_ncaqLsqq8I",
  authDomain: "raza-tutors-portal.firebaseapp.com",
  projectId: "raza-tutors-portal",
  storageBucket: "raza-tutors-portal.firebasestorage.app",
  messagingSenderId: "392222258376",
  appId: "1:392222258376:web:59076f5ed1c190f5b0e1fd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Multi-tab Offline Persistence (IndexedDB cache built into Firestore)
let db;
try {
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  });
} catch (err) {
  console.warn("Firestore offline cache fallback:", err);
  db = getFirestore(app);
}

window.FB = {
  app,
  auth,
  db,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  sendPasswordResetEmail,
  EmailAuthProvider,
  reauthenticateWithCredential,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  writeBatch,
  onSnapshot
};

window.dispatchEvent(new Event("firebase-ready"));
