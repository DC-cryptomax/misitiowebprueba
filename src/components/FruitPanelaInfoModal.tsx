import React from 'react';
import { X, Sparkles, Leaf, Heart, Flame, ShieldCheck, MapPin } from 'lucide-react';
import { PANELA_FACTS } from '../data/flavorsData';

interface FruitPanelaInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FruitPanelaInfoModal: React.FC<FruitPanelaInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-stone-200">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-700 via-amber-800 to-orange-800 text-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center font-black text-xl">
              🌱
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg sm:text-xl">
                Nuestra Filosofía: Panela & Frutas Regionales
              </h3>
              <p className="text-xs text-amber-200 font-medium">
                Repostería peruana consciente, deliciosa y baja en azúcares
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-stone-800 text-sm">
          {/* Main Manifesto */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4.5 space-y-2">
            <h4 className="font-extrabold text-amber-950 text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>¿Por qué endulzar con Panela Orgánica?</span>
            </h4>
            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
              La <strong>panela</strong> es el jugo puro de caña de azúcar deshidratado mediante evaporación tradicional. A diferencia del azúcar blanco refinado, <strong>no contiene aditivos químicos ni blanqueadores</strong>, conservando sus nutrientes naturales como hierro, calcio, magnesio y fósforo.
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PANELA_FACTS.map((fact, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-stone-200 bg-stone-50/50 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>{fact.title}</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {fact.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Regional Fruits Map Info */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-stone-900 text-sm uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>Origen de Nuestras Frutas Peruanas</span>
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 flex justify-between items-center">
                <div>
                  <span className="font-bold text-purple-950">Chicha Morada:</span>
                  <span className="text-purple-800 ml-1">Maíz morado andino hervido con piña y canela</span>
                </div>
                <span className="font-semibold text-purple-900 font-mono">Cusco</span>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex justify-between items-center">
                <div>
                  <span className="font-bold text-amber-950">Lúcuma de Seda:</span>
                  <span className="text-amber-800 ml-1">Pulpa cremosa fresca del 'Oro de los Incas'</span>
                </div>
                <span className="font-semibold text-amber-900 font-mono">Huacho</span>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 flex justify-between items-center">
                <div>
                  <span className="font-bold text-indigo-950">Arándano Peruano:</span>
                  <span className="text-indigo-800 ml-1">Frutos frescos seleccionados a mano</span>
                </div>
                <span className="font-semibold text-indigo-900 font-mono">La Libertad</span>
              </div>

              <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 flex justify-between items-center">
                <div>
                  <span className="font-bold text-orange-950">Naranja Regional:</span>
                  <span className="text-orange-800 ml-1">Zumo fresco exprimido con pulpa y aceites esenciales</span>
                </div>
                <span className="font-semibold text-orange-900 font-mono">Chanchamayo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-xs"
          >
            Entendido, ¡Quiero probarlos!
          </button>
        </div>
      </div>
    </div>
  );
};
