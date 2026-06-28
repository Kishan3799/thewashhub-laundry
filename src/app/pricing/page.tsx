'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, Shield, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import FooterCTA from '@/components/FooterCTA';
import { useBooking } from '@/context/BookingContext';

const PLANS = [
  {
    id: 'basic',
    name: 'Essential',
    icon: <Zap size={22} />,
    badge: null,
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: 'Perfect for singles or couples who need regular laundry done right.',
    perks: [
      'Up to 15 lbs per pickup',
      '2 pickups per month',
      'Standard 48h turnaround',
      'Wash & fold service',
      'Free reusable bags',
      'Email support',
    ],
    notIncluded: ['Dry cleaning', 'Express 24h', 'Priority support'],
    cta: 'Start Essential',
    color: '#4FACFE',
  },
  {
    id: 'pro',
    name: 'Premium',
    icon: <Star size={22} />,
    badge: 'Most Popular',
    monthlyPrice: 59,
    yearlyPrice: 47,
    description: 'Our most popular plan for busy professionals who want it all.',
    perks: [
      'Up to 30 lbs per pickup',
      '4 pickups per month',
      '48h turnaround (express upgrade available)',
      'Wash & fold + dry cleaning',
      'Ironing & press included',
      'Free reusable bags',
      'Priority support',
      'Real-time driver tracking',
    ],
    notIncluded: ['Unlimited pickups'],
    cta: 'Start Premium',
    color: '#4FACFE',
  },
  {
    id: 'family',
    name: 'Family',
    icon: <Shield size={22} />,
    badge: 'Best Value',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'Unlimited pickups for the whole family. Never think about laundry again.',
    perks: [
      'Unlimited pickups',
      'Up to 60 lbs per pickup',
      '48h turnaround guaranteed',
      'Wash & fold + dry cleaning',
      'Ironing, pressing & hanger option',
      'Delicates & silk care',
      'Express 24h (2× per month)',
      'Dedicated account manager',
      '24/7 priority support',
      'Monthly itemized report',
    ],
    notIncluded: [],
    cta: 'Start Family',
    color: '#4FACFE',
  },
];

const ADD_ONS = [
  { name: 'Express 24h', desc: 'Next-day delivery guaranteed', price: '$12/order' },
  { name: 'Dry Cleaning', desc: 'Per garment professional dry clean', price: 'From $8' },
  { name: 'Ironing & Press', desc: 'Crisp hotel-quality pressing', price: '$6/order' },
  { name: 'Delicates Care', desc: 'Hand-wash for silk, wool & lace', price: '$10/order' },
  { name: 'Stain Treatment', desc: 'Pre-treat & specialist stain removal', price: '$5/item' },
  { name: 'Folding Upgrade', desc: 'KonMari or hanger option', price: '$4/order' },
];

