import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Flavor, Order, OrderStage, PushNotification, DeliveryMethod, OrderItem, CustomerData } from '../types';
import { INITIAL_FLAVORS } from '../data/flavorsData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface OrderContextType {
  flavors: Flavor[];
  selectedFlavor: Flavor;
  setSelectedFlavor: (flavor: Flavor) => void;
  quantity: number;
  setQuantity: (qty: number) => void;
  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  customer: CustomerData;
  setCustomer: React.Dispatch<React.SetStateAction<CustomerData>>;
  activeOrder: Order | null;
  orders: Order[];
  notifications: PushNotification[];
  toastNotification: PushNotification | null;
  dismissToast: () => void;
  addNotification: (notif: Omit<PushNotification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationsAsRead: () => void;
  addNewFlavor: (flavor: Flavor) => void;
  placeOrder: (cartItems?: OrderItem[]) => Order;
  advanceOrderStage: (orderId: string, nextStage?: OrderStage) => void;
  resetActiveOrder: () => void;
  setActiveOrderById: (orderId: string) => void;
  calculateDeliveryCost: (units: number, method: DeliveryMethod) => number;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Flavors catalog (loaded from localStorage if modified, otherwise INITIAL_FLAVORS)
  const [flavors, setFlavors] = useState<Flavor[]>(() => {
    try {
      const saved = localStorage.getItem('panela_cupcakes_flavors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_FLAVORS;
  });

  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(flavors[0] || INITIAL_FLAVORS[0]);
  const [quantity, setQuantity] = useState<number>(6); // default 6 pack
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(true);

  const [customer, setCustomer] = useState<CustomerData>({
    name: '',
    phone: '',
    address: '',
    deliveryNotes: '',
    district: 'Miraflores / San Isidro / Barranco',
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('panela_cupcakes_orders');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [activeOrderId, setActiveOrderId] = useState<string | null>(() => {
    try {
      return localStorage.getItem('panela_cupcakes_active_order_id') || null;
    } catch {
      return null;
    }
  });

  const [notifications, setNotifications] = useState<PushNotification[]>(() => {
    try {
      const saved = localStorage.getItem('panela_cupcakes_notifications');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      {
        id: 'notif-welcome',
        title: '🧁 ¡Bienvenidos a Cupcakes Panela & Frutas!',
        message: 'Disfruta de nuestros cupcakes artesanales elaborados con pulpa 100% regional y endulzados con panela orgánica.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'general',
        read: false,
      }
    ];
  });

  const [toastNotification, setToastNotification] = useState<PushNotification | null>(null);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('panela_cupcakes_flavors', JSON.stringify(flavors));
    } catch (e) {
      console.error(e);
    }
  }, [flavors]);

  useEffect(() => {
    try {
      localStorage.setItem('panela_cupcakes_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('panela_cupcakes_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.error(e);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      if (activeOrderId) {
        localStorage.setItem('panela_cupcakes_active_order_id', activeOrderId);
      } else {
        localStorage.removeItem('panela_cupcakes_active_order_id');
      }
    } catch (e) {
      console.error(e);
    }
  }, [activeOrderId]);

  const setSoundEnabled = (enabled: boolean) => {
    setSoundEnabledState(enabled);
    sounds.setSoundEnabled(enabled);
  };

  const addNotification = useCallback((notif: Omit<PushNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: PushNotification = {
      id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      ...notif,
    };

    setNotifications(prev => [newNotif, ...prev]);
    setToastNotification(newNotif);
    sounds.playNotificationChime();
  }, []);

  const dismissToast = () => {
    setToastNotification(null);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addNewFlavor = (newFlavor: Flavor) => {
    setFlavors(prev => [newFlavor, ...prev]);
    addNotification({
      title: `✨ ¡Nuevo Sabor Añadido! ${newFlavor.name}`,
      message: `Hemos incorporado ${newFlavor.name} con pulpa regional andina a nuestra carta oficial.`,
      type: 'promo',
    });
  };

  // Pricing Rule:
  // Base price: S/. 2.00 por cupcake
  // Delivery option:
  // - "Recoger en Pastelería": S/. 0.00
  // - "Delivery": Costo adicional de S/. 5.00 para pedidos mayores de 12 unidades (si es <= 12, entrega promocional S/. 0.00 o tarifa especial)
  const calculateDeliveryCost = (units: number, method: DeliveryMethod): number => {
    if (method === 'pickup') return 0;
    // Delivery rule as requested: "Delivery (con un costo adicional de 5 soles para pedidos mayores de 12 unidades)"
    if (units > 12) {
      return 5.00;
    }
    return 0.00; // Pedidos hasta 12 unidades tienen delivery de lanzamiento sin costo adicional
  };

  const placeOrder = (customCartItems?: OrderItem[]): Order => {
    const items: OrderItem[] = customCartItems && customCartItems.length > 0
      ? customCartItems
      : [
          {
            flavorId: selectedFlavor.id,
            flavorName: selectedFlavor.name,
            quantity: quantity,
            unitPrice: selectedFlavor.basePrice,
            subtotal: quantity * selectedFlavor.basePrice,
            image: selectedFlavor.image,
            customPanelaLevel: 'clasico',
          }
        ];

    const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.subtotal, 0);
    const deliveryCost = calculateDeliveryCost(totalUnits, deliveryMethod);
    const total = subtotal + deliveryCost;

    const orderNum = 'CUP-' + Math.floor(1000 + Math.random() * 9000);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      items,
      totalUnits,
      subtotal,
      deliveryMethod,
      deliveryCost,
      total,
      customer: { ...customer },
      stage: 'inicio',
      stageUpdatedAt: nowTime,
      stageHistory: [
        {
          stage: 'inicio',
          label: 'Inicio de Preparación',
          timestamp: nowTime,
          chefNote: `Pedido recibido. Seleccionando zumo fresco de fruta regional y panela orgánica molida para ${totalUnits} cupcakes.`,
        }
      ],
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);

    // Play fanfare and shoot confetti
    sounds.playSuccessFanfare();
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ca8a04', '#7e22ce', '#ea580c', '#4338ca', '#16a34a']
      });
    } catch {
      // ignore
    }

    addNotification({
      title: `🎉 ¡Pedido #${orderNum} Registrado!`,
      message: `Tu pedido de ${totalUnits} cupcakes con panela ha pasado a 'Inicio de Preparación'.`,
      type: 'order_status',
      orderId: newOrder.id,
    });

    return newOrder;
  };

  const advanceOrderStage = (orderId: string, forcedNextStage?: OrderStage) => {
    setOrders(prevOrders => {
      return prevOrders.map(order => {
        if (order.id !== orderId) return order;

        let nextStage: OrderStage = order.stage;
        let chefNote = '';

        if (forcedNextStage) {
          nextStage = forcedNextStage;
        } else if (order.stage === 'inicio') {
          nextStage = 'preparacion';
          chefNote = 'En horno artesanal con control de temperatura. Batido de pulpa regional con reducción de panela y enfriado.';
        } else if (order.stage === 'preparacion') {
          nextStage = 'listo';
          chefNote = order.deliveryMethod === 'pickup'
            ? '¡Listo para Recoger en Pastelería! Tu caja aromatizada está sellada y esperando por ti en mostrador.'
            : '¡Listo para Entrega! El repartidor ha recogido tu pedido y está en ruta hacia tu dirección.';
        }

        if (nextStage === order.stage && !forcedNextStage) return order;

        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const stageLabel = nextStage === 'inicio'
          ? 'Inicio de Preparación'
          : nextStage === 'preparacion'
          ? 'En Preparación'
          : 'Listo para Recoger';

        const updatedHistory = [
          ...order.stageHistory,
          {
            stage: nextStage,
            label: stageLabel,
            timestamp: timeStr,
            chefNote: chefNote || `Estado actualizado a ${stageLabel}`,
          }
        ];

        // Trigger push notification
        const notifTitle = nextStage === 'preparacion'
          ? `👩‍🍳 Pedido #${order.orderNumber}: ¡En Preparación!`
          : nextStage === 'listo'
          ? (order.deliveryMethod === 'pickup' ? `✨ Pedido #${order.orderNumber}: ¡Listo para Recoger!` : `🚀 Pedido #${order.orderNumber}: ¡En Ruta de Delivery!`)
          : `📋 Pedido #${order.orderNumber}: Inicio de Preparación`;

        const notifMsg = nextStage === 'preparacion'
          ? 'Tus cupcakes están siendo horneados y decorados con pulpa fresca y frosting a la panela.'
          : nextStage === 'listo'
          ? (order.deliveryMethod === 'pickup'
              ? 'Tus cupcakes artesanales están listos en mostrador. ¡Pasa cuando gustes!'
              : `Tu pedido va en camino a ${order.customer.address || 'tu domicilio'}.`)
          : 'Seleccionando ingredientes de alta calidad.';

        addNotification({
          title: notifTitle,
          message: notifMsg,
          type: 'order_status',
          orderId: order.id,
        });

        return {
          ...order,
          stage: nextStage,
          stageUpdatedAt: timeStr,
          stageHistory: updatedHistory,
        };
      });
    });
  };

  const resetActiveOrder = () => {
    setActiveOrderId(null);
  };

  const setActiveOrderById = (id: string) => {
    setActiveOrderId(id);
  };

  const activeOrder = orders.find(o => o.id === activeOrderId) || orders[0] || null;

  return (
    <OrderContext.Provider
      value={{
        flavors,
        selectedFlavor,
        setSelectedFlavor,
        quantity,
        setQuantity,
        deliveryMethod,
        setDeliveryMethod,
        customer,
        setCustomer,
        activeOrder,
        orders,
        notifications,
        toastNotification,
        dismissToast,
        addNotification,
        markNotificationsAsRead,
        addNewFlavor,
        placeOrder,
        advanceOrderStage,
        resetActiveOrder,
        setActiveOrderById,
        calculateDeliveryCost,
        soundEnabled,
        setSoundEnabled,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
