import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { CupcakeCard } from './CupcakeCard';
import { Flavor, DeliveryMethod } from '../types';
import { 
  ShoppingBag, 
  Store, 
  Truck, 
  CheckCircle2, 
  Sparkles, 
  Info, 
  Phone, 
  User, 
  MapPin, 
  ArrowRight, 
  Plus, 
  Minus,
  MessageSquare,
  BadgeAlert
} from 'lucide-react';
import { motion } from 'motion/react';
import { sounds } from '../utils/audio';

interface OrderFormProps {
  onOrderCompleted: () => void;
  onGoToCustomizer: () => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({ onOrderCompleted, onGoToCustomizer }) => {
  const {
    flavors,
    selectedFlavor,
    setSelectedFlavor,
    quantity,
    setQuantity,
    deliveryMethod,
    setDeliveryMethod,
    customer,
    setCustomer,
    calculateDeliveryCost,
    placeOrder,
  } = useOrder();

  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string; address?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Real-time calculated price values
  const unitPrice = selectedFlavor.basePrice; // S/. 2.00
  const subtotal = quantity * unitPrice;
  const deliveryCost = calculateDeliveryCost(quantity, deliveryMethod);
  const total = subtotal + deliveryCost;

  // Preset box sizes
  const presetPacks = [
    { qty: 4, label: 'Cajita x4', popular: false, desc: 'Snack individual o pareja' },
    { qty: 6, label: 'Pack x6', popular: true, desc: 'Ideal para compartir' },
    { qty: 12, label: 'Docena x12', popular: true, desc: 'Reuniones y cumpleaños' },
    { qty: 24, label: 'Banquete x24', popular: false, desc: 'Eventos corporativos' },
  ];

  const handleQtyChange = (newQty: number) => {
    if (newQty < 1) return;
    if (newQty > 100) return;
    sounds.playPop();
    setQuantity(newQty);
  };

  const validateForm = (): boolean => {
    const errors: { name?: string; phone?: string; address?: string } = {};

    if (!customer.name.trim()) {
      errors.name = 'Por favor ingresa tu nombre completo';
    }
    if (!customer.phone.trim()) {
      errors.phone = 'Por favor ingresa tu número de celular';
    } else if (customer.phone.trim().length < 8) {
      errors.phone = 'Ingresa un número de celular válido (mínimo 8 dígitos)';
    }

    if (deliveryMethod === 'delivery' && !customer.address.trim()) {
      errors.address = 'La dirección de entrega es obligatoria para Delivery';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      sounds.playNotificationChime();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder();
      setIsSubmitting(false);
      onOrderCompleted();
    }, 400);
  };

