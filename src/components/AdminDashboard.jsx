import React, { useState, useEffect } from 'react';
import { RefreshCw, AlertCircle, CheckCircle, Clock, XCircle, Users, Package } from 'lucide-react';
import { getAllTickets, updateTicketStatus, getAllCustomers } from '../api';
import TicketDetailModal from './TicketDetailModal';
import { calculateSLA } from '../constants';

const TICKET_STATUS = {
  open: { label: 'Açık', icon: AlertCircle, color: 'blue', next: 'assigned' },
  assigned: { label: 'Atandı', icon: Clock, color: 'purple', next: 'on_site' },
  on_site: { label: 'Sahada', icon: Clock, color: 'amber', next: 'resolved' },
  resolved: { label: 'Çözüldü', icon: CheckCircle, color: 'green', next: 'closed' },
  closed: { label: 'Kapatıldı', icon: XCircle, color: 'gray', next: null }
};

export default function AdminDashboard({ onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [customers] = useState(getAllCustomers());
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    setLoading(true);
    try {
      const data = await getAllTickets();
      setTickets(data);
    } catch (error) {
      console.error("Ticket yükleme hatası:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    setUpdating(ticketId);
    try {
      await updateTicketStatus(ticketId, newStatus);
      await loadTickets();
    } catch (error) {
      alert('Hata: ' + error.message);
    } finally {
      setUpdating(null);
    }
  };

  const getCustomerEmail = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    return customer?.email || 'Bilinmiyor';
  };

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => ['assigned', 'on_site'].includes(t.status)).length,
    resolved: tickets.filter(t => ['resolved', 'closed'].includes(t.status)).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50">
      {/* Üst Bar */}
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-red-600 to-orange-600 rounded-xl shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Bilene İşlet</h1>
                <p className="text-xs text-gray-500">Admin Paneli</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={loadTickets}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Yenile
              </button>
              <button 
                onClick={onLogout} 
                className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Çıkış
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* İstatistik Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Toplam Talep</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
              <Package className="w-10 h-10 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Açık</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.open}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-amber-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">İşlemde</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.inProgress}</p>
              </div>
              <Clock className="w-10 h-10 text-amber-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Çözüldü</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.resolved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Ticket Listesi */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">Tüm Destek Talepleri</h2>
            <p className="text-sm text-gray-500 mt-1">Müşteri taleplerini yönetin ve durumlarını güncelleyin</p>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw className="w-12 h-12 mx-auto animate-spin text-blue-600 mb-4" />
                <p className="text-gray-500 font-medium">Talepler yükleniyor...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h4 className="text-xl font-bold text-gray-700 mb-2">Henüz talep yok</h4>
                <p className="text-gray-500">Müşteriler talep oluşturduğunda burada görünecek</p>
              </div>
            ) : (
              <div className="space-y-4">
                {tickets.map(ticket => {
                  const statusConfig = TICKET_STATUS[ticket.status] || TICKET_STATUS.open;
                  const StatusIcon = statusConfig.icon;

                  return (
                    <div 
                      key={ticket.id} 
                      onClick={() => setSelectedTicket(ticket)}
                      className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex flex-col lg:flex-row justify-between gap-4">
                        {/* Sol Kısım: Ticket Bilgileri */}
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className={`p-2 rounded-lg ${
                              statusConfig.color === 'blue' ? 'bg-blue-100' :
                              statusConfig.color === 'green' ? 'bg-green-100' :
                              statusConfig.color === 'purple' ? 'bg-purple-100' :
                              statusConfig.color === 'amber' ? 'bg-amber-100' :
                              'bg-gray-100'
                            }`}>
                              <StatusIcon className={`w-5 h-5 ${
                                statusConfig.color === 'blue' ? 'text-blue-600' :
                                statusConfig.color === 'green' ? 'text-green-600' :
                                statusConfig.color === 'purple' ? 'text-purple-600' :
                                statusConfig.color === 'amber' ? 'text-amber-600' :
                                'text-gray-600'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-gray-800 mb-1">{ticket.title}</h4>
                              <p className="text-gray-600 text-sm mb-2">{ticket.description}</p>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span>📧 {getCustomerEmail(ticket.customerId)}</span>
                                <span>•</span>
                                <span>📅 {ticket.createdAt?.seconds 
                                  ? new Date(ticket.createdAt.seconds * 1000).toLocaleDateString('tr-TR')
                                  : 'Şimdi'
                                }</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* SLA GÖSTERGE */}
                          {ticket.status !== 'closed' && ticket.status !== 'resolved' && ticket.slaHours && (
                            (() => {
                              const sla = calculateSLA(ticket.createdAt, ticket.slaHours);
                              if (!sla) return null;
                              
                              return (
                                <div className={`mb-3 px-3 py-2 rounded-lg border ${
                                  sla.isExpired ? 'bg-red-50 border-red-200' : 
                                  sla.hoursRemaining < 6 ? 'bg-orange-50 border-orange-200' : 
                                  'bg-blue-50 border-blue-200'
                                }`}>
                                  <div className="flex items-center gap-2 text-xs">
                                    <Clock className={`w-3.5 h-3.5 ${
                                      sla.isExpired ? 'text-red-600' : 
                                      sla.hoursRemaining < 6 ? 'text-orange-600' : 
                                      'text-blue-600'
                                    }`} />
                                    <span className={`font-semibold ${
                                      sla.isExpired ? 'text-red-700' : 
                                      sla.hoursRemaining < 6 ? 'text-orange-700' : 
                                      'text-blue-700'
                                    }`}>
                                      SLA: {sla.isExpired 
                                        ? `${Math.abs(sla.hoursRemaining)} saat geçti ⚠️` 
                                        : `${sla.hoursRemaining} saat kaldı`
                                      }
                                    </span>
                                  </div>
                                </div>
                              );
                            })()
                          )}
                          
                          <div className="flex flex-wrap gap-2">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                              statusConfig.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                              statusConfig.color === 'green' ? 'bg-green-100 text-green-700' :
                              statusConfig.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                              statusConfig.color === 'amber' ? 'bg-amber-100 text-amber-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              <StatusIcon className="w-3.5 h-3.5" />
                              {statusConfig.label}
                            </span>
                            
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              ticket.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                              ticket.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                              ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {ticket.priority === 'urgent' ? '🔥 Acil' :
                               ticket.priority === 'high' ? '⚡ Yüksek' :
                               ticket.priority === 'medium' ? '📌 Normal' : '📋 Düşük'}
                            </span>
                          </div>
                        </div>

                        {/* Sağ Kısım: Durum Değiştirme */}
                        <div className="flex flex-col gap-2 min-w-[200px]" onClick={(e) => e.stopPropagation()}>
                          {statusConfig.next && (
                            <button
                              onClick={() => handleStatusChange(ticket.id, statusConfig.next)}
                              disabled={updating === ticket.id}
                              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                                updating === ticket.id
                                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg'
                              }`}
                            >
                              {updating === ticket.id ? (
                                <>
                                  <RefreshCw className="w-4 h-4 animate-spin" />
                                  Güncelleniyor...
                                </>
                              ) : (
                                <>
                                  {TICKET_STATUS[statusConfig.next].icon && 
                                    React.createElement(TICKET_STATUS[statusConfig.next].icon, { className: "w-4 h-4" })
                                  }
                                  → {TICKET_STATUS[statusConfig.next].label}
                                </>
                              )}
                            </button>
                          )}
                          
                          {ticket.status === 'closed' && (
                            <div className="px-4 py-2 bg-gray-100 rounded-lg text-center">
                              <span className="text-sm font-medium text-gray-600">✅ Tamamlandı</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Ticket Detay Modal */}
      {selectedTicket && (
        <TicketDetailModal 
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          customerEmail={getCustomerEmail(selectedTicket.customerId)}
        />
      )}
    </div>
  );
}
