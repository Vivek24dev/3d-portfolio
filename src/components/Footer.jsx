import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  FiActivity,
  FiArrowUpRight,
  FiCpu,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiShield,
  FiYoutube,
} from 'react-icons/fi';

const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <FiGithub />, label: 'GITHUB', url: 'https://github.com/Vivek24dev', color: 'group-hover:text-slate-100' },
  {
    icon: <FiLinkedin />,
    label: 'LINKEDIN',
    url: 'https://www.linkedin.com/in/vivek-dev-8b5a84388?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    color: 'group-hover:text-blue-400',
  },
  {
    icon: <FiInstagram />,
    label: 'INSTAGRAM',
    url: 'https://www.instagram.com/user_d_v?igsh=ZHFpcmhwZndlMjdo',
    color: 'group-hover:text-pink-400',
  },
  {
    icon: <FiYoutube />,
    label: 'YOUTUBE',
    url: 'https://www.youtube.com/@VivekAIvision',
    color: 'group-hover:text-red-400',
  },
];

const Footer = () => {
  const [systemTime, setSystemTime] = useState('');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const timer = window.setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.clearInterval(timer);
    };
  }, [mouseX, mouseY]);

  return (
    <footer className="theme-page-bg-secondary relative w-full overflow-hidden pt-20 pb-10 font-sans selection:bg-blue-500/20">
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at ${springX}px ${springY}px, rgba(37, 99, 235, 0.14) 0%, transparent 38%)`,
        }}
      />

      <div
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full animate-pulse delay-700 pointer-events-none" />

      <div className="relative w-full h-px theme-divider mb-20 overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-[200px] h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.5)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-cyan-600/10 border border-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-600 group-hover:border-cyan-500 transition-all duration-500">
                <FiCpu className="text-cyan-500 text-xl group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-black tracking-tighter uppercase italic theme-text-primary">
                VIVEK<span className="text-cyan-600"> DEV</span>
              </h3>
            </div>
            <p className="theme-text-secondary text-xs leading-relaxed uppercase tracking-widest font-light max-w-xs">
              Designing the future of digital architecture with precision engineering and creative intelligence.
            </p>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulseShadow"></span>
              <span className="theme-text-tertiary text-[10px] font-mono tracking-widest uppercase">System Status: Online</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="theme-hero-hud text-[11px] font-mono font-bold tracking-[0.4em] uppercase">Control_Center</h4>
            <ul className="space-y-4">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="group flex items-center text-xs theme-text-secondary hover:text-blue-500 transition-all tracking-widest">
                    <span className="w-0 group-hover:w-4 h-px bg-cyan-500 mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item.label.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="theme-hero-hud text-[11px] font-mono font-bold tracking-[0.4em] uppercase">Neural_Network</h4>
            <div className="flex flex-wrap gap-2">
              {['Vite', 'React', 'GSAP', 'Framer', 'Three.js'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-black/60 border border-white/10 rounded-full text-[9px] text-slate-300 tracking-widest hover:border-cyan-500/30 hover:text-cyan-300 transition-colors cursor-default"
                >
                  {tech.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="pt-4 space-y-2">
              <div className="flex items-center space-x-2 text-[9px] theme-text-tertiary tracking-widest uppercase">
                <FiShield className="text-cyan-500/50" />
                <span>Encrypted Transmission</span>
              </div>
              <div className="flex items-center space-x-2 text-[9px] theme-text-tertiary tracking-widest uppercase">
                <FiActivity className="text-cyan-500/50" />
                <span>Uptime: 99.98%</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="theme-hero-hud text-[11px] font-mono font-bold tracking-[0.4em] uppercase">Broadcast_Link</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -5, scale: 1.08 }}
                  className={`group relative w-12 h-12 flex items-center justify-center bg-black/65 border border-white/10 rounded-xl text-xl text-slate-300 ${social.color} transition-all duration-300`}
                >
                  <div className="absolute inset-0 bg-cyan-600/0 group-hover:bg-cyan-600/5 blur-xl transition-all" />
                  <div className="absolute inset-0 border border-cyan-500/0 group-hover:border-cyan-500/40 rounded-xl opacity-0 group-hover:opacity-100 transition-all scale-110 group-hover:scale-100" />
                  {social.icon}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-cyan-600 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none tracking-widest font-bold">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-700 text-black font-black text-[10px] uppercase tracking-[0.5em] rounded-xl shadow-[0_10px_30px_rgba(6,182,212,0.2)] flex items-center justify-center space-x-3 group overflow-hidden relative"
            >
              <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-1000" />
              <span>Initiate Contact</span>
              <FiArrowUpRight className="text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t theme-border-soft flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-6">
            <div className="text-[10px] theme-text-tertiary tracking-[0.3em] font-mono flex items-center uppercase">
              <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mr-2"></span>
              Powered by AI Systems v3.4.1
            </div>
            <div className="hidden md:block w-px h-3 theme-divider"></div>
            <div className="text-[10px] theme-text-tertiary tracking-[0.3em] font-mono uppercase">
              Est. 2024 // Archive_001
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="text-[10px] theme-text-secondary tracking-[0.4em] font-mono uppercase mb-1">
              Local_Time: {systemTime}
            </div>
            <p className="text-[9px] theme-text-tertiary tracking-[0.2em] font-mono uppercase">
              &copy; VIVEK DEV. ALL NEURAL LINKS RESERVED.
            </p>
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }}
      ></div>
    </footer>
  );
};

export default Footer;
