import React from 'react';
import { Flavor } from '../types';
import { Check, Sparkles, MapPin, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { sounds } from '../utils/audio';

interface CupcakeCardProps {
  flavor: Flavor;
  isSelected: boolean;
  onSelect: (flavor: Flavor) => void;
  onQuickAdd?: (flavor: Flavor) => void;
}

export const CupcakeCard: React.FC<CupcakeCardProps> = ({
  flavor,
  isSelected,
  onSelect,
  onQuickAdd,
}) => {
  const handleClick = () => {
    sounds.playPop();
    onSelect(flavor);
  };

  return (
    <motion.button
      id={`flavor-card-${flavor.id}`}
      type="button"
      onClick={handleClick}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      className={`group relative text-left w-full rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-white flex flex-col justify-between ${
        isSelected
          ? 'border-amber-500 ring-4 ring-amber-400/30 shadow-xl shadow-amber-900/10'
          : 'border-stone-200 hover:border-amber-300 hover:shadow-lg shadow-sm'
      }`}
    >
      {/* Selection Pill Badge */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-10 bg-amber-500 text-stone-950 px-2.5 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-md animate-in fade-in zoom-in">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
          <span>Seleccionado</span>
        </div>
      )}

      {flavor.isSeasonal && (
        <div className="absolute top-3 left-3 z-10 bg-stone-900/90 backdrop-blur-xs text-amber-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 shadow-md border border-amber-400/40">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Edición Especial</span>
        </div>
      )}

      {/* Flavor Image Container */}
      <div className="relative w-full aspect-square bg-stone-100 overflow-hidden">
        <img
          src={flavor.image}
          alt={`Cupcake artesanal de ${flavor.name}`}
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Subtle panela gradient overlay on bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="font-bold drop-shadow-md bg-stone-900/70 px-2 py-0.5 rounded-md backdrop-blur-xs">
            S/. {flavor.basePrice.toFixed(2)} c/u
          </span>
          <span className="text-[11px] text-amber-200 font-medium drop-shadow flex items-center gap-0.5 bg-stone-900/60 px-1.5 py-0.5 rounded backdrop-blur-xs">
            <Flame className="w-3 h-3 text-orange-400" />
            ~{flavor.caloriesApprox} kcal
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-stone-50/50">
        <div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-800">
            <MapPin className="w-3 h-3 text-amber-600 flex-shrink-0" />
            <span className="truncate">{flavor.fruitOrigin}</span>
          </div>

          <h3 className="font-extrabold text-stone-900 text-lg sm:text-xl tracking-tight mt-0.5 group-hover:text-amber-700 transition-colors">
            {flavor.name}
          </h3>

          <p className="text-xs text-stone-600 font-medium line-clamp-2 mt-1 leading-relaxed">
            {flavor.description}
          </p>
        </div>

        {/* Panela Health Badge */}
        <div className="bg-amber-100/70 border border-amber-200/80 rounded-xl p-2 text-[11px] text-amber-900 flex items-start gap-1.5">
          <span className="text-sm flex-shrink-0">🌱</span>
          <span className="line-clamp-2 font-medium leading-tight">{flavor.panelaBenefits}</span>
        </div>

        {/* Action Button Strip */}
        <div className="pt-2 flex items-center gap-2">
          <span
            className={`w-full text-center py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
              isSelected
                ? 'bg-amber-500 text-stone-950 shadow-sm'
                : 'bg-white text-stone-700 border border-stone-300 group-hover:border-amber-500 group-hover:text-amber-800'
            }`}
          >
            {isSelected ? '✓ Sabor Activo' : 'Seleccionar Sabor'}
          </span>

          {onQuickAdd && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sounds.playPop();
                onQuickAdd(flavor);
              }}
              title="Añadir 1 a la caja de pedido"
              className="p-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-black text-xs transition-colors flex-shrink-0"
            >
              +1
            </button>
          )}
        </div>
      </div>
    </motion.button>
  );
};
