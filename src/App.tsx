import React, { useState } from 'react';
import { OrderProvider, useOrder } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { OrderForm } from './components/OrderForm';
import { FlavorConfigurator } from './components/FlavorConfigurator';
import { OrderTracking } from './components/OrderTracking';
import { KitchenAdminModal } from './components/KitchenAdminModal';
import { AddFlavorModal } from './components/AddFlavorModal';
import { FruitPanelaInfoModal } from './components/FruitPanelaInfoModal';
import { NotificationCenter } from './components/NotificationCenter';
import { 
  Sparkles, 
  Leaf, 
  MapPin, 
  Phone, 
  Heart, 
  ChefHat, 
  ShieldCheck, 
  Award 
} from 'lucide-react';

function MainApp() {
  const [activeTab, setActiveTab] = useState<'order' | 'customizer' | 'tracking' | 'kitchen'>('order');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAddFlavorOpen, setIsAddFlavorOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isKitchenOpen, setIsKitchenOpen] = useState(false);

  const { activeOrder, setActiveOrderById } = useOrder();

  const handleOrderCompleted = () => {
    setActiveTab('tracking');
  };

  const handleGoToCustomizer = () => {
    setActiveTab('customizer');
  };

  const handleAddCustomBoxToOrder = () => {
    setActiveTab('tracking');
  };

  const handleNewOrder = () => {
    setActiveTab('order');
  };

  const handleTrackSpecificOrder = (orderId: string) => {
    setActiveOrderById(orderId);
    setActiveTab('tracking');
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-amber-400 selection:text-stone-950">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAddFlavor={() => setIsAddFlavorOpen(true)}
        onOpenInfo={() => setIsInfoOpen(true)}
      />

      {/* Floating and Drawer Notifications */}
      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'order' && (
          <OrderForm
            onOrderCompleted={handleOrderCompleted}
            onGoToCustomizer={handleGoToCustomizer}
          />
        )}

        {activeTab === 'customizer' && (
          <FlavorConfigurator
            onAddCustomBoxToOrder={handleAddCustomBoxToOrder}
          />
        )}

        {activeTab === 'tracking' && (
          <OrderTracking
            onNewOrder={handleNewOrder}
            onOpenKitchen={() => setIsKitchenOpen(true)}
          />
        )}

        {activeTab === 'kitchen' && (
          <div className="space-y-6">
            <div className="bg-stone-900 text-white p-6 rounded-3xl flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Vista de Pastelería & Cocina en Vivo</h2>
                <p className="text-xs text-stone-400">Controla la preparación y emite notificaciones push a tus clientes</p>
              </div>
              <button
                onClick={() => setIsKitchenOpen(true)}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded-xl text-xs font-bold shadow-md"
              >
                Abrir Modal de Gestión Completo 👩‍🍳
              </button>
            </div>
            <OrderTracking
              onNewOrder={handleNewOrder}
              onOpenKitchen={() => setIsKitchenOpen(true)}
            />
          </div>
        )}
      </main>

      {/* Trust & Craftsmanship Highlights */}
      <section className="bg-white border-t border-stone-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-stone-800">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="p-2.5 bg-purple-100 text-purple-800 rounded-xl">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-900">Frutas 100% Regionales</h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  Chicha Morada de Cusco, Lúcuma de Huacho, Arándano de La Libertad y Naranja de Chanchamayo.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="p-2.5 bg-amber-100 text-amber-800 rounded-xl">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-900">Endulzado con Panela</h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  Sin azúcares refinados químicos ni conservantes. Dulzor noble de caña natural.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-900">Precio Justo S/. 2.00</h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  Artesanía accesible para cumpleaños, reuniones familiares y antojos diarios.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="p-2.5 bg-orange-100 text-orange-800 rounded-xl">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-stone-900">Seguimiento en Vivo</h4>
                <p className="text-xs text-stone-600 mt-0.5">
                  Inicio de Preparación, En Horno y Listo para Recoger con notificaciones push animadas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 text-xs py-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-stone-200 font-extrabold text-sm">
              <span>🧁 Panela & Frutas — Cupcakes Regionales Artesanales</span>
            </div>
            <p className="text-stone-400">
              Taller de Pastelería: Av. La Mar 820, Miraflores, Lima • Pedidos WhatsApp: +51 987 654 321
            </p>
          </div>

          <div className="flex items-center gap-4 text-stone-400 font-medium">
            <button onClick={() => setIsInfoOpen(true)} className="hover:text-amber-400 transition-colors">
              Sobre la Panela
            </button>
            <span>•</span>
            <button onClick={() => setIsAddFlavorOpen(true)} className="hover:text-amber-400 transition-colors">
              Añadir Sabores
            </button>
            <span>•</span>
            <button onClick={() => setIsKitchenOpen(true)} className="hover:text-amber-400 transition-colors">
              Panel Chef
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <KitchenAdminModal
        isOpen={isKitchenOpen}
        onClose={() => setIsKitchenOpen(false)}
        onTrackOrder={handleTrackSpecificOrder}
      />

      <AddFlavorModal
        isOpen={isAddFlavorOpen}
        onClose={() => setIsAddFlavorOpen(false)}
      />

      <FruitPanelaInfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <MainApp />
    </OrderProvider>
  );
}
