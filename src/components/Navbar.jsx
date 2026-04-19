import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ isDarkMode, onThemeToggle }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navShellClass = isDarkMode
    ? isScrolled
      ? 'py-3 bg-black/80 backdrop-blur-lg border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
      : 'py-6 bg-transparent border-transparent'
    : isScrolled
      ? 'py-3 bg-[rgba(227,237,228,0.94)] backdrop-blur-lg border-slate-300/70 shadow-[0_10px_30px_rgba(148,163,184,0.25)]'
      : 'py-4 bg-[rgba(227,237,228,0.82)] backdrop-blur-md border-slate-300/50 shadow-[0_6px_24px_rgba(148,163,184,0.15)]';

  const brandTextClass = isDarkMode ? 'text-white' : 'text-slate-900';
  const statusClass = isDarkMode ? 'text-blue-400' : 'text-blue-700';
  const activeLinkClass = isDarkMode ? 'text-white' : 'text-slate-900';
  const inactiveLinkClass = isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-500 hover:text-slate-900';
  const iconClass = isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-500 hover:text-slate-900';
  const buttonClass = isDarkMode
    ? 'border-white/20 text-white hover:bg-white hover:text-black'
    : 'border-slate-300/80 text-slate-900 hover:bg-slate-900 hover:text-[#E3EDE4]';
  const mobileMenuClass = isDarkMode ? 'bg-black' : 'bg-[#E3EDE4]';
  const mobileLinkActiveClass = isDarkMode ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'text-slate-900';
  const mobileLinkInactiveClass = isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-500 hover:text-slate-900';

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[200] transition-all duration-500 ease-in-out border-b ${navShellClass}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-12">
          <div className="flex items-center space-x-4 group cursor-pointer" onClick={() => (window.location.href = '#')}>
            <div className="flex flex-col">
              <span className={`text-xl font-black tracking-[0.2em] uppercase leading-none ${brandTextClass}`}>
                VIVEK <span className="text-blue-500">DEV</span>
              </span>
              <span className={`text-[8px] font-mono mt-1 opacity-70 tracking-[0.3em] uppercase ${statusClass}`}>
                SYSTEM ONLINE
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <ul className="flex space-x-8 items-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setActiveLink(link.name)}
                    className={`relative text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-300 pb-1 group ${
                      activeLink === link.name ? activeLinkClass : inactiveLinkClass
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 bottom-0 h-[1px] bg-blue-500 transition-all duration-300 origin-left ${
                        activeLink === link.name
                          ? 'w-full scale-x-100 opacity-100'
                          : 'w-full scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                      }`}
                    ></span>
                  </a>
                </li>
              ))}
            </ul>

            <div className={`flex items-center space-x-6 pl-10 h-6 ${isDarkMode ? 'border-l border-white/10' : 'border-l border-slate-300/80'}`}>
              <button
                type="button"
                onClick={onThemeToggle}
                aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                className={`${iconClass} hover:scale-110 active:scale-95 transition-all duration-300 group`}
              >
                {isDarkMode ? <FiSun size={14} className="group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" /> : <FiMoon size={14} />}
              </button>

              <button className={`px-5 py-1.5 border font-mono text-[9px] uppercase tracking-[0.3em] transition-all duration-500 rounded-sm ${buttonClass}`}>
                Hire Me
              </button>
            </div>
          </div>

          <button
            className={`md:hidden transition-colors z-[110] ${iconClass}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[90] flex flex-col items-center justify-center transition-all duration-500 ease-in-out md:hidden ${mobileMenuClass} ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-full'
        }`}
      >
        <div
          className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>

        <ul className="relative z-10 flex flex-col space-y-10 text-center">
          {navLinks.map((link, index) => (
            <li
              key={link.name}
              className={`transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <a
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-sm tracking-[0.4em] uppercase font-mono transition-all duration-300 ${
                  activeLink === link.name ? mobileLinkActiveClass : mobileLinkInactiveClass
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li
            className={`pt-6 transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${navLinks.length * 100}ms` }}
          >
            <button className={`px-12 py-3 border font-mono text-[10px] uppercase tracking-[0.4em] transition-all rounded-sm ${buttonClass}`}>
              Hire Me
            </button>
          </li>
        </ul>

        <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-[0.5em] uppercase ${isDarkMode ? 'text-gray-700' : 'text-slate-500'}`}>
          Navigation_Module_Active
        </div>
      </div>
    </>
  );
}
