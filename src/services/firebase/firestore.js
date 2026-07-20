import { getFirestore, collection, addDoc } from "firebase/firestore";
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

export default db;