import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Magnetic } from '../components/Motion';
import { PROFILE } from '../data/profile';
import { EASE, VIEWPORT, riseVariants, staggerVariants } from '../lib/motion';
import { isMac, openPalette } from '../lib/ui';

const SITE_LINKS = [
    { to: '/#work', label: 'Work' },
    { to: '/#stack', label: 'The stack' },
    { to: '/projects', label: 'All projects' },
    { to: '/about', label: 'About' },
    { to: '/blog', label: 'Writing' },
    { to: '/#contact', label: 'Contact' },
];

const gridVariants = staggerVariants(0.1, 0.08);

export function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ['start end', 'end end'],
    });
    const markY = useTransform(scrollYProgress, [0, 0.85], [56, 0]);
    const markScale = useTransform(scrollYProgress, [0, 0.85], [0.9, 1]);
    const markOpacity = useTransform(scrollYProgress, [0, 0.6], [0.25, 1]);

    return (
        <footer ref={footerRef} className="site-footer">
            <div className="container">
                <div className="site-footer__top">
                    <m.p
                        className="site-footer__mark"
                        style={
                            reducedMotion
                                ? undefined
                                : { y: markY, scale: markScale, opacity: markOpacity, transformOrigin: 'left bottom' }
                        }
                    >
                        Pixel <span className="serif">to</span> Postgres.
                    </m.p>
                    <Magnetic>
                        <Link to="/#contact" className="btn btn--primary">
                            Start a project <Icon name="arrowRight" />
                        </Link>
                    </Magnetic>
                </div>

                <m.div
                    className="site-footer__grid"
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                >
                    <m.div variants={riseVariants}>
                        <p className="mini-title">Site</p>
                        <ul>
                            {SITE_LINKS.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </m.div>
                    <m.div variants={riseVariants}>
                        <p className="mini-title">Elsewhere</p>
                        <ul>
                            <li>
                                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                                    GitHub <Icon name="arrowUpRight" size={14} />
                                </a>
                            </li>
                            <li>
                                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                                    LinkedIn <Icon name="arrowUpRight" size={14} />
                                </a>
                            </li>
                            <li>
                                <a href={PROFILE.resume} target="_blank" rel="noreferrer">
                                    Résumé <Icon name="arrowUpRight" size={14} />
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${PROFILE.email}`}>Email</a>
                            </li>
                        </ul>
                    </m.div>
                    <m.div variants={riseVariants}>
                        <p className="mini-title">Colophon</p>
                        <p className="site-footer__note">
                            Built by hand with React, TypeScript and Vite — no UI kit. Deployed to GitHub Pages by GitHub
                            Actions. Type set in Bricolage Grotesque, Geist and Instrument Serif.
                        </p>
                        <button type="button" className="link-button" onClick={openPalette}>
                            Press <kbd>{isMac() ? '⌘' : 'Ctrl'} K</kbd> to jump anywhere
                        </button>
                    </m.div>
                </m.div>

                <m.div
                    className="site-footer__bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                >
                    <span>
                        © {new Date().getFullYear()} {PROFILE.name}
                    </span>
                    <span className="mono">UI · API · Data · Realtime · AI · Infra</span>
                </m.div>
            </div>
        </footer>
    );
}
