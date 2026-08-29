import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { Flavor } from '../types';
import { PlusCircle, X, Sparkles, MapPin, Leaf, Check } from 'lucide-react';
import { sounds } from '../utils/audio';

import imgMaracuya from '../assets/images/cupcake_maracuya_1787517124909.jpg';
import imgLucuma from '../assets/images/cupcake_lucuma_1787517091257.jpg';
import imgArandano from '../assets/images/cupcake_arandano_1787517102341.jpg';
import imgNaranja from '../assets/images/cupcake_naranja_1787517112581.jpg';

interface AddFlavorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddFlavorModal: React.FC<AddFlavorModalProps> = ({ isOpen, onClose }) => {
  const { addNewFlavor } = useOrder();

  const PRESETS = [
    {
      name: 'Aguaymanto Andino (Golden Berry)',
      tagline: 'Pulpa dorada agridulce de los valles andinos y panela',
      origin: 'Aguaymanto de Cusco y Cajamarca',
      description: 'Superfruto andino con explosión cítrica dulce, bañado en almíbar de panela orgánica y semillas crocantes.',
      benefits: 'Alto en vitamina A y C con propiedades antiinflamatorias naturales; endulzado con panela no refinada.',
      image: imgMaracuya,
      colorTheme: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-950', badge: 'bg-amber-100 text-amber-900', frosting: '#f59e0b', accent: '#d97706' },
      calories: 132,
    },
    {
      name: 'Guanábana Selvática & Canela',
      tagline: 'Pulpa cremosa de guanábana con aroma a canela',
      origin: 'Guanábana fresca de Chanchamayo (Junín)',
      description: 'Textura sedosa inigualable con pulpa 100% pura de guanábana fresca, frosting aireado y especias peruanas.',
      benefits: 'Rico en acetogeninas y fibra digestiva natural, libre de azúcares procesados.',
      image: imgLucuma,
      colorTheme: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-950', badge: 'bg-emerald-100 text-emerald-900', frosting: '#059669', accent: '#10b981' },
      calories: 129,
    },
    {
      name: 'Camu Camu & Fresa Criolla',
      tagline: 'El fruto con más vitamina C del planeta con panela',
      origin: 'Camu Camu de Pucallpa (Ucayali)',
      description: 'Combinación energizante y refrescante con zumo concentrado de camu camu amazónico y reducción suave de panela.',
      benefits: '60 veces más vitamina C que la naranja; potencia el sistema inmune de forma natural.',
      image: imgArandano,
      colorTheme: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-950', badge: 'bg-rose-100 text-rose-900', frosting: '#e11d48', accent: '#f43f5e' },
      calories: 125,
    },
    {
      name: 'Cacao Chuncho & Lúcuma',
      tagline: 'Cacao nativo 70% de La Convención y lúcuma sedosa',
      origin: 'Cacao Fino de Aroma de Quillabamba',
      description: 'Masa húmeda con auténtico cacao andino infusionado con panela de caña y centro cremoso de lúcuma de seda.',
      benefits: 'Magnesio y teobromina para vitalidad natural y antioxidantes flavonoides.',
      image: imgLucuma,
      colorTheme: { bg: 'bg-amber-900/10', border: 'border-amber-700/30', text: 'text-amber-950', badge: 'bg-amber-800 text-white', frosting: '#78350f', accent: '#92400e' },
      calories: 148,
    }
  ];

  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [customName, setCustomName] = useState(PRESETS[0].name);
  const [customOrigin, setCustomOrigin] = useState(PRESETS[0].origin);
  const [customDesc, setCustomDesc] = useState(PRESETS[0].description);
  const [customBenefits, setCustomBenefits] = useState(PRESETS[0].benefits);
  const [customCalories, setCustomCalories] = useState(PRESETS[0].calories);

  if (!isOpen) return null;

  const handleSelectPreset = (idx: number) => {
    sounds.playPop();
    const p = PRESETS[idx];
    setSelectedPresetIdx(idx);
    setCustomName(p.name);
    setCustomOrigin(p.origin);
    setCustomDesc(p.description);
    setCustomBenefits(p.benefits);
    setCustomCalories(p.calories);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = PRESETS[selectedPresetIdx] || PRESETS[0];

    const newFlavor: Flavor = {
      id: 'custom-' + Date.now(),
      name: customName,
      tagline: `Pulpa regional de ${customOrigin} con panela`,
      description: customDesc,
      fruitOrigin: customOrigin,
      panelaBenefits: customBenefits,
      color: preset.colorTheme,
      image: preset.image,
      basePrice: 2.00,
      caloriesApprox: customCalories,
      available: true,
      isSeasonal: true,
    };

    sounds.playSuccessFanfare();
    addNewFlavor(newFlavor);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-stone-200">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-stone-950 text-amber-400 rounded-2xl">
              <PlusCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-stone-950 text-lg sm:text-xl">
                Añadir Nuevo Sabor Regional
              </h3>
              <p className="text-xs text-stone-900 font-medium">
                Arquitectura extensible para nuevos zumos de frutas y panela
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-900 hover:bg-stone-950/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleAdd} className="flex-1 overflow-y-auto p-6 space-y-6 text-stone-800">
          {/* Presets Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
              Sugerencias de Frutas Regionales Peruanas:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(idx)}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-2.5 ${
                    selectedPresetIdx === idx
                      ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-400/20 font-bold'
                      : 'border-stone-200 hover:border-amber-300 bg-stone-50/50'
                  }`}
                >
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-stone-900 truncate">{p.name}</h5>
                    <p className="text-[10px] text-stone-500 truncate">{p.origin}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                Nombre del Sabor *
              </label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-medium focus:border-amber-500 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                  Origen de la Fruta Regional *
                </label>
                <input
                  type="text"
                  required
                  value={customOrigin}
                  onChange={(e) => setCustomOrigin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-medium focus:border-amber-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                  Precio Base (Soles)
                </label>
                <input
                  type="text"
                  disabled
                  value="S/. 2.00 c/u (Precio Estándar)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-100 text-sm text-stone-600 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                Descripción Artesanal
              </label>
              <textarea
                rows={2}
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm font-medium focus:border-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase mb-1 flex items-center gap-1">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span>Beneficio de la Panela & Fruta (Saludable)</span>
              </label>
              <input
                type="text"
                value={customBenefits}
                onChange={(e) => setCustomBenefits(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-medium focus:border-amber-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-stone-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publicar Nuevo Sabor en el Menú</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
