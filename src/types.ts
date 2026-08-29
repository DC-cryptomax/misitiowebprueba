export interface Flavor {
  id: string;
  name: string;
  tagline: string;
  description: string;
  fruitOrigin: string; // e.g. "Maíz morado andino y piña criolla"
  panelaBenefits: string; // e.g. "Endulzado 100% con panela orgánica, bajo índice glucémico"
  color: {
    bg: string;
    border: string;
    text: string;
    badge: string;
    frosting: string;
    accent: string;
  };
  image: string;
  isSeasonal?: boolean;
  basePrice: number; // S/. 2.00
  caloriesApprox: number;
  available: boolean;
}

export type DeliveryMethod = 'pickup' | 'delivery';

export type OrderStage = 'inicio' | 'preparacion' | 'listo';

export interface OrderItem {
  flavorId: string;
  flavorName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  image: string;
  customPanelaLevel?: 'ligero' | 'clasico' | 'artesanal';
  customTopping?: string;
}

export interface CustomerData {
  name: string;
  phone: string;
  address: string;
  deliveryNotes?: string;
  district?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: OrderItem[];
  totalUnits: number;
  subtotal: number;
  deliveryMethod: DeliveryMethod;
  deliveryCost: number;
  total: number;
  customer: CustomerData;
  stage: OrderStage;
  stageUpdatedAt: string;
  stageHistory: {
    stage: OrderStage;
    label: string;
    timestamp: string;
    chefNote: string;
  }[];
  isPaid?: boolean;
  paymentMethod?: 'efectivo' | 'yape_plin' | 'tarjeta';
}

export interface PushNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'order_status' | 'promo' | 'kitchen_alert' | 'general';
  orderId?: string;
  read: boolean;
}
