import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500';

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled
        ? 'theme-card shadow-lg py-3 border-b'
        : 'bg-transparent py-5 theme-heading'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold tracking-tight flex items-center gap-0.5 theme-heading rounded-md ${focusRing}`}>
          Lorenzo<span className="theme-accent">.dev</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`px-2.5 lg:px-3 py-2 rounded-lg text-sm font-medium transition-colors ${focusRing} ${
                  isActive
                    ? 'theme-accent-bg border'
                    : 'theme-copy hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`ml-2 p-2.5 rounded-lg theme-copy hover:bg-sky-500/10 transition-colors ${focusRing}`}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {darkMode ? <FiSun className="text-amber-400 text-lg" /> : <FiMoon className="theme-heading text-lg" />}
          </button>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg theme-copy hover:bg-sky-500/10 ${focusRing}`}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {darkMode ? <FiSun className="text-amber-400 text-lg" /> : <FiMoon className="theme-heading text-lg" />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className={`p-2 rounded-lg theme-heading hover:bg-sky-500/10 ${focusRing}`}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 h-dvh w-full sm:w-80 theme-card border-l shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-[var(--theme-border)]">
                  <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className={`text-2xl font-bold tracking-tight theme-heading rounded-md ${focusRing}`}
                  >
                    Lorenzo<span className="theme-accent">.dev</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close navigation menu"
                    className={`p-2 rounded-lg theme-heading hover:bg-sky-500/10 ${focusRing}`}
                  >
                    <FiX size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href.substring(1);
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setIsOpen(false)}
                        className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${focusRing} ${
                          isActive
                            ? 'theme-accent-bg border'
                            : 'theme-heading hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10'
                        }`}
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--theme-border)] text-xs theme-subtle">
                4th-Year BSIT • Front-End Developer • IT Support
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
