'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/GlassCard';
import { MapPin, Briefcase, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const jobs = [
  {
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote (US)',
    type: 'Full-time',
    href: '/careers/frontend-engineer',
  },
  {
    title: 'Distributed Systems Architect',
    department: 'Engineering',
    location: 'Remote (Global)',
    type: 'Full-time',
    href: '/careers/systems-architect',
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'San Francisco, CA',
    type: 'Full-time',
    href: '/careers/product-designer',
  },
  {
    title: 'Developer Advocate',
    department: 'Marketing',
    location: 'Remote (EMEA)',
    type: 'Full-time',
    href: '/careers/dev-advocate',
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-6"
        >
          We're Hiring
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Build the <span className="gradient-text">Future</span> with Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-neutral-400"
        >
          Join a team of passionate builders creating privacy-first tools for the modern web. We offer competitive compensation, remote flexibility, and the chance to do the best work of your life.
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto mb-32">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Open Positions</h2>
          <span className="px-3 py-1 rounded-full bg-white/10 text-sm font-medium">4 Roles</span>
        </div>

        <div className="space-y-4">
          {jobs.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={job.href}>
                <GlassCard hoverEffect className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between group cursor-pointer transition-colors border border-white/5 hover:border-emerald-500/30">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-400">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.type}</span>
                    </div>
                  </div>

                  <div className="w-full md:w-auto flex justify-end">
                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-emerald-500/20 text-white group-hover:text-emerald-400 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <GlassCard className="p-8 md:p-12 border-white/5 bg-gradient-to-b from-white/5 to-transparent">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">General Application</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Don't see a fit? We are always looking for exceptional talent. If you believe you can contribute to our mission, we'd love to hear from you.
            </p>
          </div>

          <form className="space-y-6 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-neutral-300">First Name</label>
                <input type="text" id="firstName" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-neutral-300">Last Name</label>
                <input type="text" id="lastName" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all" placeholder="Doe" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-neutral-300">Email Address</label>
              <input type="email" id="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all" placeholder="jane@example.com" />
            </div>

            <div className="space-y-2">
              <label htmlFor="portfolio" className="text-sm font-medium text-neutral-300">Portfolio / LinkedIn / GitHub</label>
              <input type="url" id="portfolio" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all" placeholder="https://..." />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-neutral-300">Why Horizon?</label>
              <textarea id="message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all resize-none" placeholder="Tell us how you can contribute to our mission..."></textarea>
            </div>

            <div className="pt-4 text-center">
              <button type="button" className="px-8 py-3 glass border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors w-full md:w-auto">
                Submit Application
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
