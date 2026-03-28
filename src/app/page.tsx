'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Lock, Layers, Cpu, Globe } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import Link from 'next/link';

const FADE_DOWN_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: -10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const } },
};

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const } },
};

const products = [
  {
    title: 'Horizon Shield',
    description: 'Enterprise-grade security for your modern web applications.',
    icon: Shield,
    href: '/products/shield',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Horizon Vault',
    description: 'End-to-end encrypted storage for your most sensitive data.',
    icon: Lock,
    href: '/products/vault',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Horizon Sync',
    description: 'Real-time data synchronization across all your devices.',
    icon: Zap,
    href: '/products/sync',
    color: 'from-orange-500 to-amber-400',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Background elements */}
      <div className="fixed inset-0 -z-10 bg-black" />
      <div className="fixed inset-0 -z-10 gradient-bg" />
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-brand-blue/10 to-transparent -z-10" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial="hidden"
          animate="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={FADE_DOWN_ANIMATION_VARIANTS} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 glass mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            <span className="text-sm font-medium text-neutral-300">Introducing Horizon 2.0</span>
          </motion.div>

          <motion.h1
            variants={FADE_DOWN_ANIMATION_VARIANTS}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Tools designed for a <br className="hidden sm:block" />
            <span className="gradient-text">privacy-first</span> future.
          </motion.h1>

          <motion.p
            variants={FADE_DOWN_ANIMATION_VARIANTS}
            className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We build powerful, minimal, and uncompromising software that puts your data back in your hands. Experience the web as it should be.
          </motion.p>

          <motion.div
            variants={FADE_DOWN_ANIMATION_VARIANTS}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-neutral-200 transition-colors"
            >
              Explore Products
            </Link>
            <Link
              href="/docs"
              className="w-full sm:w-auto px-8 py-3 glass border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              Read Documentation
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
        <div className="absolute inset-0 gradient-bg-purple opacity-30 -z-10" />
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">Built on three core pillars that guide everything we create.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Lock, title: 'Privacy by Default', desc: 'Your data is yours. We use zero-knowledge architecture and end-to-end encryption.' },
            { icon: Layers, title: 'Minimalist Design', desc: 'Complex problems solved with simple, elegant, and intuitive interfaces.' },
            { icon: Zap, title: 'Uncompromising Power', desc: 'Performance is a feature. Our tools are built for speed and reliability at scale.' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <GlassCard className="h-full flex flex-col items-center text-center p-8">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products Showcase Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Ecosystem</h2>
            <p className="text-xl text-neutral-400 max-w-xl">A suite of tools designed to work together seamlessly.</p>
          </div>
          <Link href="/products" className="text-brand-blue hover:text-white transition-colors flex items-center gap-2 group">
            View all products
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <Link key={product.title} href={product.href}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <GlassCard hoverEffect className="h-full group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6 opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                  <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors">
                    {product.description}
                  </p>

                  <div className="mt-8 flex items-center text-sm font-medium text-neutral-500 group-hover:text-brand-blue transition-colors">
                    Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </GlassCard>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center relative">
        <GlassCard className="py-16 px-8 relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-purple/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-blue/20 blur-3xl rounded-full" />

          <div className="relative z-10">
            <Globe className="w-12 h-12 mx-auto mb-6 text-brand-purple" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Horizon Community</h2>
            <p className="text-neutral-400 max-w-xl mx-auto mb-8 text-lg">
              Connect with thousands of developers and privacy advocates building the future of the web.
            </p>
            <Link
              href="/community"
              className="inline-flex items-center px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-neutral-200 transition-colors"
            >
              Join Discord
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
