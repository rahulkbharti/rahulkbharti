import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LogoMark } from '../components/Logo';
import { EASE, SPRING_SNAPPY } from '../lib/motion';
import { PROFILE } from '../data/profile';
import { toggleTheme, useTheme } from '../lib/theme';
import { isMac, openPalette } from '../lib/ui';

const NAV = [
    { to: '/#work', id: 'work', label: 'Work' },
    { to: '/#stack', id: 'stack', label: 'Stack' },
    { to: '/#experience', id: 'experience', label: 'Experience' },
    { to: '/blog', id: 'writing', label: 'Writing' },
    { to: '/about', id: 'about', label: 'About' },
];

/** Every home section, including ones without a nav link, so the highlight clears between them. */
const HOME_SECTIONS = ['work', 'stack', 'experience', 'proof', 'services', 'writing', 'contact'];

/** Which home section is in the middle of the viewport. */
function useActiveSection(enabled: boolean) {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;
        const sections = HOME_SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [enabled]);

    return enabled ? active : null;
}

export function Header() {
    const { pathname } = useLocation();
    const theme = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const activeSection = useActiveSection(pathname === '/');

    const { scrollYProgress } = useScroll();
    const progressScale = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 8);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    // Close the mobile menu whenever the route changes.
    const [menuPath, setMenuPath] = useState(pathname);
    if (menuPath !== pathname) {
        setMenuPath(pathname);
        setMenuOpen(false);
    }

    const isCurrent = (item: (typeof NAV)[number]) =>
        activeSection === item.id || (item.to !== '/' && !item.to.startsWith('/#') && pathname.startsWith(item.to));

    return (
        <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
            <div className="container site-header__inner">
                <Link to="/" className="brand" aria-label={`${PROFILE.name} — home`}>
                    <LogoMark />
                    <span className="brand__text">
                        <strong>{PROFILE.name}</strong>
                        <span>{PROFILE.role}</span>
                    </span>
                </Link>

                <nav className="site-nav" aria-label="Primary">
                    {NAV.map((item) => {
                        const current = isCurrent(item);
                        return (
                            <Link
                                key={item.id}
                                to={item.to}
                                className="site-nav__link"
                                aria-current={current ? 'true' : undefined}
                            >
                                {current && (
                                    <m.span
                                        layoutId="header-nav-pill"
                                        className="site-nav__pill"
                                        transition={SPRING_SNAPPY}
                                        aria-hidden="true"
                                    />
                                )}
                                <span className="site-nav__label">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="site-header__actions">
                    <m.button
                        type="button"
                        className="kbd-button"
                        onClick={openPalette}
                        aria-label="Open command palette"
                        whileTap={{ scale: 0.96 }}
                    >
                        <Icon name="search" size={16} />
                        <kbd>{isMac() ? '⌘' : 'Ctrl'} K</kbd>
                    </m.button>
                    <m.button
                        type="button"
                        className="icon-button"
                        onClick={toggleTheme}
                        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                        whileTap={{ scale: 0.9 }}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <m.span
                                key={theme}
                                style={{ display: 'inline-grid', placeItems: 'center' }}
                                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                                transition={{ duration: 0.18, ease: EASE }}
                            >
                                <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
                            </m.span>
                        </AnimatePresence>
                    </m.button>
                    <Link to="/#contact" className="btn btn--primary btn--sm site-header__cta">
                        Let’s talk
                    </Link>
                    <m.button
                        type="button"
                        className="icon-button site-header__menu"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        whileTap={{ scale: 0.9 }}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <m.span
                                key={menuOpen ? 'close' : 'menu'}
                                style={{ display: 'inline-grid', placeItems: 'center' }}
                                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                                transition={{ duration: 0.18, ease: EASE }}
                            >
                                <Icon name={menuOpen ? 'close' : 'menu'} />
                            </m.span>
                        </AnimatePresence>
                    </m.button>
                </div>
            </div>

            <AnimatePresence initial={false}>
                {menuOpen && (
                    <m.nav
                        id="mobile-nav"
                        className="mobile-nav"
                        aria-label="Mobile"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div className="container">
                            {[...NAV, { to: '/projects', id: 'projects', label: 'All projects' }, { to: '/#contact', id: 'contact', label: 'Contact' }].map(
                                (item, index) => (
                                    <m.div
                                        key={item.id}
                                        initial={{ opacity: 0, x: -12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -8 }}
                                        transition={{ duration: 0.22, delay: index * 0.035, ease: EASE }}
                                    >
                                        <Link to={item.to} className="mobile-nav__link" onClick={() => setMenuOpen(false)}>
                                            <span className="mono">0{index + 1}</span>
                                            {item.label}
                                        </Link>
                                    </m.div>
                                ),
                            )}
                        </div>
                    </m.nav>
                )}
            </AnimatePresence>

            <m.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
        </header>
    );
}
