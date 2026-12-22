import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Sun, Moon } from 'lucide-react';
import { SiGmail } from 'react-icons/si';
import { GitHubIcon, LinkedInIcon, XIcon } from './SocialIcons';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const navListRef = useRef(null);
  const scrollSpyLockRef = useRef(false);
  const scrollUnlockTimerRef = useRef(0);
  const scrollFallbackTimerRef = useRef(0);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const updateUnderline = () => {
      const activeLink = navListRef.current?.querySelector('.nav__link.active');
      if (activeLink && !activeLink.classList.contains('nav__link--contact')) {
        setUnderline({
          left: activeLink.offsetLeft,
          width: activeLink.offsetWidth,
        });
      }
    };

    updateUnderline();
    window.addEventListener('resize', updateUnderline);
    document.fonts?.ready.then(updateUnderline);
    document.fonts?.addEventListener?.('loadingdone', updateUnderline);
    return () => {
      window.removeEventListener('resize', updateUnderline);
      document.fonts?.removeEventListener?.('loadingdone', updateUnderline);
    };
  }, [activeSection, theme]);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      frame = 0;
      const currentY = window.scrollY;
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
      const scrollableHeight = scrollHeight - clientHeight;
      setIsScrolled(currentY > 10);
      setScrollProgress(scrollableHeight > 0 ? scrollTop / scrollableHeight : 0);
      if (scrollSpyLockRef.current) return;

      const sections = navItems
        .map(item => document.getElementById(item.href.slice(1)))
        .filter(Boolean);
      if (!sections.length) return;

      if (scrollTop + clientHeight >= scrollHeight - 2) {
        setActiveSection('contact');
        return;
      }

      const headerHeight = document.getElementById('header')?.getBoundingClientRect().height || 0;
      const activationLine = headerHeight + 120;
      const sectionAboveLine = sections
        .filter(section => section.getBoundingClientRect().top <= activationLine)
        .at(-1);
      setActiveSection((sectionAboveLine || sections[0]).id);
    };

    updateScrollState();
    const handleScroll = () => {
      if (scrollSpyLockRef.current) {
        window.clearTimeout(scrollUnlockTimerRef.current);
        scrollUnlockTimerRef.current = window.setTimeout(() => {
          scrollSpyLockRef.current = false;
        }, 180);
      }
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(scrollUnlockTimerRef.current);
      window.clearTimeout(scrollFallbackTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const focusTimeout = window.setTimeout(() => toggleRef.current?.focus(), 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const menuLinks = menuRef.current?.querySelectorAll('a[href]');
      if (!menuLinks?.length || !toggleRef.current) return;

      const firstElement = menuLinks[0];
      const lastElement = toggleRef.current;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimeout);
      toggleRef.current?.focus();
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem('theme', nextTheme);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', nextTheme === 'light' ? '#f8f7f4' : '#0b0d11');
    setTheme(nextTheme);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    closeMenu();
    const targetId = href.substring(1);
    setActiveSection(targetId);
    scrollSpyLockRef.current = true;
    window.clearTimeout(scrollUnlockTimerRef.current);
    window.clearTimeout(scrollFallbackTimerRef.current);
    scrollFallbackTimerRef.current = window.setTimeout(() => {
      scrollSpyLockRef.current = false;
    }, 1400);

    if (targetId === 'home') {
      if (window.lenis) window.lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      scrollUnlockTimerRef.current = window.setTimeout(() => {
        scrollSpyLockRef.current = false;
      }, 180);
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      if (window.lenis) window.lenis.scrollTo(targetElement, { offset: -80 });
      else targetElement.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', href);
    }
    scrollUnlockTimerRef.current = window.setTimeout(() => {
      scrollSpyLockRef.current = false;
    }, 180);
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'header--scrolled' : ''} ${isMenuOpen ? 'header--menu-open' : ''}`} id="header">
      <span className="nav__scroll-progress" style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`, opacity: scrollProgress >= 0.01 ? 1 : 0 }} aria-hidden="true" />
      <nav className="nav container">
        <a href="#home" className="nav__logo" aria-label="Priyanshu Suyal, home" title="Priyanshu Suyal" onClick={(e) => handleNavClick(e, '#home')}>
          <span className="nav__logo-bracket" aria-hidden="true">&lt;</span><span className="nav__logo-text">P</span><span className="nav__logo-accent">S</span><span className="nav__logo-bracket" aria-hidden="true"> /&gt;</span>
        </a>

        <div
          className={`nav__backdrop ${isMenuOpen ? 'show-backdrop' : ''}`}
          onClick={closeMenu}
          aria-hidden="true"
        />

        <div
          id="mobile-navigation"
          ref={menuRef}
          className={`nav__menu ${isMenuOpen ? 'show-menu' : ''}`}
          aria-label="Mobile navigation"
        >
          <div className="nav__menu-header">
            <span className="nav__menu-label">Navigation</span>
          </div>
          <ul
            className="nav__list"
            ref={navListRef}
          >
            {navItems.map(item => (
              <li key={item.name} className="nav__item">
                <a
                  href={item.href}
                  className={`nav__link ${item.name === 'Contact' ? 'nav__link--contact' : ''} ${activeSection === item.href.substring(1) ? 'active' : ''}`}
                  aria-current={activeSection === item.href.substring(1) ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className={`nav__active-indicator ${activeSection === 'contact' ? 'is-hidden' : ''}`} aria-hidden="true" style={{ transform: `translateX(${underline.left}px)`, width: `${underline.width}px` }} />
            <li className="nav__item nav__item--theme">
              <button className="nav__theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
                <span className="nav__theme-icon" key={theme} aria-hidden="true">
                  {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
                </span>
                <span className="nav__theme-label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
              </button>
            </li>
          </ul>
          <div className="nav__mobile-socials" aria-label="Social profiles">
            <a href="mailto:suyalpriyanshu2@gmail.com" aria-label="Email">
              <SiGmail size={24} color="#EA4335" aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/priyanshu-suyal-5732b224a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
              <LinkedInIcon size={24} color="#0A66C2" />
            </a>
            <a href="https://github.com/Priyanshu12334" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
              <GitHubIcon size={24} color="currentColor" />
            </a>
            <a href="https://x.com/PriyanshuSuyal8" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <XIcon size={24} color="currentColor" />
            </a>
          </div>
        </div>

        <div className="nav__actions">
          <button className="nav__theme-toggle nav__theme-toggle--mobile" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <span className="nav__theme-icon" key={theme} aria-hidden="true">
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
            </span>
          </button>
          <button
            ref={toggleRef}
            className={`nav__toggle ${isMenuOpen ? 'is-open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="nav__toggle-line" />
            <span className="nav__toggle-line" />
            <span className="nav__toggle-line" />
          </button>
        </div>
      </nav>
      </header>
    </>
  );
}
