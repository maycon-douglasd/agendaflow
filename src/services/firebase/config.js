import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCV5x7mo570PXf0bfen3CdotDWoCHV-Bxw",
  authDomain: "agendaflow-517f1.firebaseapp.com",
  projectId: "agendaflow-517f1",
  storageBucket: "agendaflow-517f1.firebasestorage.app",
  messagingSenderId: "659360448093",
  appId: "1:659360448093:web:de12adec6d68fbc303d7b4"
};

const app = initializeApp(firebaseConfig);

export default app;