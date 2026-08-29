import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { Flavor, OrderItem } from '../types';
import { 
  Sparkles, 
  Layers, 
  Sliders, 
  Check, 
  ShoppingBag, 
  RefreshCw, 
  Wand2, 
  Info, 
  Flame, 
  ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';

interface FlavorConfiguratorProps {
  onAddCustomBoxToOrder: () => void;
}

export const FlavorConfigurator: React.FC<FlavorConfiguratorProps> = ({ onAddCustomBoxToOrder }) => {
  const { flavors, placeOrder, setQuantity, setSelectedFlavor } = useOrder();

  const [boxSize, setBoxSize] = useState<number>(6); // 4, 6, 12, 24
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);
  const [slots, setSlots] = useState<Flavor[]>(() => {
    // Initial fill with flavors rotation
    return Array.from({ length: 6 }, (_, i) => flavors[i % flavors.length] || flavors[0]);
  });

  const [panelaLevel, setPanelaLevel] = useState<'ligero' | 'clasico' | 'artesanal'>('clasico');
  const [selectedTopping, setSelectedTopping] = useState<string>('Canela & Panela fina');

  const TOPPINGS = [
    { name: 'Canela de Ceylán & Clavo molido', desc: 'Aroma especiado tradicional' },
    { name: 'Arándanos andinos enteros', desc: 'Explosión jugosa fresca' },
    { name: 'Rodajita de naranja confitada', desc: 'Toque cítrico crocante' },
    { name: 'Nibs de cacao cusqueño 70%', desc: 'Contraste amargo artesanal' },
    { name: 'Semillas de maracuyá en almíbar', desc: 'Dulce-ácido crujiente' },
    { name: 'Sin topping adicional (Puro)', desc: '100% sabor a fruta y panela' },
  ];

  const handleBoxSizeChange = (newSize: number) => {
    sounds.playPop();
    setBoxSize(newSize);
    setSlots(Array.from({ length: newSize }, (_, i) => flavors[i % flavors.length] || flavors[0]));
    setActiveSlotIdx(0);
  };

  const handleAssignFlavorToSlot = (flavor: Flavor) => {
    sounds.playPop();
    const newSlots = [...slots];
    newSlots[activeSlotIdx] = flavor;
    setSlots(newSlots);
    // Auto advance to next slot for rapid customization
    setActiveSlotIdx((activeSlotIdx + 1) % boxSize);
  };

  const handleFillAllWith = (flavor: Flavor) => {
    sounds.playPop();
    setSlots(Array.from({ length: boxSize }, () => flavor));
  };

  const handleAutoMix = () => {
    sounds.playPop();
    setSlots(Array.from({ length: boxSize }, (_, i) => flavors[i % flavors.length]));
  };

  // Group slots into items for ordering
  const getOrderItemsFromBox = (): OrderItem[] => {
    const counts: Record<string, { flavor: Flavor; count: number }> = {};
    slots.forEach(flv => {
      if (!counts[flv.id]) {
        counts[flv.id] = { flavor: flv, count: 0 };
      }
      counts[flv.id].count += 1;
    });

    return Object.values(counts).map(({ flavor, count }) => ({
      flavorId: flavor.id,
      flavorName: `${flavor.name} (Caja Mixta)`,
      quantity: count,
      unitPrice: flavor.basePrice,
      subtotal: count * flavor.basePrice,
      image: flavor.image,
      customPanelaLevel: panelaLevel,
      customTopping: selectedTopping,
    }));
  };

  const totalPrice = boxSize * 2.00; // S/. 2.00 base price
  const activeFlavor = slots[activeSlotIdx] || flavors[0];

  const handleConfirmCustomBox = () => {
    const items = getOrderItemsFromBox();
    setQuantity(boxSize);
    setSelectedFlavor(slots[0]);
    placeOrder(items);
    onAddCustomBoxToOrder();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto" id="flavor-configurator-container">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-stone-950 font-black text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Configurador Interactivo
            </span>
            <span className="text-amber-300 text-xs font-semibold">
              🎨 Personaliza tu caja al gusto
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Diseña tu Caja de Cupcakes con Sabores Mixtos
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-xl">
            Elige el tamaño de tu caja, asigna cada ranura con tus sabores favoritos de fruta regional y personaliza el nivel de panela orgánica.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAutoMix}
            className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 border border-stone-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Wand2 className="w-4 h-4 text-amber-400" />
            <span>Mix Variado Automático</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left is Box Builder & Flavor Selector, Right is Real-time Visual Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Box Slots & Flavor Picker (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Select Box Size */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center">
                  1
                </span>
                <span>Tamaño de la Caja</span>
              </h3>
              <span className="text-xs font-bold text-amber-800">
                S/. 2.00 por cupcake
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { size: 4, label: 'Caja x4', desc: 'Mini Mix' },
                { size: 6, label: 'Caja x6', desc: 'Degustación' },
                { size: 12, label: 'Caja x12', desc: 'Docena' },
                { size: 24, label: 'Caja x24', desc: 'Fiesta' },
              ].map(b => (
                <button
                  key={b.size}
                  type="button"
                  onClick={() => handleBoxSizeChange(b.size)}
                  className={`p-3 rounded-2xl border-2 text-center transition-all ${
                    boxSize === b.size
                      ? 'border-amber-500 bg-amber-50/80 text-stone-900 font-extrabold ring-2 ring-amber-400/20'
                      : 'border-stone-200 hover:border-amber-300 text-stone-700 font-semibold'
                  }`}
                >
                  <div className="text-sm">{b.label}</div>
                  <div className="text-[11px] text-stone-500">{b.desc}</div>
                  <div className="text-xs text-amber-800 font-bold mt-1">S/. {(b.size * 2).toFixed(2)}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Interactive Box Slots Visualizer */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center">
                  2
                </span>
                <span>Ranuras de la Caja ({boxSize} unidades)</span>
              </h3>
              <span className="text-xs text-stone-500">
                Ranura activa: <strong>#{activeSlotIdx + 1}</strong>
              </span>
            </div>

            <p className="text-xs text-stone-600">
              Haz clic en cualquier ranura y luego elige el sabor de fruta regional abajo:
            </p>

            {/* Visual Box Container */}
            <div className="p-4 bg-amber-950/5 border-2 border-dashed border-amber-300 rounded-2xl">
              <div className={`grid gap-3 ${
                boxSize === 4 ? 'grid-cols-2 sm:grid-cols-4' :
                boxSize === 6 ? 'grid-cols-3 sm:grid-cols-6' :
                boxSize === 12 ? 'grid-cols-4 sm:grid-cols-6' : 'grid-cols-4 sm:grid-cols-8'
              }`}>
                {slots.map((flavor, idx) => {
                  const isActive = activeSlotIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        sounds.playPop();
                        setActiveSlotIdx(idx);
                      }}
                      className={`relative aspect-square rounded-2xl p-1.5 border-2 transition-all flex flex-col items-center justify-center overflow-hidden ${
                        isActive
                          ? 'border-amber-500 ring-4 ring-amber-400/30 scale-105 shadow-md bg-white'
                          : 'border-stone-200 hover:border-amber-300 bg-white/80'
                      }`}
                    >
                      <img
                        src={flavor.image}
                        alt={flavor.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-stone-900/80 text-white text-[9px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </div>
                      <div className="absolute bottom-0 inset-x-0 bg-stone-900/80 text-white text-[9px] font-bold py-0.5 truncate text-center px-1">
                        {flavor.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Choose Flavor to assign to active slot */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center">
                  3
                </span>
                <span>Asignar Sabor a Ranura #{activeSlotIdx + 1}</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {flavors.map(flv => {
                const countInBox = slots.filter(s => s.id === flv.id).length;
                return (
                  <button
                    key={flv.id}
                    type="button"
                    onClick={() => handleAssignFlavorToSlot(flv)}
                    className="p-3 rounded-2xl border border-stone-200 hover:border-amber-500 hover:bg-amber-50/50 text-left transition-all group flex items-center gap-3 relative"
                  >
                    <img
                      src={flv.image}
                      alt={flv.name}
                      className="w-11 h-11 rounded-xl object-cover flex-shrink-0 border border-stone-200"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-stone-900 truncate group-hover:text-amber-800">
                        {flv.name}
                      </h4>
                      <p className="text-[10px] text-stone-500 truncate">{flv.fruitOrigin}</p>
                      <span className="text-[10px] text-amber-700 font-extrabold">
                        {countInBox} en la caja
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Panela Sweetness Level & Topping */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-stone-900 text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center">
                4
              </span>
              <span>Ajuste de Panela Orgánica & Topping</span>
            </h3>

            {/* Panela Level */}
            <div>
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                Nivel de Dulzor con Panela
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'ligero', label: 'Ligero (-30% panela)', desc: 'Máxima pureza de fruta' },
                  { id: 'clasico', label: 'Clásico Artesanal', desc: 'Equilibrio perfecto' },
                  { id: 'artesanal', label: 'Rústico Andino', desc: 'Toque caramelizado' },
                ].map(lvl => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setPanelaLevel(lvl.id as any);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all text-xs ${
                      panelaLevel === lvl.id
                        ? 'border-amber-500 bg-amber-50 font-bold text-amber-950 ring-2 ring-amber-400/20'
                        : 'border-stone-200 hover:border-amber-300 text-stone-700'
                    }`}
                  >
                    <div className="font-bold">{lvl.label}</div>
                    <div className="text-[10px] text-stone-500 mt-0.5">{lvl.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Toppings Selector */}
            <div>
              <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block mb-2">
                Topping Artesanal para la Caja
              </label>
              <select
                value={selectedTopping}
                onChange={(e) => setSelectedTopping(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-xs font-medium focus:bg-white focus:border-amber-500 focus:outline-hidden"
              >
                {TOPPINGS.map(t => (
                  <option key={t.name} value={t.name}>
                    {t.name} — {t.desc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Live Cupcake Visualizer & Box Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Real-time Interactive Cupcake Showcase */}
          <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 shadow-xl border border-stone-800 space-y-5 sticky top-24">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Previsualización en Vivo
              </span>
              <span className="text-xs text-stone-400 font-mono">
                Ranura #{activeSlotIdx + 1}: {activeFlavor.name}
              </span>
            </div>

            {/* Interactive Render Box */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-2xl">
              <img
                src={activeFlavor.image}
                alt={activeFlavor.name}
                className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Dynamic Badge for Panela Level */}
              <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-xs border border-amber-500/40 rounded-xl px-2.5 py-1 text-[11px] text-amber-300 font-bold flex items-center gap-1 shadow-md">
                <span>🌱 Panela:</span>
                <span className="capitalize">{panelaLevel}</span>
              </div>

              {/* Topping tag */}
              <div className="absolute bottom-3 left-3 right-3 bg-stone-900/90 backdrop-blur-xs border border-stone-700 rounded-xl p-2.5 text-xs text-stone-200">
                <span className="text-[10px] uppercase font-bold text-amber-400 block">
                  Topping Seleccionado:
                </span>
                <span className="font-semibold text-white truncate block">{selectedTopping}</span>
              </div>
            </div>

            {/* Flavor Nutritional & Health Highlight */}
            <div className="bg-stone-800/80 rounded-2xl p-4 border border-stone-700/60 space-y-2 text-xs">
              <div className="flex items-center justify-between text-amber-300 font-bold">
                <span>{activeFlavor.fruitOrigin}</span>
                <span>~{activeFlavor.caloriesApprox} kcal</span>
              </div>
              <p className="text-stone-300 text-xs leading-relaxed">
                {activeFlavor.panelaBenefits}
              </p>
            </div>

            {/* Box Breakdown Table */}
            <div className="bg-stone-800/50 rounded-2xl p-4 border border-stone-700 space-y-2 text-xs">
              <span className="font-bold text-stone-300 uppercase tracking-wider block text-[11px]">
                Composición de tu Caja ({boxSize} cupcakes):
              </span>
              <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                {flavors.map(flv => {
                  const count = slots.filter(s => s.id === flv.id).length;
                  if (count === 0) return null;
                  return (
                    <div key={flv.id} className="flex justify-between items-center text-stone-300 py-0.5">
                      <span>• {flv.name}:</span>
                      <span className="font-bold text-amber-300">{count} {count === 1 ? 'unidad' : 'unidades'}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-stone-700 flex justify-between items-baseline">
                <span className="text-stone-300 font-bold">Total Caja:</span>
                <span className="text-2xl font-black text-amber-400 font-mono">
                  S/. {totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Add to Order Button */}
            <button
              id="confirm-custom-box-btn"
              type="button"
              onClick={handleConfirmCustomBox}
              className="w-full py-3.5 px-6 rounded-2xl font-black text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 shadow-xl shadow-amber-900/30 transition-all active:scale-98 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pedir Esta Caja Personalizada (S/. {totalPrice.toFixed(2)})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
