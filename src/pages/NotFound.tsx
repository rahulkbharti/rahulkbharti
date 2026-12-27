import { m } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { EASE, riseVariants, staggerVariants } from '../lib/motion';
import { useTitle, isMac, openPalette } from '../lib/ui';
import './pages.css';

const lineVariants = {
    hidden: { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
};

export default function NotFound() {
    const { pathname } = useLocation();
    useTitle('Not found', { path: pathname, robots: 'noindex, follow' });

    return (
        <m.div className="container page not-found" variants={staggerVariants(0.08)} initial="hidden" animate="show">
            <m.p className="eyebrow" variants={riseVariants}>
                <span className="eyebrow__index">404</span>Not found
            </m.p>
            <m.h1 variants={riseVariants}>
                This route isn’t in <span className="serif">any layer.</span>
            </m.h1>

            <m.pre
                className="not-found__trace mono"
                aria-label={`Request trace for ${pathname}: not found`}
                variants={staggerVariants(0.09, 0.16)}
            >
                <m.span className="tok-com" style={{ display: 'block' }} variants={lineVariants}>
                    GET {pathname}
                </m.span>
                <m.span style={{ display: 'block' }} variants={lineVariants}>
                    <span className="tok-str">✓</span> ui        rendered this page
                </m.span>
                <m.span style={{ display: 'block' }} variants={lineVariants}>
                    <span className="tok-tag">✗</span> router    no route matched
                </m.span>
                <m.span style={{ display: 'block' }} variants={lineVariants}>
                    <span className="tok-tag">✗</span> api       never called
                </m.span>
                <m.span style={{ display: 'block' }} variants={lineVariants}>
                    <span className="tok-prop">→</span> 404 Not Found
                </m.span>
            </m.pre>

            <m.div className="not-found__actions" variants={riseVariants}>
                <Link to="/" className="btn btn--primary">
                    <Icon name="arrowLeft" /> Back home
                </Link>
                <button type="button" className="btn" onClick={openPalette}>
                    <Icon name="search" /> Search <kbd>{isMac() ? '⌘' : 'Ctrl'} K</kbd>
                </button>
            </m.div>
        </m.div>
    );
}
