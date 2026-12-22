// 1) Firebase Console: https://console.firebase.google.com/
// 2) Create a project, add a Web App, and paste your config below.
// 3) Enable Authentication > Email/Password and Firestore Database.
// 4) Enable Storage if you want to upload photos from the admin panel.
// Keep your Firebase project's security rules enabled; never make admin writes public.
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
export const isFirebaseConfigured = !Object.values(firebaseConfig).some(v => String(v).startsWith("YOUR_"));