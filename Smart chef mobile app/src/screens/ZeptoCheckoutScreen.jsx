import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui';
import { EASE_SMOOTH, bottomSheetTransition } from '../lib/motion';

export default function ZeptoCheckoutScreen({ items, onClose, onOrderComplete }) {
  const [status, setStatus] = useState('review'); // 'review' | 'placing' | 'confirmed'
  const [trackerStep, setTrackerStep] = useState(0);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    if (status !== 'confirmed') return;
    const t1 = setTimeout(() => setTrackerStep(1), 900);
    const t2 = setTimeout(() => setTrackerStep(2), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [status]);

  const handlePlaceOrder = () => {
    setStatus('placing');
    setTimeout(() => {
      setStatus('confirmed');
      onOrderComplete?.();
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-[#1C1917]/50 flex items-end"
    >
      <motion.div
        {...bottomSheetTransition}
        className="w-full bg-[#FFFBF5] rounded-t-3xl px-5 pt-5 pb-6 max-h-[88%] flex flex-col"
      >
        {status === 'confirmed' ? (
          <div className="py-4 text-center space-y-5">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH }}
              className="w-20 h-20 rounded-full bg-[#6D28D9] text-white flex items-center justify-center mx-auto shadow-[0_12px_28px_rgba(109,40,217,0.28)]"
            >
              <Check className="w-10 h-10" strokeWidth={2.5} />
            </motion.div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full mb-2">
                <Zap className="w-3.5 h-3.5 fill-current" strokeWidth={2} />
                Arriving in 10 mins
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#1C1917]">
                Order Confirmed
              </h2>
              <p className="text-xs text-[#57534E] mt-1">
                {items.length} missing {items.length === 1 ? 'ingredient' : 'ingredients'} on the way via Zepto
              </p>
            </div>

            {/* Live 10-Min Delivery Tracker */}
            <div className="bg-[#F6EFE4] rounded-2xl p-4 text-left space-y-3">
              {[
                { label: 'Order received by Zepto Hub', icon: ShoppingBag },
                { label: 'Packing fresh ingredients', icon: PackageCheck },
                { label: 'Rider out for 10-min delivery', icon: Truck },
              ].map((step, idx) => {
                const Icon = step.icon;
                const active = trackerStep >= idx;
                return (
                  <div key={step.label} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                        active ? 'bg-[#6D28D9] text-white' : 'bg-white text-[#A8A29E]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </div>
                    <span
                      className={`text-sm font-medium transition-colors duration-300 ${
                        active ? 'text-[#1C1917]' : 'text-[#A8A29E]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <Button variant="primary" size="lg" className="w-full" onClick={onClose}>
              Back to Recipe
            </Button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#EBE1D1]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#6D28D9] text-white flex items-center justify-center">
                  <Zap className="w-4 h-4 fill-current" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#1C1917]">
                    Zepto 10-Min Checkout
                  </h2>
                  <p className="text-xs text-[#6D28D9] font-medium">
                    Instant ingredient delivery
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close checkout"
                className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center hover:bg-[#EBE1D1] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            {/* Delivery Address */}
            <div className="my-4 p-3.5 rounded-xl bg-[#F6EFE4] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold text-[#1C1917]">
                    Delivering to Home
                  </p>
                  <p className="text-[11px] text-[#57534E]">
                    Indiranagar, Bengaluru • Free delivery
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9]">
                <Clock className="w-3.5 h-3.5" strokeWidth={2} />
                10m
              </span>
            </div>

            {/* Missing Items */}
            <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-2.5 border-b border-[#F6EFE4]"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1C1917]">{item.name}</p>
                    <p className="text-xs text-[#57534E]">
                      {item.scaledAmount} {item.unit}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#1C1917]">
                    ₹{item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Total & Place Order */}
            <div className="pt-4 mt-2 border-t border-[#EBE1D1] space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#57534E]">Total ({items.length} items)</span>
                <span className="font-display text-lg font-extrabold text-[#1C1917]">
                  ₹{subtotal}
                </span>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full !bg-[#6D28D9] active:!bg-[#5B21B6]"
                loading={status === 'placing'}
                onClick={handlePlaceOrder}
              >
                {status === 'placing' ? 'Placing Order...' : `Place Order • ₹${subtotal}`}
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
