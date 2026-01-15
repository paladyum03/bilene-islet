import React, { useState, useEffect } from 'react';
import { Plus, Wrench, RefreshCw, AlertCircle, CheckCircle, Clock, XCircle, Monitor } from 'lucide-react';
import { PACKAGES, THEME_COLORS, TICKET_STATUS } from '../constants';
import { getMyTickets, createTicket, getMyDevices, addDevice } from '../api';
import TicketDetailModal from './TicketDetailModal';

export default function CustomerPortal({ user, onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [newTicket, setNewTicket] = useState({ 
    title: '', 
    description: '', 
    priority: 'medium',
    deviceId: ''
  });
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tab, setTab] = useState('tickets');
  const [devices, setDevices] = useState([]);
  const [showDeviceForm, setShowDeviceForm] = useState(false);
  const [newDevice, setNewDevice] = useState({
    type: '',
    brand: '',
    model: '',
    serialNumber: ''
  });

  console.log("=== CUSTOMERPORTAL USER BİLGİSİ ===");
  console.log("👤 User object:", user);
  console.log("🆔 User ID:", user?.id);
  console.log("============================");

  useEffect(() => {
    if (user?.id) {
      loadTickets();
      loadDevices();
    }
  }, [user?.id]);

  const loadTickets = async () => {
    setLoading(true);
    try {
      const data = await getMyTickets(user.id);
      setTickets(data);
    } catch (error) {
      console.error("Veri yükleme hatası:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadDevices = async () => {
    try {
      const data = await getMyDevices(user.id);
      setDevices(data);
    } catch (error) {
      console.error("Cihaz yükleme hatası:", error);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createTicket({
        ...newTicket,
        customerId: user.id
      });
      setShowForm(false);
      setNewTicket({ title: '', description: '', priority: 'medium', deviceId: '' });
      await loadTickets();
    } catch (error) {
      alert('Hata: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddDevice = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addDevice({
        ...newDevice,
        customerId: user.id
      });
      setShowDeviceForm(false);
      setNewDevice({ type: '', brand: '', model: '', serialNumber: '' });
      await loadDevices();
    } catch (error) {
      alert('Hata: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const packageId = user.package?.toLowerCase() || 'base';
  const pkg = PACKAGES[packageId] || PACKAGES.base;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Modern Üst Bar */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Bilene İşlet
              </h1>
              <p className="text-xs text-gray-500">Müşteri Paneli</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-medium text-gray-700">{user.email}</span>
              <span className="text-xs text-gray-500">Paket: {pkg.name}</span>
            </div>
            <button 
              onClick={onLogout} 
              className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-all hover:shadow-md"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        {/* Hero Kart */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Hoşgeldiniz! 👋</h2>
              <p className="text-blue-100 text-lg">{user.email}</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Aktif Paket: {pkg.name}</span>
              </div>
            </div>
            
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center min-w-[200px] border border-white/30">
              <div className="text-5xl font-bold mb-2">{user.remainingFreeTickets ?? pkg.tickets}</div>
              <div className="text-sm text-blue-100">Kalan Destek Hakkı</div>
            </div>
          </div>
        </div>

        {/* Sekmeler */}
        <div className="flex gap-2">
          <button
            onClick={() => setTab('tickets')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              tab === 'tickets'
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            <AlertCircle className="w-5 h-5" />
            Taleplerim
          </button>
          <button
            onClick={() => setTab('devices')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              tab === 'devices'
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            <Monitor className="w-5 h-5" />
            Cihazlarım
          </button>
        </div>

        {/* Aksiyon Barı */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">
              {tab === 'tickets' ? 'Destek Taleplerim' : 'Kayıtlı Cihazlarım'}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              {tab === 'tickets' 
                ? 'Tüm destek taleplerini buradan takip edebilirsiniz'
                : 'Tüm kayıtlı cihazlarınızı görüntüleyin'
              }
            </p>
          </div>
          <button 
            onClick={() => tab === 'tickets' ? setShowForm(true) : setShowDeviceForm(true)} 
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" /> 
            <span className="font-semibold">
              {tab === 'tickets' ? 'Yeni Talep Oluştur' : 'Yeni Cihaz Ekle'}
            </span>
          </button>
        </div>

        {/* Ticket Kartları */}
        {tab === 'tickets' && (
          <div className="space-y-4">
            {loading ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <RefreshCw className="w-12 h-12 mx-auto animate-spin text-blue-600 mb-4" />
                <p className="text-gray-500 font-medium">Talepler yükleniyor...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border-2 border-dashed border-gray-200">
                <AlertCircle className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h4 className="text-xl font-bold text-gray-700 mb-2">Henüz talep bulunmuyor</h4>
                <p className="text-gray-500 mb-6">İlk destek talebinizi oluşturmak için yukarıdaki butonu kullanın</p>
                <button 
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                >
                  Hemen Talep Oluştur
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {tickets.map(ticket => {
                  const statusConfig = TICKET_STATUS[ticket.status] || TICKET_STATUS.open;
                  const statusTheme = THEME_COLORS[statusConfig.theme];
                  const StatusIcon = statusConfig.icon;

                  return (
                    <div 
                      key={ticket.id} 
                      onClick={() => setSelectedTicket(ticket)}
                      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 border border-gray-100 hover:border-blue-200 cursor-pointer"
                    >
                      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-3">
                            <div className={`p-2 rounded-lg ${statusTheme.bg}`}>
                              <StatusIcon className={`w-5 h-5 ${statusTheme.text}`} />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-gray-800 mb-1">{ticket.title}</h4>
                              <p className="text-gray-600 text-sm leading-relaxed">{ticket.description}</p>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusTheme.bg} ${statusTheme.text} border ${statusTheme.border}`}>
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
                        
                        <div className="text-right">
                          <div className="text-xs text-gray-500 mb-1">Oluşturulma</div>
                          <div className="text-sm font-semibold text-gray-700">
                            {ticket.createdAt?.seconds 
                              ? new Date(ticket.createdAt.seconds * 1000).toLocaleDateString('tr-TR', { 
                                  day: 'numeric', 
                                  month: 'long', 
                                  year: 'numeric' 
                                })
                              : 'Şimdi'
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Cihaz Kartları */}
        {tab === 'devices' && (
          <div className="space-y-4">
            {devices.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border-2 border-dashed border-gray-200">
                <Monitor className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h4 className="text-xl font-bold text-gray-700 mb-2">Henüz cihaz eklenmemiş</h4>
                <p className="text-gray-500 mb-6">İlk cihazınızı eklemek için yukarıdaki butonu kullanın</p>
                <button 
                  onClick={() => setShowDeviceForm(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                >
                  Hemen Cihaz Ekle
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {devices.map(device => (
                  <div 
                    key={device.id} 
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100"
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <Monitor className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 mb-1">{device.type}</h4>
                        <p className="text-sm text-gray-600">{device.brand} {device.model}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        device.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {device.status === 'active' ? '✅ Aktif' : '⚠️ Pasif'}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Seri No:</span>
                        <span className="font-medium text-gray-700">{device.serialNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Eklenme:</span>
                        <span className="font-medium text-gray-700">
                          {device.createdAt?.seconds 
                            ? new Date(device.createdAt.seconds * 1000).toLocaleDateString('tr-TR')
                            : 'Şimdi'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Ticket Oluşturma Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl animate-scale-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Yeni Destek Talebi</h3>
            </div>
            
            <form onSubmit={handleCreateTicket} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Konu Başlığı</label>
                <input 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Örn: İnternet bağlantısı kopuyor" 
                  required 
                  value={newTicket.title}
                  onChange={e => setNewTicket({...newTicket, title: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Detaylı Açıklama</label>
                <textarea 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                  placeholder="Sorunu detaylı bir şekilde açıklayın..." 
                  rows="4" 
                  required
                  value={newTicket.description}
                  onChange={e => setNewTicket({...newTicket, description: e.target.value})}
                ></textarea>
              </div>

              {devices.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">İlgili Cihaz (Opsiyonel)</label>
                  <select 
                    className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                    value={newTicket.deviceId}
                    onChange={e => setNewTicket({...newTicket, deviceId: e.target.value})}
                  >
                    <option value="">Cihaz seçilmedi</option>
                    {devices.map(device => (
                      <option key={device.id} value={device.id}>
                        {device.type} - {device.brand} {device.model} ({device.serialNumber})
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Öncelik Seviyesi</label>
                <select 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  value={newTicket.priority}
                  onChange={e => setNewTicket({...newTicket, priority: e.target.value})}
                >
                  <option value="low">📋 Düşük - Acil değil</option>
                  <option value="medium">📌 Normal - Standart süre</option>
                  <option value="high">⚡ Yüksek - Öncelikli</option>
                  <option value="urgent">🔥 Acil - Hemen müdahale</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)} 
                  className="flex-1 px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-xl font-semibold transition-all border-2 border-gray-200"
                >
                  İptal
                </button>
                <button 
                  type="submit" 
                  disabled={submitting} 
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 font-semibold shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Talebi Oluştur
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cihaz Ekleme Modal */}
      {showDeviceForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl animate-scale-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Monitor className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Yeni Cihaz Ekle</h3>
            </div>
            
            <form onSubmit={handleAddDevice} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cihaz Türü</label>
                <select 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  required
                  value={newDevice.type}
                  onChange={e => setNewDevice({...newDevice, type: e.target.value})}
                >
                  <option value="">Seçiniz</option>
                  <option value="Sunucu">🖥️ Sunucu</option>
                  <option value="Yazıcı">🖨️ Yazıcı</option>
                  <option value="POS">💳 POS Cihazı</option>
                  <option value="Network">🌐 Network Cihazı</option>
                  <option value="Bilgisayar">💻 Bilgisayar</option>
                  <option value="Diğer">📦 Diğer</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Marka</label>
                <input 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Örn: HP, Dell, Cisco" 
                  required
                  value={newDevice.brand}
                  onChange={e => setNewDevice({...newDevice, brand: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Model</label>
                <input 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Örn: LaserJet Pro M404" 
                  required
                  value={newDevice.model}
                  onChange={e => setNewDevice({...newDevice, model: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Seri Numarası</label>
                <input 
                  className="w-full border-2 border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Örn: SN123456789" 
                  required
                  value={newDevice.serialNumber}
                  onChange={e => setNewDevice({...newDevice, serialNumber: e.target.value})}
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowDeviceForm(false)} 
                  className="flex-1 px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-xl font-semibold transition-all border-2 border-gray-200"
                >
                  İptal
                </button>
                <button 
                  type="submit" 
                  disabled={submitting} 
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 font-semibold shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Ekleniyor...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Cihazı Ekle
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket Detay Modal */}
      {selectedTicket && (
        <TicketDetailModal 
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          customerEmail={user.email}
        />
      )}
    </div>
  );
}
