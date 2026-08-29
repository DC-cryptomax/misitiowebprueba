import React from 'react';
import { useOrder } from '../context/OrderContext';
import { OrderStage } from '../types';
import { 
  ClipboardCheck, 
  Flame, 
  Store, 
  Truck, 
  Clock, 
  User, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  ChevronRight,
  ArrowRight,
  Share2,
  RefreshCw,
  ChefHat
} from 'lucide-react';
import { motion } from 'motion/react';
import { sounds } from '../utils/audio';

interface OrderTrackingProps {
  onNewOrder: () => void;
  onOpenKitchen: () => void;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ onNewOrder, onOpenKitchen }) => {
  const { activeOrder, orders, advanceOrderStage, setActiveOrderById } = useOrder();

  if (!activeOrder) {
    return (
      <div className="bg-white border border-stone-200 rounded-3xl p-10 text-center space-y-4 max-w-xl mx-auto shadow-sm my-8">
        <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto text-2xl">
          🧁
        </div>
        <h3 className="text-xl font-bold text-stone-900">No hay ningún pedido activo en seguimiento</h3>
        <p className="text-stone-600 text-sm">
          Realiza un pedido o selecciona uno de tus pedidos anteriores para ver el estado de horneado en tiempo real.
        </p>
        <button
          onClick={onNewOrder}
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3 rounded-2xl text-sm transition-all shadow-md"
        >
          Hacer un Pedido Ahora →
        </button>
      </div>
    );
  }

  const STAGES: { key: OrderStage; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      key: 'inicio',
      label: 'Inicio de Preparación',
      icon: <ClipboardCheck className="w-5 h-5" />,
      desc: 'Seleccionando zumos frescos y panela orgánica',
    },
    {
      key: 'preparacion',
      label: 'En Preparación',
      icon: <Flame className="w-5 h-5" />,
      desc: 'Batido artesanal, horneado y decorado de frosting',
    },
    {
      key: 'listo',
      label: activeOrder.deliveryMethod === 'pickup' ? 'Listo para Recoger' : 'Listo para Entrega',
      icon: activeOrder.deliveryMethod === 'pickup' ? <Store className="w-5 h-5" /> : <Truck className="w-5 h-5" />,
      desc: activeOrder.deliveryMethod === 'pickup' ? 'Esperando en mostrador de pastelería' : 'Repartidor en ruta a tu dirección',
    },
  ];

  const getStageIndex = (stage: OrderStage): number => {
    switch (stage) {
      case 'inicio': return 0;
      case 'preparacion': return 1;
      case 'listo': return 2;
      default: return 0;
    }
  };

  const currentStageIdx = getStageIndex(activeOrder.stage);

  // Generate WhatsApp formatted text
  const generateWhatsAppMessage = () => {
    const itemsList = activeOrder.items
      .map(it => `• ${it.quantity}x Cupcake ${it.flavorName} (S/. ${it.subtotal.toFixed(2)})`)
      .join('\n');

    const msg = `🧁 *PEDIDO PANELA & FRUTAS #${activeOrder.orderNumber}*\n` +
      `*Cliente:* ${activeOrder.customer.name}\n` +
      `*Celular:* ${activeOrder.customer.phone}\n` +
      `*Modalidad:* ${activeOrder.deliveryMethod === 'pickup' ? 'Recojo en Pastelería' : 'Delivery'}\n` +
      `${activeOrder.deliveryMethod === 'delivery' ? `*Dirección:* ${activeOrder.customer.address}\n` : ''}` +
      `*Estado Actual:* ${STAGES[currentStageIdx].label}\n\n` +
      `*Detalle:*\n${itemsList}\n\n` +
      `*Subtotal:* S/. ${activeOrder.subtotal.toFixed(2)}\n` +
      `*Envío:* S/. ${activeOrder.deliveryCost.toFixed(2)}\n` +
      `*TOTAL:* S/. ${activeOrder.total.toFixed(2)}\n\n` +
      `¡Muchas gracias por preferir repostería artesanal con panela!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/51${activeOrder.customer.phone.replace(/\D/g, '')}?text=${encoded}`, '_blank');
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto" id="order-tracking-container">
      {/* Top Tracking Header */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-300 text-xs font-black px-2.5 py-1 rounded-full border border-amber-500/30 uppercase tracking-wider">
                Seguimiento en Tiempo Real
              </span>
              <span className="text-xs text-stone-400 font-mono">
                Orden #{activeOrder.orderNumber}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Estado de tu Pedido de Cupcakes
            </h2>
          </div>

          {/* Pastelería / Simulation Quick Advancement */}
          <div className="flex items-center gap-2">
            {activeOrder.stage !== 'listo' ? (
              <button
                id="advance-order-step-btn"
                onClick={() => {
                  sounds.playPop();
                  advanceOrderStage(activeOrder.id);
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 px-4 py-2.5 rounded-xl text-xs font-black shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <ChefHat className="w-4 h-4" />
                <span>Simular Siguiente Estado →</span>
              </button>
            ) : (
              <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>¡Pedido Completado!</span>
              </div>
            )}
          </div>
        </div>

        {/* 3-STAGE PROGRESS VISUALIZER */}
        <div className="py-4">
          <div className="relative">
            {/* Background connecting line */}
            <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-2 bg-stone-800 rounded-full hidden sm:block">
              {/* Active fill line */}
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${(currentStageIdx / (STAGES.length - 1)) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>

            {/* Stages Circles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 relative z-10">
              {STAGES.map((stg, idx) => {
                const isPassed = idx < currentStageIdx;
                const isCurrent = idx === currentStageIdx;
                const isPending = idx > currentStageIdx;

                return (
                  <div
                    key={stg.key}
                    className={`flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3 p-4 sm:p-2 rounded-2xl transition-all ${
                      isCurrent
                        ? 'bg-amber-950/40 border border-amber-500/50 sm:border-transparent'
                        : 'bg-stone-800/40 sm:bg-transparent'
                    }`}
                  >
                    {/* Circle Indicator */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-sm shadow-xl transition-all flex-shrink-0 relative ${
                        isPassed
                          ? 'bg-emerald-500 text-stone-950 shadow-emerald-500/20'
                          : isCurrent
                          ? 'bg-gradient-to-tr from-amber-400 to-orange-500 text-stone-950 ring-4 ring-amber-400/30 scale-110'
                          : 'bg-stone-800 text-stone-500 border border-stone-700'
                      }`}
                    >
                      {isPassed ? <CheckCircle2 className="w-7 h-7" /> : stg.icon}

                      {isCurrent && (
                        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-300 rounded-full animate-ping" />
                      )}
                    </div>

                    {/* Stage Text */}
                    <div className="sm:space-y-0.5">
                      <div className="flex items-center sm:justify-center gap-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                          Etapa {idx + 1}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] bg-amber-400 text-stone-950 px-1.5 py-0.2 rounded-full font-black animate-pulse">
                            En curso
                          </span>
                        )}
                      </div>
                      <h4 className={`text-base font-extrabold ${isCurrent ? 'text-white' : isPassed ? 'text-emerald-300' : 'text-stone-400'}`}>
                        {stg.label}
                      </h4>
                      <p className="text-xs text-stone-400 font-medium leading-tight max-w-xs sm:mx-auto">
                        {stg.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Active Status Alert Banner */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3.5">
          <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl flex-shrink-0">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1 text-sm">
            <div className="font-bold text-amber-300">
              {activeOrder.stage === 'inicio' && '📋 Orden ingresada al taller: Seleccionando frutas y panela'}
              {activeOrder.stage === 'preparacion' && '🔥 En Horno y Decorado: Masa esponjosa con pulpa natural y panela'}
              {activeOrder.stage === 'listo' && (
                activeOrder.deliveryMethod === 'pickup'
                  ? '✨ ¡Tus cupcakes están listos para recoger en pastelería!'
                  : '🚀 ¡Repartidor en camino con tu pedido sellado!'
              )}
            </div>
            <p className="text-xs text-stone-300 mt-1">
              Última actualización: <strong>{activeOrder.stageUpdatedAt}</strong> • Recibirás notificaciones push automáticas conforme avance cada etapa.
            </p>
          </div>
        </div>
      </div>

      {/* TWO COLUMN DETAILS: Order Summary & Timeline Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Order Content & Customer Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="font-extrabold text-stone-900 text-lg flex items-center justify-between">
              <span>Detalle de los Cupcakes</span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-700">
                {activeOrder.totalUnits} {activeOrder.totalUnits === 1 ? 'cupcake' : 'cupcakes'}
              </span>
            </h3>

            {/* List of items */}
            <div className="divide-y divide-stone-100">
              {activeOrder.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.flavorName}
                      className="w-14 h-14 rounded-xl object-cover border border-stone-200 shadow-xs flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">{item.flavorName}</h4>
                      <p className="text-xs text-stone-500 font-medium">
                        {item.quantity} unidades × S/. {item.unitPrice.toFixed(2)}
                      </p>
                      {item.customTopping && (
                        <span className="text-[11px] text-amber-700 font-semibold">
                          Topping: {item.customTopping}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="font-mono font-bold text-stone-900 text-sm">
                    S/. {item.subtotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="bg-stone-50 rounded-2xl p-4 space-y-2 text-xs border border-stone-200">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal cupcakes:</span>
                <span className="font-semibold text-stone-900">S/. {activeOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Método de Entrega:</span>
                <span className="font-semibold text-stone-900">
                  {activeOrder.deliveryMethod === 'pickup' ? 'Recojo en Pastelería (Gratis)' : 'Delivery a Domicilio'}
                </span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Costo de Envío:</span>
                <span className="font-semibold text-stone-900">
                  {activeOrder.deliveryCost > 0 ? `+S/. ${activeOrder.deliveryCost.toFixed(2)}` : 'S/. 0.00'}
                </span>
              </div>
              <div className="pt-2 border-t border-stone-200 flex justify-between text-sm font-extrabold text-stone-900">
                <span>Total Abonado / A Pagar:</span>
                <span className="text-base font-black text-amber-700 font-mono">
                  S/. {activeOrder.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Customer & Delivery Information Card */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base">
              Datos de Contacto y Entrega
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                <User className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase">Cliente</span>
                  <p className="font-bold text-stone-900 text-sm">{activeOrder.customer.name || 'Cliente sin nombre'}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                <Phone className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase">Celular / WhatsApp</span>
                  <p className="font-bold text-stone-900 text-sm">{activeOrder.customer.phone || 'No especificado'}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
              <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] text-stone-400 font-bold uppercase">
                  {activeOrder.deliveryMethod === 'pickup' ? 'Lugar de Recojo' : 'Dirección de Entrega'}
                </span>
                <p className="font-bold text-stone-900 text-sm">
                  {activeOrder.deliveryMethod === 'pickup'
                    ? 'Pastelería Panela & Frutas: Av. La Mar 820, Miraflores, Lima'
                    : activeOrder.customer.address || 'Dirección registrada'}
                </p>
                {activeOrder.customer.deliveryNotes && (
                  <p className="text-amber-800 font-medium mt-1">
                    Nota: "{activeOrder.customer.deliveryNotes}"
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline Log & Actions */}
        <div className="lg:col-span-5 space-y-6">
          {/* History Timeline */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Bitácora de Cocina</span>
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-amber-200">
              {activeOrder.stageHistory.map((hist, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-amber-500 border-2 border-white shadow-xs" />
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-stone-900">{hist.label}</span>
                      <span className="text-stone-400 font-mono text-[11px]">{hist.timestamp}</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed bg-stone-50 p-2.5 rounded-xl border border-stone-200/60">
                      {hist.chefNote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-5 shadow-sm space-y-3">
            <h4 className="font-extrabold text-stone-900 text-sm">
              Acciones y Compartir
            </h4>

            <button
              onClick={generateWhatsAppMessage}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Enviar Resumen por WhatsApp</span>
            </button>

            <button
              onClick={onOpenKitchen}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <ChefHat className="w-4 h-4 text-amber-600" />
              <span>Abrir Panel de Cocina (Pastelería)</span>
            </button>

            <button
              onClick={onNewOrder}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Hacer Otro Pedido Nuevo</span>
            </button>
          </div>

          {/* Past orders quick switcher if user has more than 1 */}
          {orders.length > 1 && (
            <div className="bg-white border border-stone-200 rounded-3xl p-4 shadow-sm space-y-2">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                Historial de Pedidos ({orders.length})
              </span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {orders.map((ord) => (
                  <button
                    key={ord.id}
                    onClick={() => {
                      sounds.playPop();
                      setActiveOrderById(ord.id);
                    }}
                    className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      ord.id === activeOrder.id
                        ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
                        : 'hover:bg-stone-100 text-stone-700'
                    }`}
                  >
                    <span>#{ord.orderNumber} ({ord.totalUnits} cupcakes)</span>
                    <span className="font-mono text-[11px] text-stone-500">S/. {ord.total.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
