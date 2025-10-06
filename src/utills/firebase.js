// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCwOUp_4Pcu65Y0OVztsOgkDvyZjALnils",
  authDomain: "netflixgpt-955bc.firebaseapp.com",
  projectId: "netflixgpt-955bc",
  storageBucket: "netflixgpt-955bc.firebasestorage.app",
  messagingSenderId: "1068587851289",
  appId: "1:1068587851289:web:04f115741aba4345d65488",
  measurementId: "G-SVWNT23T4B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();