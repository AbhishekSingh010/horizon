'use client';

import { motion } from 'framer-motion';
import { Shield, CheckCircle2, Server, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import Link from 'next/link';

export default function ShieldProductPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm font-medium"
          >
            <Shield className="w-4 h-4" /> Horizon Shield
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
          >
            Enterprise-grade <br />
            <span className="text-blue-500">security</span> for modern web apps.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-neutral-400 max-w-2xl leading-relaxed"
          >
            Automatically detects and mitigates threats before they reach your infrastructure. Protect your users, data, and reputation with intelligent, privacy-first security.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-4 glass border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors">
              View Documentation
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex-1 w-full max-w-lg relative"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
          <GlassCard className="relative p-8 border-blue-500/20 bg-black/40 backdrop-blur-2xl">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Network Traffic</h4>
                  <p className="text-sm text-neutral-400">Live Monitoring</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-green-400 text-sm font-medium bg-green-400/10 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Protected
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Requests Analyzed', value: '1.2M/s' },
                { label: 'Threats Blocked', value: '45,231' },
                { label: 'Latency Impact', value: '< 1ms' },
              ].map((stat, i) => (
                <div key={stat.label} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-neutral-400">{stat.label}</span>
                  <span className="font-semibold text-lg">{stat.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="mb-32">
        <h2 className="text-3xl font-bold mb-12 text-center">Core Capabilities</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'DDoS Protection', desc: 'Absorb and mitigate network-layer and application-layer attacks automatically.' },
            { title: 'Web Application Firewall', desc: 'Customizable rules engine designed to identify and block malicious traffic.' },
            { title: 'Bot Management', desc: 'Intelligently distinguish between automated bots and human traffic.' },
            { title: 'API Security', desc: 'Discover APIs, enforce schemas, and protect against targeted API attacks.' },
            { title: 'Zero Trust Network Access', desc: 'Secure access to internal resources without a VPN.' },
            { title: 'Real-time Analytics', desc: 'Deep visibility into traffic patterns and security events.' }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="h-full p-8 border-white/5 hover:border-blue-500/30 transition-colors">
                <CheckCircle2 className="w-8 h-8 text-blue-500 mb-6" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