  return (
    <form id="cupcake-order-form" onSubmit={handleSubmit} className="space-y-8">
      {/* Top Value Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🇵🇪</span>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Pide tus Cupcakes con Pulpa Regional & Panela
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600">
              Endulzados naturalmente con panela no refinada • Precio base:{' '}
              <strong className="text-amber-800 font-bold">S/. 2.00 por cupcake</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToCustomizer}
            className="inline-flex items-center gap-2 bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 px-4 py-2 rounded-2xl text-xs font-bold shadow-xs transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            ¿Quieres armar una caja con sabores mixtos? Probar Configurador →
          </button>
        </div>
      </div>

      {/* STEP 1: FLAVOR SELECTION (Presented as interactive buttons with images) */}
      <section className="space-y-4" id="step-flavor-selection">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center shadow-xs">
              1
            </span>
            <h3 className="text-lg font-black text-stone-900 tracking-tight">
              Selecciona el Sabor del Cupcake
            </h3>
          </div>
          <span className="text-xs text-stone-500 font-medium">
            Mostrando {flavors.length} sabores regionales
          </span>
        </div>

        {/* Flavors Grid with Buttons & Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flavors.map((flavor: Flavor) => (
            <CupcakeCard
              key={flavor.id}
              flavor={flavor}
              isSelected={selectedFlavor.id === flavor.id}
              onSelect={setSelectedFlavor}
            />
          ))}
        </div>
      </section>

      {/* STEP 2: QUANTITY SELECTOR & LIVE PRICE CALCULATION */}
      <section className="space-y-4" id="step-quantity-selection">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center shadow-xs">
            2
          </span>
          <h3 className="text-lg font-black text-stone-900 tracking-tight">
            Elige la Cantidad
          </h3>
        </div>

        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
          {/* Preset Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {presetPacks.map((pack) => {
              const isPackSelected = quantity === pack.qty;
              return (
                <button
                  key={pack.qty}
                  id={`preset-qty-${pack.qty}`}
                  type="button"
                  onClick={() => handleQtyChange(pack.qty)}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                    isPackSelected
                      ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-400/20 text-stone-900'
                      : 'border-stone-200 hover:border-amber-300 bg-stone-50/50 text-stone-700'
                  }`}
                >
                  {pack.popular && (
                    <span className="absolute -top-2.5 right-2 bg-amber-500 text-stone-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Popular
                    </span>
                  )}
                  <div className="font-extrabold text-sm sm:text-base text-stone-900">
                    {pack.label}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5 font-medium">{pack.desc}</div>
                  <div className="mt-2 text-xs font-bold text-amber-800">
                    S/. {(pack.qty * 2.0).toFixed(2)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stepper Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Cantidad Personalizada
              </span>
              <p className="text-sm font-semibold text-stone-800">
                Ajusta unidades según tu necesidad
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                id="qty-minus-btn"
                onClick={() => handleQtyChange(quantity - 1)}
                disabled={quantity <= 1}
                className="w-10 h-10 rounded-xl bg-white border border-stone-300 hover:border-amber-500 text-stone-800 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="w-16 text-center">
                <span className="text-2xl font-black text-stone-900 font-mono">
                  {quantity}
                </span>
                <span className="block text-[10px] text-stone-500 font-semibold uppercase">
                  unidades
                </span>
              </div>

              <button
                type="button"
                id="qty-plus-btn"
                onClick={() => handleQtyChange(quantity + 1)}
                className="w-10 h-10 rounded-xl bg-white border border-stone-300 hover:border-amber-500 text-stone-800 flex items-center justify-center shadow-xs transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 3: CONTACT INFORMATION (Nombre, Celular, Dirección) */}
      <section className="space-y-4" id="step-contact-info">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center shadow-xs">
            3
          </span>
          <h3 className="text-lg font-black text-stone-900 tracking-tight">
            Datos de Contacto
          </h3>
        </div>

        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nombre Completo */}
            <div>
              <label htmlFor="customer-name" className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-600" />
                Nombre Completo *
              </label>
              <input
                id="customer-name"
                type="text"
                required
                value={customer.name}
                onChange={(e) => {
                  setCustomer((prev) => ({ ...prev, name: e.target.value }));
                  if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Ej. Lenin Díaz Castillo"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 transition-all ${
                  formErrors.name
                    ? 'border-red-400 focus:ring-red-300 bg-red-50/30'
                    : 'border-stone-300 focus:border-amber-500 focus:ring-amber-200'
                }`}
              />
              {formErrors.name && (
                <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.name}</p>
              )}
            </div>

            {/* Celular / WhatsApp */}
            <div>
              <label htmlFor="customer-phone" className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                Celular / WhatsApp *
              </label>
              <input
                id="customer-phone"
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => {
                  setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                  if (formErrors.phone) setFormErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="Ej. 987 654 321"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 transition-all ${
                  formErrors.phone
                    ? 'border-red-400 focus:ring-red-300 bg-red-50/30'
                    : 'border-stone-300 focus:border-amber-500 focus:ring-amber-200'
                }`}
              />
              {formErrors.phone && (
                <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.phone}</p>
              )}
            </div>
          </div>

          {/* Dirección */}
          <div>
            <label htmlFor="customer-address" className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              Dirección de Entrega {deliveryMethod === 'delivery' ? '*' : '(Opcional para recojo)'}
            </label>
            <input
              id="customer-address"
              type="text"
              value={customer.address}
              onChange={(e) => {
                setCustomer((prev) => ({ ...prev, address: e.target.value }));
                if (formErrors.address) setFormErrors((prev) => ({ ...prev, address: undefined }));
              }}
              placeholder="Ej. Av. Larco 450, Dpto 402 - Miraflores (Referencia: Frente al parque)"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 transition-all ${
                formErrors.address
                  ? 'border-red-400 focus:ring-red-300 bg-red-50/30'
                  : 'border-stone-300 focus:border-amber-500 focus:ring-amber-200'
              }`}
            />
            {formErrors.address && (
              <p className="text-xs text-red-600 mt-1 font-medium">{formErrors.address}</p>
            )}
          </div>

          {/* Dedicatoria / Notas adicionales */}
          <div>
            <label htmlFor="customer-notes" className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
              Dedicatoria o Instrucción de Preparación (Opcional)
            </label>
            <input
              id="customer-notes"
              type="text"
              value={customer.deliveryNotes}
              onChange={(e) => setCustomer((prev) => ({ ...prev, deliveryNotes: e.target.value }))}
              placeholder="Ej. Escribir tarjetita: '¡Feliz Cumpleaños Mamá!' o 'Empacar con cinta ecológica'"
              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm text-stone-900 bg-stone-50/50 focus:bg-white focus:border-amber-500 focus:outline-hidden focus:ring-2 focus:ring-amber-200 transition-all"
            />
          </div>
        </div>
      </section>

      {/* STEP 4: DELIVERY METHOD (Recoger en Pastelería vs Delivery) */}
      <section className="space-y-4" id="step-delivery-method">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center shadow-xs">
            4
          </span>
          <h3 className="text-lg font-black text-stone-900 tracking-tight">
            Opción de Entrega
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Option A: Recoger en Pastelería */}
          <button
            id="delivery-option-pickup"
            type="button"
            onClick={() => {
              sounds.playPop();
              setDeliveryMethod('pickup');
            }}
            className={`p-5 rounded-3xl border-2 text-left transition-all relative ${
              deliveryMethod === 'pickup'
                ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-400/20 shadow-md'
                : 'border-stone-200 hover:border-amber-300 bg-white shadow-xs'
            }`}
          >
            {deliveryMethod === 'pickup' && (
              <div className="absolute top-4 right-4 text-amber-600">
                <CheckCircle2 className="w-5 h-5 fill-amber-500 text-white" />
              </div>
            )}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-100 text-amber-800 rounded-2xl">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-stone-900 text-base">
                  Recoger en Pastelería
                </h4>
                <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-0.5">
                  Sin costo adicional (S/. 0.00)
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-600 mt-3 leading-relaxed">
              Recógelo recién horneado en nuestro taller artesanal: <strong>Av. La Mar 820, Miraflores</strong>.
            </p>
          </button>

          {/* Option B: Delivery */}
          <button
            id="delivery-option-delivery"
            type="button"
            onClick={() => {
              sounds.playPop();
              setDeliveryMethod('delivery');
            }}
            className={`p-5 rounded-3xl border-2 text-left transition-all relative ${
              deliveryMethod === 'delivery'
                ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-400/20 shadow-md'
                : 'border-stone-200 hover:border-amber-300 bg-white shadow-xs'
            }`}
          >
            {deliveryMethod === 'delivery' && (
              <div className="absolute top-4 right-4 text-amber-600">
                <CheckCircle2 className="w-5 h-5 fill-amber-500 text-white" />
              </div>
            )}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 text-orange-800 rounded-2xl">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-stone-900 text-base">
                  Delivery a Domicilio
                </h4>
                <span className="inline-block text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full mt-0.5">
                  {quantity > 12 ? 'Costo adicional: +S/. 5.00' : 'Tarifa estándar: S/. 0.00'}
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-600 mt-3 leading-relaxed">
              Envío con caja térmica segura. <em>(Nota: Costo adicional de S/. 5.00 solo para pedidos mayores de 12 unidades).</em>
            </p>
          </button>
        </div>
      </section>

      {/* SUMMARY BOX & AUTOMATIC TOTAL PRICE DISPLAY WITH CUPCAKE IMAGE */}
      <section className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-800 space-y-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Visual Showcase of Selected Cupcake */}
          <div className="flex items-center gap-4 w-full lg:w-auto bg-stone-800/80 p-3.5 rounded-2xl border border-stone-700">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-stone-950 flex-shrink-0 border-2 border-amber-500/50 shadow-md">
              <img
                src={selectedFlavor.image}
                alt={`Cupcake de ${selectedFlavor.name}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                Cupcake Seleccionado
              </span>
              <h4 className="text-lg sm:text-xl font-extrabold text-white">
                {selectedFlavor.name}
              </h4>
              <p className="text-xs text-stone-300 mt-0.5">
                {quantity} {quantity === 1 ? 'unidad' : 'unidades'} × S/. {unitPrice.toFixed(2)}
              </p>
              <span className="inline-block text-[11px] text-amber-300/80 mt-1">
                🌱 Con panela orgánica & pulpa regional
              </span>
            </div>
          </div>

          {/* Pricing Breakdown Breakdown */}
          <div className="w-full lg:w-72 space-y-2 text-sm bg-stone-800/50 p-4 rounded-2xl border border-stone-700/60">
            <div className="flex justify-between text-stone-300">
              <span>Subtotal ({quantity} cupcakes):</span>
              <span className="font-semibold text-white">S/. {subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-stone-300">
              <span>Modo de Entrega:</span>
              <span className="font-medium text-amber-300">
                {deliveryMethod === 'pickup' ? 'Recojo (Gratis)' : 'Delivery'}
              </span>
            </div>

            <div className="flex justify-between text-stone-300">
              <span>Costo de Envío:</span>
              <span className="font-semibold text-white">
                {deliveryCost > 0 ? `+S/. ${deliveryCost.toFixed(2)}` : 'S/. 0.00'}
              </span>
            </div>

            {deliveryMethod === 'delivery' && quantity > 12 && (
              <div className="text-[11px] text-amber-300/90 flex items-center gap-1">
                <BadgeAlert className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>+S/. 5.00 aplicado (&gt; 12 unidades)</span>
              </div>
            )}

            <div className="pt-2 border-t border-stone-700 flex justify-between items-baseline">
              <span className="text-base font-extrabold text-white">Total a Pagar:</span>
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                S/. {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Submit Order Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-800">
          <div className="text-xs text-stone-400 flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Al confirmar, tu pedido pasará de inmediato a <strong>'Inicio de Preparación'</strong> con notificaciones push animadas.</span>
          </div>

          <button
            id="confirm-order-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-w-[260px] py-4 px-8 rounded-2xl font-black text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 shadow-xl shadow-amber-900/30 hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2.5 text-base cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Registrando pedido...</span>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Confirmar Pedido (S/. {total.toFixed(2)})</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </section>
    </form>
  );
};
