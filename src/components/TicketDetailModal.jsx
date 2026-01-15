import React from 'react';
import { X, Calendar, Clock, AlertCircle, User, Package } from 'lucide-react';
import { TICKET_STATUS, THEME_COLORS, calculateSLA } from '../constants';

export default function TicketDetailModal({ ticket, onClose, customerEmail }) {
  if (!ticket) return null;

  const statusConfig = TICKET_STATUS[ticket.status] || TICKET_STATUS.open;
  const StatusIcon = statusConfig.icon;
  const themeColors = THEME_COLORS[statusConfig.theme];
  
  const sla = calculateSLA(ticket.createdAt, ticket.slaHours || 48);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start z-10 rounded-t-2xl">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${themeColors.bg}`}>
                <StatusIcon className={`w-5 h-5 ${themeColors.text}`} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{ticket.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${themeColors.bg} ${themeColors.text} border ${themeColors.border}`}>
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
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* SLA Tracking */}
          {sla && ticket.status !== 'closed' && ticket.status !== 'resolved' && (
            <div className={`p-4 rounded-xl border-2 ${
              sla.isExpired ? 'bg-red-50 border-red-200' : 
              sla.hoursRemaining < 6 ? 'bg-orange-50 border-orange-200' : 
              'bg-blue-50 border-blue-200'
            }`}>
              <div className="flex items-center gap-3 mb-3">
                <Clock className={`w-5 h-5 ${
                  sla.isExpired ? 'text-red-600' : 
                  sla.hoursRemaining < 6 ? 'text-orange-600' : 
                  'text-blue-600'
                }`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-semibold text-gray-700">SLA Süresi</span>
                    <span className={`text-sm font-bold ${
                      sla.isExpired ? 'text-red-700' : 
                      sla.hoursRemaining < 6 ? 'text-orange-700' : 
                      'text-blue-700'
                    }`}>
                      {sla.isExpired 
                        ? `${Math.abs(sla.hoursRemaining)} saat geçti ⚠️` 
                        : `${sla.hoursRemaining} saat kaldı`
                      }
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        sla.isExpired ? 'bg-red-600' : 
                        sla.hoursRemaining < 6 ? 'bg-orange-500' : 
                        'bg-blue-600'
                      }`}
                      style={{ width: `${Math.min(100, sla.percentage)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Son müdahale: {sla.deadline.toLocaleDateString('tr-TR')} {sla.deadline.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          )}

          {/* Açıklama */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Sorun Açıklaması
            </h3>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
            </div>
          </div>

          {/* Bilgiler */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Müşteri */}
            {customerEmail && (
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-semibold text-gray-700">Müşteri</span>
                </div>
                <p className="text-sm text-gray-600">{customerEmail}</p>
              </div>
            )}

            {/* Oluşturulma */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-700">Oluşturulma</span>
              </div>
              <p className="text-sm text-gray-600">
                {ticket.createdAt?.seconds 
                  ? new Date(ticket.createdAt.seconds * 1000).toLocaleDateString('tr-TR', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })
                  : 'Şimdi'
                }
              </p>
            </div>

            {/* SLA Süresi */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-700">SLA Süresi</span>
              </div>
              <p className="text-sm text-gray-600">{ticket.slaHours || 48} saat</p>
            </div>

            {/* Durum Açıklaması */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-700">Durum Açıklaması</span>
              </div>
              <p className="text-sm text-gray-600">{statusConfig.description}</p>
            </div>
          </div>

          {/* Timeline (Gelecekte eklenecek) */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Zaman Çizelgesi</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="w-0.5 h-full bg-gray-200"></div>
                </div>
                <div className="pb-4">
                  <p className="font-semibold text-sm text-gray-800">Talep Oluşturuldu</p>
                  <p className="text-xs text-gray-500">
                    {ticket.createdAt?.seconds 
                      ? new Date(ticket.createdAt.seconds * 1000).toLocaleDateString('tr-TR', { 
                          day: 'numeric', 
                          month: 'long',
                          hour: '2-digit',
                          minute: '2-digit'
                        })
                      : 'Şimdi'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 rounded-b-2xl">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-all"
          >
            Kapat
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
