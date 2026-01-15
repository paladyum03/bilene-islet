import { db } from './firebase';
import { collection, addDoc, query, where, getDocs, serverTimestamp, doc, updateDoc, orderBy } from 'firebase/firestore';

// ==================== MOCK CUSTOMERS ====================
export const getAllCustomers = () => {
  return [
    { 
      id: 'customer1', 
      email: 'musteri@firma.com', 
      package: 'base',
      remainingFreeTickets: 5 
    },
    { 
      id: 'customer2', 
      email: 'test@test.com', 
      package: 'platinum',
      remainingFreeTickets: 12 
    }
  ];
};

// ==================== TICKET İŞLEMLERİ ====================

export const createTicket = async (ticketData) => {
  try {
    console.log("🎫 Yeni ticket oluşturuluyor:", ticketData);
    
    // SLA süresi hesapla (Base = 48 saat)
    const slaHours = 48;
    
    const ticket = {
      ...ticketData,
      status: 'open',
      createdAt: serverTimestamp(),
      slaHours: slaHours
    };
    
    const docRef = await addDoc(collection(db, 'tickets'), ticket);
    console.log("✅ Ticket oluşturuldu! ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("❌ Ticket oluşturma hatası:", error);
    throw error;
  }
};

export const getMyTickets = async (customerId) => {
  console.log("🎫 Ticketlar yükleniyor. Customer ID:", customerId);
  try {
    const q = query(
      collection(db, 'tickets'),
      where('customerId', '==', customerId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    const tickets = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log("✅ Ticketlar yüklendi:", tickets);
    return tickets;
  } catch (error) {
    console.error("❌ Ticket yükleme hatası:", error);
    throw error;
  }
};

export const getAllTickets = async () => {
  console.log("🎫 Tüm ticketlar yükleniyor (Admin)");
  try {
    const q = query(
      collection(db, 'tickets'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    const tickets = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log("✅ Tüm ticketlar yüklendi:", tickets.length);
    return tickets;
  } catch (error) {
    console.error("❌ Ticket yükleme hatası:", error);
    throw error;
  }
};

export const updateTicketStatus = async (ticketId, newStatus) => {
  console.log(`🔄 Ticket durumu güncelleniyor: ${ticketId} -> ${newStatus}`);
  try {
    const ticketRef = doc(db, 'tickets', ticketId);
    await updateDoc(ticketRef, {
      status: newStatus,
      updatedAt: serverTimestamp()
    });
    console.log("✅ Durum güncellendi!");
  } catch (error) {
    console.error("❌ Durum güncelleme hatası:", error);
    throw error;
  }
};

// ==================== CİHAZ YÖNETİMİ ====================

export const getMyDevices = async (customerId) => {
  console.log("📱 Cihazlar yükleniyor. Customer ID:", customerId);
  try {
    const q = query(
      collection(db, 'devices'),
      where('customerId', '==', customerId)
    );
    const snapshot = await getDocs(q);
    const devices = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log("✅ Cihazlar yüklendi:", devices);
    return devices;
  } catch (error) {
    console.error("❌ Cihaz yükleme hatası:", error);
    throw error;
  }
};

export const addDevice = async (deviceData) => {
  console.log("📱 Yeni cihaz ekleniyor:", deviceData);
  try {
    const device = {
      ...deviceData,
      status: 'active',
      createdAt: serverTimestamp()
    };
    const docRef = await addDoc(collection(db, 'devices'), device);
    console.log("✅ Cihaz eklendi! ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("❌ Cihaz ekleme hatası:", error);
    throw error;
  }
};

export const getAllDevices = async () => {
  console.log("📱 Tüm cihazlar yükleniyor (Admin)");
  try {
    const snapshot = await getDocs(collection(db, 'devices'));
    const devices = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log("✅ Tüm cihazlar yüklendi:", devices.length);
    return devices;
  } catch (error) {
    console.error("❌ Cihaz yükleme hatası:", error);
    throw error;
  }
};
