import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';
import chatAppCard from '../assets/projects/chat-app-card.svg';
import foodDeliveryCard from '../assets/projects/food-delivery-card.svg';
import ecommerceCard from '../assets/projects/ecommerce-card.svg';

const projectData = [
  {
    image: chatAppCard,
    title: 'FarmEase',
    tags: ['React', 'FastAPI', 'MongoDB', 'Socket.io'],
    link: 'https://idt-team-project-is-here.lovable.app',
    description: 'A smart agriculture platform for crop monitoring, live updates, and simplified farm operations.',
  },
  {
    image: foodDeliveryCard,
    title: 'Wanderlust AI',
    tags: ['React', 'FastAPI', 'AI Planning', 'Cloud App'],
    link: 'https://tourism-git-226082879504.europe-west1.run.app/',
    description: 'An AI-powered travel interface focused on trip planning, discovery, and guided exploration.',
  },
  {
    image: ecommerceCard,
    title: 'Tourist Place Finder Agent',
    tags: ['React', 'FastAPI', 'AI Agent', 'Location Search'],
    link: 'https://vivek24dev.github.io/tourist-frontend/',
    description: 'An intelligent destination finder that helps users discover places with guided search and recommendations.',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="theme-page-bg py-24 px-6 md:px-12 lg:px-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="theme-hero-hud font-mono tracking-[0.4em] uppercase text-[10px] mb-4">
          Project Showcase
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter theme-text-primary">
          Selected Works<span className="text-blue-500">.</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectData.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-[2rem] bg-black/70 border border-white/10"
          >
            <div className="relative overflow-hidden aspect-[4/3] rounded-[1.5rem] m-2 bg-slate-950">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight uppercase">{project.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[9px] uppercase tracking-widest font-mono px-3 py-1 bg-white/10 text-blue-300 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 bg-white/5 text-white rounded-xl hover:bg-blue-600 transition-all border border-white/10 uppercase text-[10px] tracking-[0.25em] font-mono"
              >
                <span>View Live</span>
                <FiExternalLink size={16} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
