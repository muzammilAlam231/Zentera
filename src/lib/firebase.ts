import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAVpcAgxSpnGaW4EZyJzdfj8ueX4oVqOaI",
  authDomain: "zentera-1ce77.firebaseapp.com",
  projectId: "zentera-1ce77",
  storageBucket: "zentera-1ce77.firebasestorage.app",
  messagingSenderId: "1053787567137",
  appId: "1:1053787567137:web:6f201d4138749ae71c5f60",
  measurementId: "G-JX7W4J4JW4",
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

let analyticsInstance: Analytics | null = null;

export async function initAnalytics() {
  if (typeof window === "undefined" || analyticsInstance) return analyticsInstance;

  const supported = await isSupported();
  if (!supported) return null;

  analyticsInstance = getAnalytics(firebaseApp);
  return analyticsInstance;
}
