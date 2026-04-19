// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9LsZ8TMu1xIJBhVahh4_MZvPFSDsWQT4",
  authDomain: "diabetic-retinopathy-3d97a.firebaseapp.com",
  projectId: "diabetic-retinopathy-3d97a",
  storageBucket: "diabetic-retinopathy-3d97a.firebasestorage.app",
  messagingSenderId: "901429273371",
  appId: "1:901429273371:web:2c20f69fc2829f5646a9be",
  measurementId: "G-X02S0MTXLV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db=getFirestore(app);