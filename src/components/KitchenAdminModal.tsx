import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { OrderStage } from '../types';
import { 
  ChefHat, 
  Flame, 
  Store, 
  Truck, 
  Clock, 
  CheckCircle2, 
  X, 
  ArrowRight, 
  Sparkles, 
  Phone, 
  User, 
  MapPin, 
  AlertCircle 
} from 'lucide-react';
import { sounds } from '../utils/audio';

interface KitchenAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTrackOrder: (orderId: string) => void;
}

export const KitchenAdminModal: React.FC<KitchenAdminModalProps> = ({
  isOpen,
  onClose,
  onTrackOrder,
}) => {
  const { orders, advanceOrderStage } = useOrder();
  const [filterStage, setFilterStage] = useState<'all' | OrderStage>('all');

  if (!isOpen) return null;

  const filteredOrders = orders.filter(o => filterStage === 'all' ? true : o.stage === filterStage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-stone-900 text-stone-100 border border-stone-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg sm:text-xl">
                Panel de Cocina & Taller de Pastelería
              </h3>
              <p className="text-xs text-stone-400">
                Gestiona las etapas de preparación y emite notificaciones push a los clientes
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="p-4 bg-stone-900 border-b border-stone-800 flex flex-wrap gap-2 items-center justify-between text-xs">
          <div className="flex gap-1.5 overflow-x-auto">
            {[
              { key: 'all', label: `Todos (${orders.length})` },
              { key: 'inicio', label: `Inicio (${orders.filter(o => o.stage === 'inicio').length})` },
              { key: 'preparacion', label: `En Horno/Batido (${orders.filter(o => o.stage === 'preparacion').length})` },
              { key: 'listo', label: `Listo (${orders.filter(o => o.stage === 'listo').length})` },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilterStage(tab.key as any)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                  filterStage === tab.key
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-stone-800 text-stone-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-stone-400 hidden sm:inline">
            Horno artesanal & mesa de decorado activa
          </span>
        </div>

        {/* Orders Queue */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 text-stone-500 space-y-3">
              <AlertCircle className="w-10 h-10 mx-auto text-stone-600" />
              <p className="text-base font-bold text-stone-400">No hay pedidos en esta etapa</p>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Los nuevos pedidos realizados por los clientes aparecerán automáticamente aquí en la cocina.
              </p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div
                key={order.id}
                className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-5 space-y-4 hover:border-stone-600 transition-colors"
              >
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-amber-400 font-mono font-black text-sm">
                      #{order.orderNumber}
                    </span>
                    <span className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                      order.stage === 'inicio' ? 'bg-purple-950 text-purple-300 border-purple-800' :
                      order.stage === 'preparacion' ? 'bg-orange-950 text-orange-300 border-orange-800' :
                      'bg-emerald-950 text-emerald-300 border-emerald-800'
                    }`}>
                      {order.stage === 'inicio' ? '1. Inicio de Preparación' :
                       order.stage === 'preparacion' ? '2. En Preparación' :
                       '3. Listo para Recoger / Entrega'}
                    </span>
                    <span className="text-stone-400 text-xs flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {order.stageUpdatedAt}
                    </span>
                  </div>

                  <span className="text-sm font-bold text-amber-300">
                    Total: S/. {order.total.toFixed(2)} ({order.totalUnits} cupcakes)
                  </span>
                </div>

                {/* Content & Customer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Cupcakes list */}
                  <div className="space-y-1.5">
                    <span className="font-bold text-stone-400 uppercase tracking-wider block text-[10px]">
                      Sabores a Elaborar:
                    </span>
                    {order.items.map((it, i) => (
                      <div key={i} className="flex justify-between items-center bg-stone-900/60 p-2 rounded-xl border border-stone-800">
                        <div className="flex items-center gap-2">
                          <img src={it.image} alt={it.flavorName} className="w-7 h-7 rounded-lg object-cover" />
                          <span className="font-semibold text-stone-200">{it.flavorName}</span>
                        </div>
                        <span className="font-bold text-amber-400">{it.quantity} unidades</span>
                      </div>
                    ))}
                  </div>

                  {/* Customer details */}
                  <div className="space-y-2 bg-stone-900/60 p-3 rounded-xl border border-stone-800">
                    <div className="flex items-center gap-2 text-stone-300">
                      <User className="w-3.5 h-3.5 text-amber-400" />
                      <span>{order.customer.name || 'Cliente'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-300">
                      <Phone className="w-3.5 h-3.5 text-amber-400" />
                      <span>{order.customer.phone || 'Sin celular'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-300">
                      {order.deliveryMethod === 'pickup' ? <Store className="w-3.5 h-3.5 text-emerald-400" /> : <Truck className="w-3.5 h-3.5 text-orange-400" />}
                      <span className="truncate">
                        {order.deliveryMethod === 'pickup' ? 'Recojo en Mostrador' : order.customer.address}
                      </span>
                    </div>
                    {order.customer.deliveryNotes && (
                      <p className="text-[11px] text-amber-300/90 italic pt-1 border-t border-stone-800">
                        "{order.customer.deliveryNotes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Stage Advancement Controls */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-stone-700">
                  <button
                    onClick={() => {
                      onClose();
                      onTrackOrder(order.id);
                    }}
                    className="text-xs text-stone-400 hover:text-amber-300 underline underline-offset-2"
                  >
                    Ver en pantalla de cliente →
                  </button>

                  <div className="flex items-center gap-2">
                    {order.stage === 'inicio' && (
                      <button
                        onClick={() => {
                          sounds.playPop();
                          advanceOrderStage(order.id, 'preparacion');
                        }}
                        className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Pasar a 'En Preparación' (Horno/Batido)</span>
                      </button>
                    )}

                    {order.stage === 'preparacion' && (
                      <button
                        onClick={() => {
                          sounds.playSuccessFanfare();
                          advanceOrderStage(order.id, 'listo');
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Marcar 'Listo para Recoger / Entrega'</span>
                      </button>
                    )}

                    {order.stage === 'listo' && (
                      <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Pedido Completado</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 text-center text-xs text-stone-400 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Al avanzar cada estado, el sistema emitirá automáticamente una Notificación Push Animada con sonido al cliente.</span>
        </div>
      </div>
    </div>
  );
};
