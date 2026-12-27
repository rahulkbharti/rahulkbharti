import {
    animate,
    m,
    useInView,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
    type HTMLMotionProps,
} from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { EASE, SPRING_BOUNCY, SPRING_SOFT, VIEWPORT } from '../lib/motion';

interface RevealProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    delay?: number;
    y?: number;
    x?: number;
    scale?: number;
    duration?: number;
}

/** One-shot scroll-triggered entrance with noticeable travel. */
export function Reveal({
    children,
    delay = 0,
    y = 38,
    x = 0,
    scale = 0.97,
    duration = 0.78,
    ...rest
}: RevealProps) {
    return (
        <m.div
            initial={{ opacity: 0, y, x, scale }}
            whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration, delay, ease: EASE }}
            {...rest}
        >
            {children}
        </m.div>
    );
}

interface ClipRevealProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    delay?: number;
    duration?: number;
}

/** Editorial curtain wipe reveal for media frames and covers. */
export function ClipReveal({
    children,
    delay = 0,
    duration = 0.9,
    ...rest
}: ClipRevealProps) {
    return (
        <m.div
            initial={{ opacity: 0.25, clipPath: 'inset(14% 0% 0% 0% round 22px)', scale: 1.04 }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)', scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration, delay, ease: EASE }}
            {...rest}
        >
            {children}
        </m.div>
    );
}

interface TiltCardProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    /** Max tilt angle in degrees. */
    intensity?: number;
    /** Optional spotlight colour (CSS colour or custom property). */
    glowColor?: string;
}

const TILT_SPRING = { stiffness: 220, damping: 20, mass: 0.55 };

/** Interactive 3D perspective card with a live pointer-tracking spotlight sheen. */
export function TiltCard({
    children,
    intensity = 7,
    glowColor = 'var(--l-ui)',
    className = '',
    onPointerMove,
    onPointerLeave,
    style,
    ...rest
}: TiltCardProps) {
    const reducedMotion = useReducedMotion();
    const rotateX = useSpring(0, TILT_SPRING);
    const rotateY = useSpring(0, TILT_SPRING);
    const glowX = useMotionValue(50);
    const glowY = useMotionValue(50);
    const glowOpacity = useSpring(0, { stiffness: 260, damping: 28 });

    const spotlight = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, color-mix(in oklab, ${glowColor} 16%, transparent), transparent 68%)`;

    const handleMove = (event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (reducedMotion || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - box.left) / box.width;
        const py = (event.clientY - box.top) / box.height;
        rotateY.set((px - 0.5) * intensity * 2);
        rotateX.set(-(py - 0.5) * intensity * 2);
        glowX.set(px * 100);
        glowY.set(py * 100);
        glowOpacity.set(1);
    };

    const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event);
        rotateX.set(0);
        rotateY.set(0);
        glowOpacity.set(0);
    };

    return (
        <m.div
            className={`tilt-card${className ? ` ${className}` : ''}`}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 950,
                ...style,
            }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            whileHover={reducedMotion ? undefined : { y: -5, transition: SPRING_SOFT }}
            {...rest}
        >
            <m.span
                className="tilt-spotlight"
                aria-hidden="true"
                style={{ background: spotlight, opacity: glowOpacity }}
            />
            {children}
        </m.div>
    );
}

interface MagneticProps {
    children: ReactNode;
    strength?: number;
    className?: string;
}

/** Pulls a button gently toward the cursor with spring physics. */
export function Magnetic({ children, strength = 0.28, className }: MagneticProps) {
    const reducedMotion = useReducedMotion();
    const x = useSpring(0, SPRING_BOUNCY);
    const y = useSpring(0, SPRING_BOUNCY);

    const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
        if (reducedMotion || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (box.left + box.width / 2)) * strength);
        y.set((event.clientY - (box.top + box.height / 2)) * strength);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <m.span
            className={className}
            style={{ display: 'inline-flex', x, y }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
        >
            {children}
        </m.span>
    );
}

interface CountUpProps {
    to: number;
    duration?: number;
    suffix?: string;
    format?: (value: number) => string;
}

/** Animates a numeric metric once when clearly scrolled into view. */
export function CountUp({
    to,
    duration = 1.4,
    suffix = '',
    format = (value) => value.toLocaleString('en-US'),
}: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, VIEWPORT);
    const reducedMotion = useReducedMotion();
    const [display, setDisplay] = useState(() => (reducedMotion ? to : 0));

    useEffect(() => {
        if (!inView) return;
        if (reducedMotion) {
            setDisplay(to);
            return;
        }
        const controls = animate(0, to, {
            duration,
            ease: EASE,
            onUpdate: (latest) => setDisplay(Math.round(latest)),
        });
        return () => controls.stop();
    }, [inView, to, duration, reducedMotion]);

    return (
        <span ref={ref}>
            {format(display)}
            {suffix}
        </span>
    );
}
