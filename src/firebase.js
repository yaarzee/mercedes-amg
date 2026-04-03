import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDHfKMuOtfCazheWl5EclxC4Kv2RHqC-lM",
    authDomain: "merc-73129.firebaseapp.com",
    projectId: "merc-73129",
    storageBucket: "merc-73129.firebasestorage.app",
    messagingSenderId: "488298604290",
    appId: "1:488298604290:web:5daf5155b4090a1967841b",
    measurementId: "G-QMH8C9T5MX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export default app;
