// Replace these values with the web app config from Firebase Console.
// Firebase web API keys are public identifiers; access is controlled by Firebase rules.
export const firebaseConfig = {
  apiKey: "AIzaSyBZXa5D4DV8dQ6vsXKxmMm082r-lp6b1y4",
  authDomain: "taqi-book-recommendation.firebaseapp.com",
  projectId: "taqi-book-recommendation",
  storageBucket: "taqi-book-recommendation.firebasestorage.app",
  messagingSenderId: "457219719724",
  appId: "1:457219719724:web:fe48092d50df6ec1ee0789"
};

export const isFirebaseConfigured = !Object.values(firebaseConfig).some(value => value.startsWith("YOUR_"));
