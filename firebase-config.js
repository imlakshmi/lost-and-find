// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {  
  apiKey: "AIzaSyAdl-eNULA4ddt6QXyKlLL5UmKlGMCMnmU",
  authDomain: "lost-found-laks.firebaseapp.com",
  projectId: "lost-found-laks",
  storageBucket: "lost-found-laks.firebasestorage.app",
  messagingSenderId: "590512174735",
  appId: "1:590512174735:web:65b6db80a9f474615de2fa",
  measurementId: "G-JHYL9BXDM4"
};


// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
