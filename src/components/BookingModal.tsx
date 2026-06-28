'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Phone, ChevronDown } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICES = [
  'Wash & Fold',
  'Dry Cleaning',
  'Ironing & Press',
  'Eco Wash',
  'Express 24h Service',
  'Delicates & Silk',
];

const TIME_SLOTS = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];

type Step = 1 | 2 | 3;

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', date: '' });
  const overlayRef = useRef<HTMLDivElement>(null);

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedService('');
      setSelectedSlot('');
      setSubmitted(false);
      setForm({ name: '', phone: '', address: '', date: '' });
    }
  }, [isOpen]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const canProceed1 = !!selectedService;
  const canProceed2 = !!selectedSlot && !!form.date;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[300]"
            style={{ background: 'rgba(5,10,18,0.85)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
            ref={overlayRef}
          />

          {/* Modal Panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed z-[400] inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 w-full md:w-[600px] max-h-[90vh] overflow-y-auto rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, #0f2035 0%, #152336 100%)',
              border: '1px solid rgba(79,172,254,0.18)',
              boxShadow: '0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(79,172,254,0.06)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-6 py-5"
              style={{
                background: 'linear-gradient(135deg, #0f2035 0%, #152336 100%)',
                borderBottom: '1px solid rgba(79,172,254,0.1)',
              }}
            >
              <div>
                <p
                  className="text-xs tracking-widest uppercase text-blue/70 mb-0.5"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {submitted ? 'All done!' : `Step ${step} of 3`}
                </p>
                <h3
                  className="text-xl font-black gradient-text"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {submitted
                    ? 'Pickup Booked! 🎉'
                    : step === 1
                    ? 'Choose Service'
                    : step === 2
                    ? 'Pick Your Slot'
                    : 'Your Details'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: 'rgba(79,172,254,0.08)', border: '1px solid rgba(79,172,254,0.2)' }}
                aria-label="Close"
              >
                <X size={16} className="text-off-white/70" />
              </button>
            </div>

            {/* Progress bar */}
            {!submitted && (
              <div className="px-6 pt-4">
                <div
                  className="w-full h-1 rounded-full overflow-hidden"
                  style={{ background: 'rgba(79,172,254,0.1)' }}
                >
                  <motion.div
                    className="h-full rounded-full gradient-bg"
                    animate={{ width: `${(step / 3) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="px-6 py-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ── Success ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div
                      className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6"
                      style={{ boxShadow: '0 0 40px rgba(79,172,254,0.4)' }}
                    >
                      <Check size={36} className="text-navy" strokeWidth={3} />
                    </div>
                    <h4
                      className="text-2xl font-black text-off-white mb-3"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      We&rsquo;ll see you soon, {form.name.split(' ')[0]}!
                    </h4>
                    <p className="text-off-white/55 mb-6" style={{ fontFamily: 'var(--font-inter)' }}>
                      Confirmation sent to your phone. Your driver will arrive during your selected window.
                    </p>
                    <div
                      className="rounded-2xl p-5 mb-6 text-left space-y-3"
                      style={{ background: 'rgba(79,172,254,0.06)', border: '1px solid rgba(79,172,254,0.12)' }}
                    >
                      {[
                        ['Service', selectedService],
                        ['Date', form.date],
                        ['Time', selectedSlot],
                        ['Address', form.address],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between text-sm">
                          <span className="text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>{label}</span>
                          <span className="text-off-white font-medium" style={{ fontFamily: 'var(--font-inter)' }}>{value}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={onClose}
                      className="w-full py-3.5 rounded-xl gradient-bg text-navy font-bold text-sm"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      Done
                    </button>
                  </motion.div>
                ) : step === 1 ? (
                  /* ── Step 1: Service ── */
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-off-white/50 text-sm mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
                      What would you like us to take care of?
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {SERVICES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedService(s)}
                          className="flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-200 hover:scale-[1.02]"
                          style={{
                            background: selectedService === s
                              ? 'rgba(79,172,254,0.12)'
                              : 'rgba(79,172,254,0.04)',
                            border: `1px solid ${selectedService === s ? 'rgba(79,172,254,0.45)' : 'rgba(79,172,254,0.12)'}`,
                          }}
                        >
                          <div
                            className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center transition-all"
                            style={{
                              background: selectedService === s
                                ? 'linear-gradient(135deg,#4FACFE,#00F2FE)'
                                : 'transparent',
                              border: `1.5px solid ${selectedService === s ? 'transparent' : 'rgba(79,172,254,0.4)'}`,
                            }}
                          >
                            {selectedService === s && <Check size={10} className="text-navy" strokeWidth={3} />}
                          </div>
                          <span
                            className="text-sm font-medium"
                            style={{
                              color: selectedService === s ? '#4FACFE' : 'rgba(248,250,251,0.7)',
                              fontFamily: 'var(--font-inter)',
                            }}
                          >
                            {s}
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      disabled={!canProceed1}
                      onClick={() => setStep(2)}
                      className="mt-6 w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                      style={{
                        background: canProceed1 ? 'linear-gradient(135deg,#4FACFE,#00F2FE)' : 'rgba(79,172,254,0.1)',
                        color: canProceed1 ? '#0D1B2A' : 'rgba(79,172,254,0.3)',
                        fontFamily: 'var(--font-poppins)',
                        cursor: canProceed1 ? 'pointer' : 'not-allowed',
                      }}
                    >
                      Continue <ArrowRight size={16} />
                    </button>
                  </motion.div>
                ) : step === 2 ? (
                  /* ── Step 2: Date & Slot ── */
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-off-white/50 text-sm mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
                      When should we come for pickup?
                    </p>
                    {/* Date */}
                    <label className="block mb-4">
                      <span className="text-xs uppercase tracking-widest text-off-white/40 mb-2 block" style={{ fontFamily: 'var(--font-inter)' }}>
                        Pickup Date
                      </span>
                      <input
                        type="date"
                        value={form.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{
                          background: 'rgba(79,172,254,0.06)',
                          border: '1px solid rgba(79,172,254,0.2)',
                          color: '#F8FAFB',
                          fontFamily: 'var(--font-inter)',
                          colorScheme: 'dark',
                        }}
                      />
                    </label>
                    {/* Time Slots */}
                    <span className="text-xs uppercase tracking-widest text-off-white/40 mb-3 block" style={{ fontFamily: 'var(--font-inter)' }}>
                      Time Window
                    </span>
                    <div className="grid grid-cols-2 gap-2.5 mb-6">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className="py-3 px-3 rounded-xl text-xs font-medium transition-all duration-200"
                          style={{
                            background: selectedSlot === slot ? 'rgba(79,172,254,0.12)' : 'rgba(79,172,254,0.04)',
                            border: `1px solid ${selectedSlot === slot ? 'rgba(79,172,254,0.45)' : 'rgba(79,172,254,0.12)'}`,
                            color: selectedSlot === slot ? '#4FACFE' : 'rgba(248,250,251,0.6)',
                            fontFamily: 'var(--font-inter)',
                          }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 py-3.5 rounded-xl text-sm font-semibold transition-all"
                        style={{
                          background: 'rgba(79,172,254,0.06)',
                          border: '1px solid rgba(79,172,254,0.15)',
                          color: 'rgba(248,250,251,0.6)',
                          fontFamily: 'var(--font-poppins)',
                        }}
                      >
                        Back
                      </button>
                      <button
                        disabled={!canProceed2}
                        onClick={() => setStep(3)}
                        className="flex-[2] py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                        style={{
                          background: canProceed2 ? 'linear-gradient(135deg,#4FACFE,#00F2FE)' : 'rgba(79,172,254,0.1)',
                          color: canProceed2 ? '#0D1B2A' : 'rgba(79,172,254,0.3)',
                          fontFamily: 'var(--font-poppins)',
                          cursor: canProceed2 ? 'pointer' : 'not-allowed',
                        }}
                      >
                        Continue <ArrowRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ── Step 3: Details ── */
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-off-white/50 text-sm mb-5" style={{ fontFamily: 'var(--font-inter)' }}>
                      Almost there! Just a few details for our driver.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {[
                        { id: 'name', label: 'Full Name', placeholder: 'Sarah Johnson', type: 'text' },
                        { id: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' },
                        { id: 'address', label: 'Pickup Address', placeholder: '123 Main St, Apt 4B', type: 'text' },
                      ].map(({ id, label, placeholder, type }) => (
                        <label key={id} className="block">
                          <span className="text-xs uppercase tracking-widest text-off-white/40 mb-2 block" style={{ fontFamily: 'var(--font-inter)' }}>
                            {label}
                          </span>
                          <input
                            type={type}
                            required
                            placeholder={placeholder}
                            value={form[id as keyof typeof form]}
                            onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all placeholder:text-off-white/20"
                            style={{
                              background: 'rgba(79,172,254,0.06)',
                              border: '1px solid rgba(79,172,254,0.2)',
                              color: '#F8FAFB',
                              fontFamily: 'var(--font-inter)',
                            }}
                            onFocus={(e) => { e.target.style.borderColor = 'rgba(79,172,254,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(79,172,254,0.08)'; }}
                            onBlur={(e) => { e.target.style.borderColor = 'rgba(79,172,254,0.2)'; e.target.style.boxShadow = 'none'; }}
                          />
                        </label>
                      ))}

                      {/* Summary */}
                      <div
                        className="rounded-xl p-4 space-y-2 mt-2"
                        style={{ background: 'rgba(79,172,254,0.04)', border: '1px solid rgba(79,172,254,0.1)' }}
                      >
                        <p className="text-xs text-off-white/30 uppercase tracking-widest mb-2" style={{ fontFamily: 'var(--font-inter)' }}>Order Summary</p>
                        {[['Service', selectedService], ['Date', form.date], ['Time', selectedSlot]].map(([l, v]) => (
                          <div key={l} className="flex justify-between text-xs">
                            <span className="text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>{l}</span>
                            <span className="text-blue/80 font-medium" style={{ fontFamily: 'var(--font-inter)' }}>{v}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 py-3.5 rounded-xl text-sm font-semibold"
                          style={{
                            background: 'rgba(79,172,254,0.06)',
                            border: '1px solid rgba(79,172,254,0.15)',
                            color: 'rgba(248,250,251,0.6)',
                            fontFamily: 'var(--font-poppins)',
                          }}
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] py-3.5 rounded-xl font-bold text-sm gradient-bg text-navy flex items-center justify-center gap-2"
                          style={{ fontFamily: 'var(--font-poppins)' }}
                        >
                          Confirm Pickup <ArrowRight size={16} />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
