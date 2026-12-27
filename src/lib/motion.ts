import type { Transition, Variants } from 'framer-motion';

/** Shared motion language — punchy, responsive, unmistakable. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const SPRING_SNAPPY: Transition = {
    type: 'spring',
    stiffness: 460,
    damping: 30,
    mass: 0.65,
};

export const SPRING_BOUNCY: Transition = {
    type: 'spring',
    stiffness: 360,
    damping: 22,
    mass: 0.75,
};

export const SPRING_SOFT: Transition = {
    type: 'spring',
    stiffness: 240,
    damping: 26,
    mass: 0.85,
};

/**
 * Triggers once the element is well inside the viewport (12% above the bottom
 * edge) so users actually watch the entrance instead of missing it at pixel 1.
 * `amount: 'some'` still prevents tall mobile sections from staying hidden.
 */
export const VIEWPORT = {
    once: true,
    amount: 'some' as const,
    margin: '0px 0px -12% 0px' as const,
};

export const staggerVariants = (stagger = 0.08, delay = 0): Variants => ({
    hidden: {},
    show: {
        transition: {
            staggerChildren: stagger,
            delayChildren: delay,
        },
    },
});

export const riseVariants: Variants = {
    hidden: { opacity: 0, y: 36, scale: 0.97 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.75, ease: EASE },
    },
};

export const popVariants: Variants = {
    hidden: { opacity: 0, scale: 0.75, y: 14 },
    show: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: SPRING_BOUNCY,
    },
};

export const slideLeftVariants: Variants = {
    hidden: { opacity: 0, x: -32 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: EASE },
    },
};

export const slideRightVariants: Variants = {
    hidden: { opacity: 0, x: 32 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: EASE },
    },
};
