'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/GlassCard';
import { Globe, Users, MessageSquare, BookOpen } from 'lucide-react';
import { FaTwitter, FaGithub } from 'react-icons/fa';
import Link from 'next/link';

export default function CommunityPage() {
  const communityCards = [
    {
      title: 'Discord Server',
      description: 'Join thousands of developers discussing Horizon, sharing projects, and getting help.',
      icon: MessageSquare,
      color: 'from-indigo-500 to-purple-500',
      action: 'Join Discord',
      href: '#',
    },
    {
      title: 'GitHub Discussions',
      description: 'Propose new features, report bugs, and contribute to our open-source tools.',
      icon: FaGithub,
      color: 'from-neutral-500 to-neutral-700',
      action: 'View Discussions',
      href: '#',
    },
    {
      title: 'Twitter / X',
      description: 'Follow us for the latest announcements, release notes, and community highlights.',
      icon: FaTwitter,
      color: 'from-sky-400 to-blue-500',
      action: 'Follow @horizon',
      href: '#',
    },
    {
      title: 'Developer Blog',
      description: 'Deep dives into our architecture, tutorials, and engineering best practices.',
      icon: BookOpen,
      color: 'from-emerald-400 to-teal-500',
      action: 'Read the Blog',
      href: '#',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-400 text-sm font-medium mb-6"
        >
          <Globe className="w-4 h-4" /> Global Network
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Join the <span className="text-sky-400">Community</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-neutral-400"
        >
          Connect with thousands of builders, creators, and engineers shaping the privacy-first web. Share your knowledge, get help, and collaborate.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-32">
        {communityCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard hoverEffect className="h-full flex flex-col p-8 group border-white/5 hover:border-sky-500/30">
              <div className="flex items-start gap-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shrink-0 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
                  <p className="text-neutral-400 mb-6 leading-relaxed">
                    {card.description}
                  </p>
                  <a href={card.href} className="inline-flex items-center font-medium text-sky-400 hover:text-sky-300 transition-colors group/link">
                    {card.action}
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <GlassCard className="p-8 md:p-12 text-center border-white/5 bg-gradient-to-t from-sky-500/10 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/20 via-transparent to-transparent opacity-50 pointer-events-none" />

          <div className="relative z-10">
            <Users className="w-12 h-12 mx-auto text-sky-400 mb-6" />
            <h2 className="text-3xl font-bold mb-4">Host a Meetup</h2>
            <p className="text-neutral-400 mb-8 max-w-2xl mx-auto">
              Want to organize a Horizon community event in your city? We provide funding, swag, and speaker support to help make it a success.
            </p>
            <button className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-neutral-200 transition-colors">
              Apply for Sponsorship
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
