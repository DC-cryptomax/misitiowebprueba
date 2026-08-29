import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOrder } from '../context/OrderContext';
import { Bell, X, CheckCheck, Sparkles, ChefHat, PackageCheck, AlertCircle } from 'lucide-react';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ isOpen, onClose }) => {
  const { notifications, toastNotification, dismissToast, markNotificationsAsRead, setActiveOrderById } = useOrder();

  const getIcon = (type: string) => {
    switch (type) {
      case 'order_status':
        return <ChefHat className="w-5 h-5 text-amber-600" />;
      case 'promo':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'kitchen_alert':
        return <PackageCheck className="w-5 h-5 text-emerald-600" />;
      default:
        return <Bell className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <>
      {/* Floating Animated Push Notification Toast */}
      <AnimatePresence>
        {toastNotification && (
          <motion.div
            id="push-toast-notification"
            initial={{ opacity: 0, y: -40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed top-20 right-4 z-50 max-w-md w-[calc(100vw-2rem)] bg-white/95 backdrop-blur-md border-2 border-amber-400 shadow-2xl rounded-2xl p-4 overflow-hidden pointer-events-auto"
          >
            {/* Ambient top glowing line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 via-amber-500 to-orange-500 animate-pulse" />

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-100 rounded-xl flex-shrink-0 text-amber-800 shadow-inner">
                {getIcon(toastNotification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Notificación Push
                  </span>
                  <span className="text-[11px] text-gray-400 font-medium">
                    {toastNotification.timestamp}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mt-1 leading-snug">
                  {toastNotification.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {toastNotification.message}
                </p>
                {toastNotification.orderId && (
                  <button
                    id="toast-view-order-btn"
                    onClick={() => {
                      if (toastNotification.orderId) {
                        setActiveOrderById(toastNotification.orderId);
                      }
                      dismissToast();
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 underline decoration-amber-400 underline-offset-2 transition-colors"
                  >
                    Ver Seguimiento del Pedido →
                  </button>
                )}
              </div>
              <button
                id="toast-close-btn"
                onClick={dismissToast}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Cerrar notificación"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notifications Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black z-40 backdrop-blur-xs"
            />

            <motion.aside
              id="notifications-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-stone-50 z-50 shadow-2xl flex flex-col border-l border-stone-200"
            >
              {/* Drawer Header */}
              <div className="p-4 bg-white border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 text-base">Centro de Notificaciones</h3>
                    <p className="text-xs text-stone-500">Actualizaciones de tus pedidos y cocina</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={markNotificationsAsRead}
                    title="Marcar todas como leídas"
                    className="p-2 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-lg text-xs flex items-center gap-1 font-medium transition-colors"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Notification List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {notifications.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 space-y-2">
                    <AlertCircle className="w-8 h-8 mx-auto text-stone-300" />
                    <p className="text-sm font-medium">No hay notificaciones aún</p>
                    <p className="text-xs">Te avisaremos cada vez que tu pedido cambie de estado.</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3.5 rounded-xl border transition-all ${
                        notif.read
                          ? 'bg-white border-stone-200 text-stone-700'
                          : 'bg-amber-50/80 border-amber-200 text-stone-900 shadow-xs'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-white rounded-lg shadow-xs flex-shrink-0">
                          {getIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h5 className="text-xs font-bold text-stone-900">{notif.title}</h5>
                            <span className="text-[10px] text-stone-400 ml-2 font-mono">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-stone-600 mt-1 leading-relaxed">{notif.message}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              <div className="p-4 bg-white border-t border-stone-200 text-center">
                <p className="text-xs text-stone-500">
                  🧁 Notificaciones en tiempo real activas vía Web Push Simulator
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
