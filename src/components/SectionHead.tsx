import { m } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE, SPRING_BOUNCY, VIEWPORT, staggerVariants } from '../lib/motion';

interface SectionHeadProps {
    index: string;
    label: string;
    title: ReactNode;
    lede?: ReactNode;
}

const headVariants = staggerVariants(0.11);

const eyebrowVariants = {
    hidden: { opacity: 0, x: -24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: EASE } },
};

const badgeVariants = {
    hidden: { scale: 0.5, rotate: -14, opacity: 0 },
    show: { scale: 1, rotate: 0, opacity: 1, transition: SPRING_BOUNCY },
};

const titleVariants = {
    hidden: { opacity: 0, y: '105%', filter: 'blur(8px)' },
    show: {
        opacity: 1,
        y: '0%',
        filter: 'blur(0px)',
        transition: { duration: 0.85, ease: EASE },
    },
};

const ledeVariants = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
};

const ruleVariants = {
    hidden: { scaleX: 0, opacity: 0.2 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

export function SectionHead({ index, label, title, lede }: SectionHeadProps) {
    return (
        <m.header
            className="section-head"
            variants={headVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
        >
            <m.p className="eyebrow" variants={eyebrowVariants}>
                <m.span className="eyebrow__index" variants={badgeVariants}>
                    {index}
                </m.span>
                {label}
            </m.p>
            <div className="section-head__mask">
                <m.h2 variants={titleVariants}>{title}</m.h2>
            </div>
            <m.span className="section-head__rule" variants={ruleVariants} aria-hidden="true" />
            {lede && (
                <m.p className="section-head__lede" variants={ledeVariants}>
                    {lede}
                </m.p>
            )}
        </m.header>
    );
}
