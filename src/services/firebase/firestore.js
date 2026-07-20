import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

import app from "./config";

const db = getFirestore(app);

export async function createAppointment(data) {
  try {
    const docRef = await addDoc(collection(db, "appointments"), {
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

export default db;