const FAQ = [
  {
    q: 'Can I cancel or change my plan anytime?',
    a: 'Yes — no lock-in contracts. You can upgrade, downgrade, or cancel your plan at any time from your account. Changes take effect on your next billing cycle.',
  },
  {
    q: 'What happens if my laundry exceeds my plan weight?',
    a: "We'll clean it all and charge the overage at $2/lb. You'll always be notified before any extra charges are applied.",
  },
  {
    q: 'How does the 48h turnaround work?',
    a: "We pick up your laundry, clean it at our facility, and deliver it back within 48 hours of pickup. For express orders, we guarantee delivery within 24 hours.",
  },
  {
    q: 'Is there a minimum order?',
    a: 'For pay-per-use (no plan), the minimum order is 8 lbs. Plan subscribers have no minimums — we pick up whatever you have.',
  },
  {
    q: 'Do you offer a free trial?',
    a: 'Yes! Your first pickup is free (up to 10 lbs) so you can experience the quality before committing to any plan.',
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { openBooking } = useBooking();

  return (
    <>
      <Navbar />

      <main style={{ background: '#0D1B2A', minHeight: '100vh' }}>
        {/* Hero */}
        <section className="relative pt-32 pb-20 px-4 md:px-8 lg:px-16 text-center overflow-hidden">
          {/* Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(79,172,254,0.08) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(to right, transparent, rgba(79,172,254,0.4))' }} />
              <span className="text-xs tracking-[0.2em] uppercase text-blue/70" style={{ fontFamily: 'var(--font-inter)' }}>
                Simple Pricing
              </span>
              <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(to left, transparent, rgba(79,172,254,0.4))' }} />
            </div>
            <h1
              className="text-4xl md:text-6xl font-black mb-5 leading-tight"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Plans that fit your <span className="gradient-text">lifestyle</span>
            </h1>
            <p className="text-lg text-off-white/50 max-w-xl mx-auto mb-10" style={{ fontFamily: 'var(--font-inter)' }}>
              No hidden fees. No lock-in. Cancel anytime. First pickup always free.
            </p>

            {/* Billing toggle */}
            <div className="inline-flex items-center gap-3 p-1 rounded-full" style={{ background: 'rgba(79,172,254,0.08)', border: '1px solid rgba(79,172,254,0.15)' }}>
              <button
                onClick={() => setYearly(false)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  background: !yearly ? 'linear-gradient(135deg,#4FACFE,#00F2FE)' : 'transparent',
                  color: !yearly ? '#0D1B2A' : 'rgba(248,250,251,0.5)',
                  fontFamily: 'var(--font-poppins)',
                }}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  background: yearly ? 'linear-gradient(135deg,#4FACFE,#00F2FE)' : 'transparent',
                  color: yearly ? '#0D1B2A' : 'rgba(248,250,251,0.5)',
                  fontFamily: 'var(--font-poppins)',
                }}
              >
                Yearly
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: yearly ? 'rgba(13,27,42,0.3)' : 'rgba(79,172,254,0.15)',
                    color: yearly ? '#0D1B2A' : '#4FACFE',
                  }}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* Plans */}
        <section className="px-4 md:px-8 lg:px-16 pb-24 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => {
              const isPro = plan.id === 'pro';
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="relative flex flex-col rounded-3xl overflow-hidden"
                  style={{
                    background: isPro
                      ? 'linear-gradient(135deg, rgba(79,172,254,0.12) 0%, rgba(0,242,254,0.06) 100%)'
                      : '#152336',
                    border: isPro
                      ? '1px solid rgba(79,172,254,0.4)'
                      : '1px solid rgba(79,172,254,0.1)',
                    boxShadow: isPro
                      ? '0 20px 60px rgba(79,172,254,0.15)'
                      : '0 10px 40px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Popular badge */}
                  {plan.badge && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <span
                        className="px-4 py-1.5 rounded-full text-xs font-bold gradient-bg text-navy"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="p-7 flex flex-col flex-1">
                    {/* Icon + name */}
                    <div className="flex items-center gap-3 mb-4 mt-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: 'rgba(79,172,254,0.1)',
                          border: '1px solid rgba(79,172,254,0.2)',
                          color: '#4FACFE',
                        }}
                      >
                        {plan.icon}
                      </div>
                      <h3
                        className="text-xl font-black text-off-white"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {plan.name}
                      </h3>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <div className="flex items-end gap-1">
                        <span
                          className="text-5xl font-black gradient-text"
                          style={{ fontFamily: 'var(--font-poppins)' }}
                        >
                          ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-off-white/40 text-sm mb-2" style={{ fontFamily: 'var(--font-inter)' }}>
                          /mo
                        </span>
                      </div>
                      {yearly && (
                        <p className="text-xs text-teal/70 mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
                          Billed ${plan.yearlyPrice * 12}/year — save ${(plan.monthlyPrice - plan.yearlyPrice) * 12}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-off-white/50 mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
                      {plan.description}
                    </p>

                    {/* CTA */}
                    <button
                      onClick={openBooking}
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm mb-7 transition-all duration-200 hover:scale-[1.02] group"
                      style={{
                        background: isPro ? 'linear-gradient(135deg,#4FACFE,#00F2FE)' : 'rgba(79,172,254,0.1)',
                        color: isPro ? '#0D1B2A' : '#4FACFE',
                        border: isPro ? 'none' : '1px solid rgba(79,172,254,0.25)',
                        fontFamily: 'var(--font-poppins)',
                      }}
                    >
                      {plan.cta}
                      <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    {/* Perks */}
                    <div className="space-y-2.5 flex-1">
                      {plan.perks.map((perk) => (
                        <div key={perk} className="flex items-start gap-2.5">
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 gradient-bg"
                          >
                            <Check size={10} className="text-navy" strokeWidth={3} />
                          </div>
                          <span className="text-sm text-off-white/70" style={{ fontFamily: 'var(--font-inter)' }}>
                            {perk}
                          </span>
                        </div>
                      ))}
                      {plan.notIncluded.map((perk) => (
                        <div key={perk} className="flex items-start gap-2.5 opacity-35">
                          <div className="w-4 h-4 rounded-full border border-off-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-1.5 h-px bg-off-white/40" />
                          </div>
                          <span className="text-sm text-off-white/50 line-through" style={{ fontFamily: 'var(--font-inter)' }}>
                            {perk}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Pay-per-use note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center p-6 rounded-2xl"
            style={{ background: 'rgba(79,172,254,0.04)', border: '1px solid rgba(79,172,254,0.1)' }}
          >
            <p className="text-off-white/50 text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
              Not ready for a plan?{' '}
              <button
                onClick={openBooking}
                className="text-blue hover:underline font-semibold"
              >
                Book a one-time pickup
              </button>{' '}
              for just $3.50/lb — no commitment required.
            </p>
          </motion.div>
        </section>

        {/* Add-ons */}
        <section
          id="pricing"
          className="px-4 md:px-8 lg:px-16 py-20"
          style={{ borderTop: '1px solid rgba(79,172,254,0.08)', borderBottom: '1px solid rgba(79,172,254,0.08)' }}
        >
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2
                className="text-3xl md:text-4xl font-black mb-3"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Add-on <span className="gradient-text">Services</span>
              </h2>
              <p className="text-off-white/50" style={{ fontFamily: 'var(--font-inter)' }}>
                Mix and match to build your perfect laundry experience.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ADD_ONS.map((addon, i) => (
                <motion.div
                  key={addon.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between p-5 rounded-2xl group hover:scale-[1.02] transition-all duration-200"
                  style={{
                    background: '#152336',
                    border: '1px solid rgba(79,172,254,0.08)',
                  }}
                >
                  <div>
                    <p className="font-semibold text-off-white text-sm mb-0.5" style={{ fontFamily: 'var(--font-poppins)' }}>{addon.name}</p>
                    <p className="text-xs text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>{addon.desc}</p>
                  </div>
                  <span className="text-sm font-bold gradient-text ml-4 flex-shrink-0" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {addon.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 md:px-8 lg:px-16 py-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-black"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(79,172,254,0.1)', background: '#152336' }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <span
                    className="font-semibold text-off-white text-sm md:text-base"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0"
                  >
                    <ArrowRight size={16} className="text-blue/60 rotate-90" />
                  </motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p
                    className="px-6 pb-5 text-sm text-off-white/55 leading-relaxed"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <FooterCTA />
    </>
  );
}
