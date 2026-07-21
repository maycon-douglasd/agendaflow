import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  getDoc,
  setDoc,
  query,
  where,
} from "firebase/firestore";

import app from "./config";

const db = getFirestore(app);

export async function createAppointment(data) {
  try {
    const appointmentsRef = collection(db, "appointments");

    const q = query(
      appointmentsRef,
      where("date", "==", data.date),
      where("time", "==", data.time)
    );

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      throw new Error("Este horário já foi reservado.");
    }

    const docRef = await addDoc(appointmentsRef, {
      ...data,
      status: "Agendado",
      createdAt: new Date(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    throw error;
  }
}

export async function getAppointments() {
  try {
    const querySnapshot = await getDocs(collection(db, "appointments"));

    return querySnapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
  } catch (error) {
    console.error("Erro ao buscar agendamentos:", error);
    throw error;
  }
}

export async function getAppointmentsByDate(date) {
  try {
    const appointmentsRef = collection(db, "appointments");

    const q = query(
      appointmentsRef,
      where("date", "==", date)
    );

    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
  } catch (error) {
    console.error("Erro ao buscar agendamentos por data:", error);
    throw error;
  }
}

export async function updateAppointmentStatus(id, status) {
  try {
    const appointmentRef = doc(db, "appointments", id);

    await updateDoc(appointmentRef, {
      status,
    });
  } catch (error) {
    console.error("Erro ao atualizar status:", error);
    throw error;
  }
}

/* ==========================
   SETTINGS
========================== */

export async function getSettings() {
  try {
    const settingsRef = doc(db, "settings", "clinic");
    const snapshot = await getDoc(settingsRef);

    if (!snapshot.exists()) {
      return null;
    }

    return snapshot.data();
  } catch (error) {
    console.error("Erro ao buscar configurações:", error);
    throw error;
  }
}

export async function saveSettings(data) {
  try {
    const settingsRef = doc(db, "settings", "clinic");

    await setDoc(settingsRef, data);

    return true;
  } catch (error) {
    console.error("Erro ao salvar configurações:", error);
    throw error;
  }
}

export default db;