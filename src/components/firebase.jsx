
// import { initializeApp, getApps, getApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getDatabase } from 'firebase/database';
// import { getFirestore } from 'firebase/firestore';


// const firebaseConfig = {
//   apiKey: "AIzaSyAxyPL0lGYQ_MwUKV9hPibBTtYBCD4AgL8",
//   authDomain: "sevafast-6fc62.firebaseapp.com",
//   databaseURL: "https://sevafast-6fc62-default-rtdb.firebaseio.com",
//   projectId: "sevafast-6fc62",
//   storageBucket: "sevafast-6fc62.firebasestorage.app",
//   messagingSenderId: "482252654308",
//   appId: "1:482252654308:web:c7b6d9a1e272d77f054ef1",
//   measurementId: "G-PW7EBXT0NT"
// };
 

// const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp(firebaseConfig.appId);
// const auth = getAuth(app);
// const database = getDatabase(app);
// const db = getFirestore(app);
// export { app, auth, database, db };


import { initializeApp } from 'firebase/app'; // Firebase initialization
import { getAuth } from 'firebase/auth'; // Firebase Authentication
import { getDatabase,ref,set,child } from 'firebase/database'; // Firebase Realtime Database
import { getStorage } from 'firebase/storage'; // Firebase Storage
import { getFirestore,addDoc, collection,doc, updateDoc, } from 'firebase/firestore'; // Firebase Firestore

// Firebase configuration
const firebaseConfig = {
  
  apiKey: "AIzaSyAxyPL0lGYQ_MwUKV9hPibBTtYBCD4AgL8",
     authDomain: "sevafast-6fc62.firebaseapp.com",
     databaseURL: "https://sevafast-6fc62-default-rtdb.firebaseio.com",
    projectId: "sevafast-6fc62",
    storageBucket: "sevafast-6fc62.firebasestorage.app",
     messagingSenderId: "482252654308",
     appId: "1:482252654308:web:c7b6d9a1e272d77f054ef1",
    measurementId: "G-PW7EBXT0NT"
  // apiKey: "AIzaSyCmrqAgWfPxOoZD6SXAJbHu-gfQvXUVWp8",
  // authDomain: "kamgar-sahayata-f48f3.firebaseapp.com",
  // databaseURL: "https://kamgar-sahayata-f48f3-default-rtdb.firebaseio.com",
  // projectId: "kamgar-sahayata-f48f3",
  // storageBucket: "kamgar-sahayata-f48f3.firebasestorage.app",
  // messagingSenderId: "369856924761",
  // appId: "1:369856924761:web:e958a4d4a5791aed12f548",
  // measurementId: "G-H7M1J3ZDKZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services

const db = getDatabase(app); // Realtime Database
const storage = getStorage(app); // Storage
const firestore = getFirestore(app); // Firestore
const auth = getAuth(app); // Authentication
// const userUid = firebase.auth().currentUser?.uid; 
// Export the services for external use
export { app, auth, db, storage, firestore,ref,set,child,addDoc, collection,doc, updateDoc, };