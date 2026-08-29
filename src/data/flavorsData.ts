import { Flavor } from '../types';

import imgChicha from '../assets/images/cupcake_chicha_morada_1787517081116.jpg';
import imgLucuma from '../assets/images/cupcake_lucuma_1787517091257.jpg';
import imgArandano from '../assets/images/cupcake_arandano_1787517102341.jpg';
import imgNaranja from '../assets/images/cupcake_naranja_1787517112581.jpg';
import imgMaracuya from '../assets/images/cupcake_maracuya_1787517124909.jpg';

export const INITIAL_FLAVORS: Flavor[] = [
  {
    id: 'chicha-morada',
    name: 'Chicha Morada',
    tagline: 'Maíz morado andino, piña criolla y canela',
    description: 'Bizcocho esponjoso infusionado con reducción de chicha morada natural, toque de especias andinas y frosting suave endulzado con panela orgánica.',
    fruitOrigin: 'Maíz Morado del Valle Sagrado & Piña Criolla',
    panelaBenefits: 'Rico en antocianinas antioxidantes, endulzado con panela que aporta minerales naturales como hierro y fósforo.',
    color: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-900',
      badge: 'bg-purple-100 text-purple-800',
      frosting: '#6b21a8',
      accent: '#9333ea',
    },
    image: imgChicha,
    basePrice: 2.00,
    caloriesApprox: 135,
    available: true,
  },
  {
    id: 'lucuma',
    name: 'Lúcuma',
    tagline: 'Pulpa cremosa de lúcuma de seda y panela',
    description: 'Sabor emblemático del Perú. Masa suave con abundante pulpa de lúcuma fresca, coronada con remolino sedoso de lúcuma y reducción de panela.',
    fruitOrigin: 'Lúcuma de Seda de Huacho & Cañete',
    panelaBenefits: 'Aporte natural de niacina (vitamina B3) y betacaroteno; la panela realza el tostado natural de la lúcuma.',
    color: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-950',
      badge: 'bg-amber-100 text-amber-900',
      frosting: '#d97706',
      accent: '#b45309',
    },
    image: imgLucuma,
    basePrice: 2.00,
    caloriesApprox: 142,
    available: true,
  },
  {
    id: 'arandano',
    name: 'Arándano',
    tagline: 'Arándanos peruanos frescos y coulis morado',
    description: 'Relleno de arándanos enteros seleccionados con masa ligera de vainilla natural, decorado con frosting aterciopelado de puré de arándanos.',
    fruitOrigin: 'Arándanos frescos de la Libertad e Ica',
    panelaBenefits: 'Potente fuente de vitamina C y antioxidantes celulares, con dulzor balanceado de caña de panela no refinada.',
    color: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      text: 'text-indigo-950',
      badge: 'bg-indigo-100 text-indigo-900',
      frosting: '#4338ca',
      accent: '#6366f1',
    },
    image: imgArandano,
    basePrice: 2.00,
    caloriesApprox: 128,
    available: true,
  },
  {
    id: 'naranja',
    name: 'Naranja',
    tagline: 'Zumo de naranja regional y ralladura fresca',
    description: 'Frescura cítrica vibrante elaborado con zumo de naranjas recién exprimidas, glaseado aromático a la panela y coronado con rodajita confitada.',
    fruitOrigin: 'Naranjas de Chanchamayo (Selva Central)',
    panelaBenefits: 'Refuerzo inmunológico con bioflavonoides cítricos; libre de azúcares refinados químicos.',
    color: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-950',
      badge: 'bg-orange-100 text-orange-900',
      frosting: '#ea580c',
      accent: '#f97316',
    },
    image: imgNaranja,
    basePrice: 2.00,
    caloriesApprox: 130,
    available: true,
  },
  {
    id: 'maracuya',
    name: 'Maracuyá (Fruta de la Pasión)',
    tagline: 'Pulpa ácida de maracuyá y almíbar de panela',
    description: 'Edición especial de temporada: explosión tropical agridulce con pulpa 100% natural y crocante semilla bañada en miel de panela.',
    fruitOrigin: 'Maracuyá aromática de Huaral',
    panelaBenefits: 'Equilibrio perfecto entre la acidez natural de la fruta y la calidez caramelizada de la panela pura.',
    color: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-950',
      badge: 'bg-yellow-100 text-yellow-900',
      frosting: '#ca8a04',
      accent: '#eab308',
    },
    image: imgMaracuya,
    isSeasonal: true,
    basePrice: 2.00,
    caloriesApprox: 134,
    available: true,
  }
];

export const PANELA_FACTS = [
  {
    title: '100% Panela Orgánica Andina',
    desc: 'Sin procesos químicos ni blanqueadores artificiales. Conserva vitaminas (A, B, C, D, E) y minerales esenciales.',
    icon: 'Sparkles',
  },
  {
    title: 'Zumos y Pulpas 100% Regionales',
    desc: 'Compramos directamente a productores locales peruanos: Maíz Morado de Cusco, Lúcuma de Huacho y Naranjas de Chanchamayo.',
    icon: 'Leaf',
  },
  {
    title: 'Reducción de Azúcares y Calorías',
    desc: 'Hasta 40% menos calorías que la repostería convencional, con un índice glucémico mucho más amigable.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Horneado Diario Fresco',
    desc: 'Masa esponjosa y húmeda preparada al momento para garantizar aroma y textura inigualable.',
    icon: 'Flame',
  },
];
