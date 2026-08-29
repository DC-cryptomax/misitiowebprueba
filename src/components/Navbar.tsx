import React from 'react';
import { useOrder } from '../context/OrderContext';
import { 
  Sparkles, 
  Bell, 
  Volume2, 
  VolumeX, 
  PlusCircle, 
  ShoppingBag, 
  Palette, 
  Clock, 
  ChefHat, 
  Info 
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'order' | 'customizer' | 'tracking' | 'kitchen';
  setActiveTab: (tab: 'order' | 'customizer' | 'tracking' | 'kitchen') => void;
  onOpenNotifications: () => void;
  onOpenAddFlavor: () => void;
  onOpenInfo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenNotifications,
  onOpenAddFlavor,
  onOpenInfo,
}) => {
  const { notifications, soundEnabled, setSoundEnabled, activeOrder } = useOrder();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-stone-900 text-stone-100 shadow-md border-b border-stone-800">
      {/* Top Banner: Regional Heritage & Panela Promise */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700 text-stone-50 px-4 py-1 text-center text-xs font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
        <span>100% Zumo y Pulpa de Frutas Regionales del Perú • Endulzados con Panela Orgánica (Bajo en Azúcar)</span>
        <button
          onClick={onOpenInfo}
          className="hidden sm:inline-flex text-[11px] underline font-bold hover:text-amber-100 ml-1"
        >
          Conoce el proceso →
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand Identity */}
          <div
            id="brand-logo-button"
            onClick={() => setActiveTab('order')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-xl shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
              🧁
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-stone-100">
                  Panela & Frutas
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 hidden md:inline-block">
                  Artesanal
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-400 font-medium hidden sm:block">
                Cupcakes Regionales Saludables • S/. 2.00 c/u
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-stone-800/80 p-1.5 rounded-2xl border border-stone-700/60 shadow-inner">
            <button
              id="tab-order-btn"
              onClick={() => setActiveTab('order')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'order'
                  ? 'bg-amber-500 text-stone-950 shadow-md scale-102'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Hacer Pedido</span>
            </button>

            <button
              id="tab-customizer-btn"
              onClick={() => setActiveTab('customizer')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'customizer'
                  ? 'bg-amber-500 text-stone-950 shadow-md scale-102'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Configurador de Sabores</span>
              <span className="bg-amber-400/20 text-amber-200 text-[10px] px-1.5 py-0.2 rounded-full border border-amber-400/30">
                Mix Box
              </span>
            </button>

            <button
              id="tab-tracking-btn"
              onClick={() => setActiveTab('tracking')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all relative ${
                activeTab === 'tracking'
                  ? 'bg-amber-500 text-stone-950 shadow-md scale-102'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/50'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Seguimiento de Pedido</span>
              {activeOrder && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>

            <button
              id="tab-kitchen-btn"
              onClick={() => setActiveTab('kitchen')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'kitchen'
                  ? 'bg-amber-500 text-stone-950 shadow-md scale-102'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-700/50'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>Panel Cocina</span>
            </button>
          </nav>

          {/* Quick Action Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Extensible Flavor Button */}
            <button
              id="add-new-flavor-nav-btn"
              onClick={onOpenAddFlavor}
              title="Añadir nuevo sabor a la carta"
              className="flex items-center gap-1.5 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold px-2.5 sm:px-3 py-2 rounded-xl transition-all shadow-xs"
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Nuevo Sabor</span>
            </button>

            {/* Panela Info Guide */}
            <button
              id="open-info-btn"
              onClick={onOpenInfo}
              title="Aprende sobre la Panela y Frutas"
              className="p-2 rounded-xl text-stone-400 hover:text-stone-200 hover:bg-stone-800 border border-stone-700 transition-colors"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* Sound Mute/Unmute Toggle */}
            <button
              id="sound-toggle-btn"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? 'Silenciar notificaciones y efectos' : 'Activar sonido'}
              className={`p-2 rounded-xl border transition-colors ${
                soundEnabled
                  ? 'text-amber-400 bg-amber-950/40 border-amber-500/40'
                  : 'text-stone-500 bg-stone-800 border-stone-700'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Notifications Bell */}
            <button
              id="notifications-bell-btn"
              onClick={onOpenNotifications}
              title="Ver notificaciones push"
              className="relative p-2 rounded-xl text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 border border-stone-700 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-stone-950 font-black text-[10px] rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex lg:hidden overflow-x-auto py-2 gap-1 border-t border-stone-800 text-xs no-scrollbar">
          <button
            onClick={() => setActiveTab('order')}
            className={`flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'order' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Hacer Pedido
          </button>

          <button
            onClick={() => setActiveTab('customizer')}
            className={`flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'customizer' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            Configurador
          </button>

          <button
            onClick={() => setActiveTab('tracking')}
            className={`flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'tracking' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Seguimiento
          </button>

          <button
            onClick={() => setActiveTab('kitchen')}
            className={`py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 whitespace-nowrap ${
              activeTab === 'kitchen' ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            Cocina
          </button>
        </div>
      </div>
    </header>
  );
};
