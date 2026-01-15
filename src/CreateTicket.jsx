import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";

export default function CreateTicket() {
  const createTicket = async () => {
    const fn = httpsCallable(functions, "createTicket");

    const result = await fn({
      title: "Test Ticket",
      description: "React + Firebase çalışıyor",
      customerId: "cust_001",
      priority: "high",
    });

    console.log(result.data);
    alert("Ticket oluşturuldu: " + result.data.ticketId);
  };

  return <button onClick={createTicket}>Ticket Oluştur</button>;
}
