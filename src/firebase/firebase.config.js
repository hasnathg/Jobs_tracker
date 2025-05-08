// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUqobrcQzkIKmgOe74tTCK6zurc2TVoe4",
  authDomain: "jobs-tracker-8d090.firebaseapp.com",
  projectId: "jobs-tracker-8d090",
  storageBucket: "jobs-tracker-8d090.firebasestorage.app",
  messagingSenderId: "420008603337",
  appId: "1:420008603337:web:f535c5dd198080d468e718"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;