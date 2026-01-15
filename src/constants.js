import { AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';

export const PACKAGES = {
  base: { 
    id: 'base', 
    name: 'Base', 
    price: 75000, 
    tickets: 5, 
    sla: 48,  // saat
    maintenance: 3,  // ay
    theme: 'blue' 
  },
  base_plus: { 
    id: 'base_plus', 
    name: 'Base+', 
    price: 125000, 
    tickets: 8, 
    sla: 36, 
    maintenance: 2,
    theme: 'purple' 
  },
  platinum: { 
    id: 'platinum', 
    name: 'Platinum', 
    price: 225000, 
    tickets: 12, 
    sla: 12, 
    maintenance: 1,
    theme: 'amber' 
  }
};

export const TICKET_STATUS = {
  open: { 
    label: 'Açık', 
    icon: AlertCircle, 
    theme: 'blue',
    description: 'Talep oluşturuldu, atama bekleniyor'
  },
  assigned: { 
    label: 'Atandı', 
    icon: Clock, 
    theme: 'purple',
    description: 'Teknisyene atandı, sahaya çıkılacak'
  },
  on_site: { 
    label: 'Sahada', 
    icon: Clock, 
    theme: 'amber',
    description: 'Teknisyen sahada, sorun çözülüyor'
  },
  resolved: { 
    label: 'Çözüldü', 
    icon: CheckCircle, 
    theme: 'green',
    description: 'Sorun çözüldü, onay bekleniyor'
  },
  closed: { 
    label: 'Kapatıldı', 
    icon: XCircle, 
    theme: 'gray',
    description: 'Talep kapatıldı'
  }
};

export const THEME_COLORS = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  green: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  gray: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' },
  red: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' }
};

// SLA Hesaplama
export const calculateSLA = (createdAt, slaHours) => {
  if (!createdAt || !createdAt.seconds) return null;
  
  const created = new Date(createdAt.seconds * 1000);
  const deadline = new Date(created.getTime() + slaHours * 60 * 60 * 1000);
  const now = new Date();
  const remaining = deadline - now;
  const hoursRemaining = Math.floor(remaining / (1000 * 60 * 60));
  
  return {
    deadline,
    hoursRemaining,
    isExpired: hoursRemaining < 0,
    percentage: Math.max(0, Math.min(100, ((slaHours * 60 * 60 * 1000 - Math.abs(remaining)) / (slaHours * 60 * 60 * 1000)) * 100))
  };
};
