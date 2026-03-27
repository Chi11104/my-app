// Import Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // 🔥 thêm dòng này

// Cấu hình Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDlDQFNe4Wy38WjeWPPdjbaA-XcGtQKb4w",
  authDomain: "react-login-app-bcbdd.firebaseapp.com",
  projectId: "react-login-app-bcbdd",
  storageBucket: "react-login-app-bcbdd.firebasestorage.app",
  messagingSenderId: "1095691261590",
  appId: "1:1095691261590:web:71a0694c846d54bc50d4b7",
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// 🔥 EXPORT AUTH (QUAN TRỌNG NHẤT)
export const auth = getAuth(app);
