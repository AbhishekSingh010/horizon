'use client';

import { motion } from 'framer-motion';
import { Book, Code, Terminal, Zap, FileText, ChevronRight } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';

export default function DocsPage() {
  const sidebarLinks = [
    { title: 'Getting Started', links: ['Introduction', 'Quickstart', 'Installation'] },
    { title: 'Core Concepts', links: ['Architecture', 'Data Model', 'Security'] },
    { title: 'Products', links: ['Shield', 'Vault', 'Sync', 'Compute'] },
    { title: 'API Reference', links: ['REST API', 'GraphQL API', 'SDKs'] },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0 md:sticky md:top-24 h-fit hidden md:block border-r border-white/5 pr-8">
        <nav className="space-y-8">
          {sidebarLinks.map((section, idx) => (
            <div key={section.title}>
              <h4 className="font-semibold text-neutral-300 uppercase text-xs tracking-wider mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-neutral-500 hover:text-brand-blue transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-brand-blue transition-colors" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-sm text-neutral-500 mb-8">
            <span>Docs</span>
            <ChevronRight className="w-4 h-4" />
            <span>Getting Started</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Quickstart</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Quickstart Guide</h1>
          <p className="text-xl text-neutral-400 mb-12 leading-relaxed">
            Get up and running with Horizon in under 5 minutes. Learn how to install our SDKs and integrate them into your modern stack.
          </p>

          {/* Quick Actions Grid */}
          <div className="grid sm:grid-cols-2 gap-4 mb-16">
            <GlassCard hoverEffect className="p-6 cursor-pointer flex items-center gap-4">
              <div className="p-3 rounded-lg bg-brand-blue/10 text-brand-blue">
                <Terminal className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">CLI Reference</h3>
                <p className="text-sm text-neutral-400">Command line tools</p>
              </div>
            </GlassCard>
            <GlassCard hoverEffect className="p-6 cursor-pointer flex items-center gap-4">
              <div className="p-3 rounded-lg bg-brand-purple/10 text-brand-purple">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">API Documentation</h3>
                <p className="text-sm text-neutral-400">Endpoints & endpoints</p>
              </div>
            </GlassCard>
          </div>

          <article className="prose prose-invert prose-neutral max-w-none prose-pre:bg-[#111] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl">
            <h2>Installation</h2>
            <p>
              The easiest way to get started is using our official CLI tool or installing the SDK via npm, yarn, or pnpm.
            </p>

            <div className="relative group rounded-xl overflow-hidden bg-[#111] border border-white/10 mt-6 mb-8">
              <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5 text-xs text-neutral-400 font-mono">
                <span>Terminal</span>
                <button className="hover:text-white transition-colors">Copy</button>
              </div>
              <pre className="p-4 overflow-x-auto text-sm">
                <code className="text-blue-400">npm</code> <code className="text-white">install @horizon/sdk</code>
                <br />
                <code className="text-neutral-500"># or yarn add @horizon/sdk</code>
                <br />
                <code className="text-neutral-500"># or pnpm add @horizon/sdk</code>
              </pre>
            </div>

            <h2>Initialize the Client</h2>
            <p>
              Once installed, you can initialize the Horizon client in your application. Make sure to keep your API keys secure.
            </p>

            <div className="relative group rounded-xl overflow-hidden bg-[#111] border border-white/10 mt-6 mb-8">
              <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5 text-xs text-neutral-400 font-mono">
                <span>index.ts</span>
                <button className="hover:text-white transition-colors">Copy</button>
              </div>
              <pre className="p-4 overflow-x-auto text-sm">
                <code className="text-purple-400">import</code> <code className="text-white">{'{'} HorizonClient {'}'}</code> <code className="text-purple-400">from</code> <code className="text-green-400">'@horizon/sdk'</code><code className="text-white">;</code>
                <br /><br />
                <code className="text-purple-400">const</code> <code className="text-blue-300">client</code> <code className="text-white">=</code> <code className="text-purple-400">new</code> <code className="text-yellow-300">HorizonClient</code><code className="text-white">({'{'}</code>
                <br />
                <code className="text-white">  apiKey: process.env.HORIZON_API_KEY,</code>
                <br />
                <code className="text-white">  environment: </code><code className="text-green-400">'production'</code><code className="text-white">,</code>
                <br />
                <code className="text-white">{'}'});</code>
                <br /><br />
                <code className="text-purple-400">await</code> <code className="text-blue-300">client</code><code className="text-white">.</code><code className="text-yellow-300">connect</code><code className="text-white">();</code>
              </pre>
            </div>

            <h2>Next Steps</h2>
            <p>
              Now that you've initialized the client, you're ready to start using our products. Check out the specific product guides below for more details.
            </p>
          </article>
        </motion.div>
      </main>
    </div>
  );
}
