import React from 'react';
import { Wrench, CheckCircle, Clock, Shield, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const PACKAGES = {
  base: { name: 'Base', price: 75000, maintenance: 3, tickets: 5, sla: 48, color: 'blue' },
  base_plus: { name: 'Base+', price: 125000, maintenance: 2, tickets: 8, sla: 36, color: 'purple' },
  platinum: { name: 'Platinum', price: 225000, maintenance: 1, tickets: 12, sla: 12, color: 'amber' }
};

export default function LandingPage({ onLoginClick, onRegisterClick }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Bilene İşlet</h1>
                <p className="text-xs text-gray-500">İşletmenizin BT Ortağı</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={onLoginClick}
                className="px-5 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all"
              >
                Giriş Yap
              </button>
              <button 
                onClick={onRegisterClick}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg transition-all"
              >
                Hemen Başla
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            İşletmenizin BT İhtiyaçları İçin
            <br />
            Güvenilir Çözüm Ortağı
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            KOBİ ve kurumsal firmalara özel, SLA garantili yıllık bakım-onarım anlaşmaları ile teknik sorunlarınızı hızla çözüyoruz
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onRegisterClick}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-xl hover:shadow-2xl transition-all font-semibold flex items-center justify-center gap-2"
            >
              Ücretsiz Teklif Al
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#packages"
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all font-semibold"
            >
              Paketleri İncele
            </a>
          </div>
        </div>

        {/* Özellikler */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">SLA Garantisi</h3>
            <p className="text-gray-600">
              12-48 saat içinde müdahale garantisi. Acil durumlar için öncelikli destek.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Sınırsız Cihaz</h3>
            <p className="text-gray-600">
              Tüm paketlerimizde sınırsız cihaz kaydı. Sunucu, yazıcı, POS, network cihazları.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all">
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Düzenli Bakım</h3>
            <p className="text-gray-600">
              1-3 ayda bir ücretsiz düzenli bakım. Sorunları önceden tespit ediyoruz.
            </p>
          </div>
        </div>

        {/* Paketler */}
        <div id="packages" className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">Paketlerimiz</h3>
            <p className="text-gray-600 text-lg">İşletmenizin ihtiyacına uygun paketi seçin</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(PACKAGES).map(([key, pkg]) => (
              <div 
                key={key} 
                className={`bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all relative overflow-hidden ${
                  key === 'platinum' ? 'border-4 border-amber-400' : ''
                }`}
              >
                {key === 'platinum' && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-1 text-xs font-bold rounded-bl-xl">
                    ÖNERİLEN
                  </div>
                )}
                
                <div className={`inline-block px-4 py-1 ${
                  pkg.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                  pkg.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                  'bg-amber-100 text-amber-700'
                } rounded-full text-sm font-semibold mb-4`}>
                  {pkg.name}
                </div>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-gray-800 mb-2">
                    {pkg.price.toLocaleString('tr-TR')} ₺
                    <span className="text-lg text-gray-500 font-normal">/yıl</span>
                  </div>
                  <p className="text-sm text-gray-500">KDV Hariç</p>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{pkg.maintenance} ayda 1 ücretsiz bakım</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{pkg.tickets} ücretsiz destek çağrısı</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{pkg.sla} saat SLA garantisi</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Sınırsız cihaz kaydı</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Online talep yönetimi</span>
                  </li>
                </ul>

                <button 
                  onClick={onRegisterClick}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-lg transition-all"
                >
                  Hemen Başla
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* İletişim Formu */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Phone className="w-12 h-12 mx-auto text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Teknik Destek Talebi</h3>
            <p className="text-gray-600">Üye olmasanız bile size yardımcı olabiliriz</p>
          </div>

          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                placeholder="Firma Adı" 
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <input 
                placeholder="Yetkili Adı" 
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                placeholder="Telefon" 
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <input 
                placeholder="Email" 
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <textarea 
              placeholder="Sorun Açıklaması" 
              rows="4" 
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
            ></textarea>
            <button 
              type="button"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-lg transition-all"
            >
              Gönder
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-6 h-6" />
                <span className="text-xl font-bold">Bilene İşlet</span>
              </div>
              <p className="text-gray-400">
                İşletmenizin BT ihtiyaçları için güvenilir çözüm ortağınız
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">İletişim</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>0850 XXX XX XX</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@bileneislet.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>İstanbul, Türkiye</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hızlı Linkler</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Hakkımızda</a></li>
                <li><a href="#packages" className="hover:text-white transition-colors">Paketler</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SSS</a></li>
                <li><a href="#" className="hover:text-white transition-colors">İletişim</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Bilene İşlet - Tüm hakları saklıdır</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
