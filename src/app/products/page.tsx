'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Zap, Cpu, Database, Cloud } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import Link from 'next/link';

const products = [
  {
    title: 'Horizon Shield',
    description: 'Enterprise-grade security for your modern web applications. Automatically detects and mitigates threats before they reach your infrastructure.',
    icon: Shield,
    href: '/products/shield',
    color: 'from-blue-500 to-cyan-400',
    features: ['WAF', 'DDoS Protection', 'Bot Management'],
  },
  {
    title: 'Horizon Vault',
    description: 'End-to-end encrypted storage for your most sensitive data. Zero-knowledge architecture ensures even we can\'t read your data.',
    icon: Lock,
    href: '/products/vault',
    color: 'from-purple-500 to-pink-500',
    features: ['E2E Encryption', 'Zero-Knowledge', 'Secure Sharing'],
  },
  {
    title: 'Horizon Sync',
    description: 'Real-time data synchronization across all your devices. Built on top of CRDTs for seamless conflict resolution.',
    icon: Zap,
    href: '/products/sync',
    color: 'from-orange-500 to-amber-400',
    features: ['Real-time', 'Offline First', 'CRDTs'],
  },
  {
    title: 'Horizon Compute',
    description: 'Serverless edge computing platform. Deploy your code globally in seconds with sub-millisecond cold starts.',
    icon: Cpu,
    href: '/products/compute',
    color: 'from-emerald-400 to-teal-500',
    features: ['Edge Global Network', '0ms Cold Starts', 'Wasm Support'],
  },
  {
    title: 'Horizon KV',
    description: 'Globally distributed key-value store. Low latency data access anywhere in the world, strongly consistent by default.',
    icon: Database,
    href: '/products/kv',
    color: 'from-rose-400 to-red-500',
    features: ['Global Distribution', 'Strong Consistency', 'Low Latency'],
  },
  {
    title: 'Horizon Mesh',
    description: 'Secure, private overlay network connecting your infrastructure, clouds, and devices seamlessly.',
    icon: Cloud,
    href: '/products/mesh',
    color: 'from-indigo-400 to-blue-600',
    features: ['WireGuard Based', 'Zero Trust', 'P2P Networking'],
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Our <span className="gradient-text">Ecosystem</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral-400"
        >
          A suite of privacy-first, powerful tools designed to work seamlessly together. Build the future of the internet with Horizon.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <Link key={product.title} href={product.href}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <GlassCard hoverEffect className="h-full flex flex-col group p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-8 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-${product.color.split('-')[1]}/20`}>
                  <product.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                <p className="text-neutral-400 mb-8 flex-grow leading-relaxed">
                  {product.description}
                </p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {product.features.map(feature => (
                      <span key={feature} className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-sm font-medium text-brand-blue opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Explore {product.title.split(' ')[1]}</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
