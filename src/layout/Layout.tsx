import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { CommandPalette } from '../components/CommandPalette';
import { EASE } from '../lib/motion';
import { Toaster } from '../components/Toaster';
import { Footer } from './Footer';
import { Header } from './Header';

/** Scroll to #hash targets (smoothly within a page, instantly across pages) and to the top on new pages. */
function RouteScroller({ pathname, hash, navKey }: { pathname: string; hash: string; navKey: string }) {
    const mounted = useRef(false);

    useEffect(() => {
        const samePage = mounted.current;
        mounted.current = true;

        if (!hash) {
            if (!samePage) window.scrollTo({ top: 0 });
            return;
        }
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        target?.scrollIntoView({ behavior: samePage ? 'smooth' : 'auto', block: 'start' });
    }, [pathname, hash, navKey]);

    return null;
}

export default function Layout() {
    const { pathname, hash, key } = useLocation();
    const outlet = useOutlet();

    return (
        <>
            <a href="#main" className="skip-link">
                Skip to content
            </a>
            <Header />
            <main id="main">
                {/* Opacity-only transition preserves `position: sticky` inside pages. */}
                <AnimatePresence mode="wait" initial={false}>
                    <m.div
                        key={pathname}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: EASE }}
                    >
                        <RouteScroller pathname={pathname} hash={hash} navKey={key} />
                        {outlet}
                    </m.div>
                </AnimatePresence>
            </main>
            <Footer />
            <CommandPalette />
            <Toaster />
        </>
    );
}
