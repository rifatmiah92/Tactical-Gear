import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// User-provided configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHNYyEmI-2wT0hU6YGEZ4EPa2q19r1SUM",
  authDomain: "remontada-task.firebaseapp.com",
  projectId: "remontada-task",
  storageBucket: "remontada-task.firebasestorage.app",
  messagingSenderId: "843808371242",
  appId: "1:843808371242:web:b3dfd1ed4cf43056754953",
  measurementId: "G-XLG6ZV376K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Analytics initialization (conditionally for SSR/Browser support)
let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, auth, analytics };
