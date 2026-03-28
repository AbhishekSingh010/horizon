'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/GlassCard';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Former VP Eng at Stripe. Obsessed with elegant systems and high-performance teams.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  },
  {
    name: 'Alex Rivera',
    role: 'CTO',
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Distributed systems architect. Spends weekends contributing to open-source Rust projects.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  },
  {
    name: 'Emily Wong',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Believes design is how it works, not just how it looks. Creating the future of developer tools.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  },
  {
    name: 'Michael Chang',
    role: 'Lead Engineer',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Performance fanatic. Optimizing milliseconds out of our core infrastructure daily.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  },
  {
    name: 'David Smith',
    role: 'Head of Security',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Zero-trust evangelist. Making sure our customers sleep well at night knowing their data is safe.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  },
  {
    name: 'Jessica Lee',
    role: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Translating complex user needs into simple, powerful features that developers love.',
    socials: { twitter: '#', github: '#', linkedin: '#' }
  }
];

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6"
        >
          Our People
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Meet the <span className="gradient-text-purple">Makers</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-neutral-400"
        >
          We are a team of passionate engineers, designers, and builders dedicated to creating the best tools for the modern web.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {team.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard hoverEffect className="h-full flex flex-col p-8 group">
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white/10 group-hover:border-purple-500/50 transition-colors"
                />
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-purple-400 text-sm font-medium">{member.role}</p>
                </div>
              </div>

              <p className="text-neutral-400 mb-6 flex-grow leading-relaxed">
                "{member.bio}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <a href={member.socials.twitter} className="text-neutral-500 hover:text-white transition-colors">
                  <FaTwitter className="w-5 h-5" />
                </a>
                <a href={member.socials.github} className="text-neutral-500 hover:text-white transition-colors">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href={member.socials.linkedin} className="text-neutral-500 hover:text-white transition-colors">
                  <FaLinkedin className="w-5 h-5" />
                </a>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
