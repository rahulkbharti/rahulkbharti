import {
    m,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from 'framer-motion';
import { useRef } from 'react';
import { LAYERS } from '../../data/layers';
import { layerVar } from '../../lib/ui';

const ITEMS = LAYERS.flatMap((layer) => [
    { kind: 'layer' as const, id: layer.id, label: layer.name },
    ...layer.tools.slice(0, 2).map((tool) => ({ kind: 'tool' as const, id: layer.id, label: tool })),
]);

const BASE_SPEED = 0.0014; // % per ms (~35s for a full 50% loop)

/** Continuous infinite ticker that speeds up gently and reverses with scroll velocity. */
export function LayerMarquee() {
    const reducedMotion = useReducedMotion();
    const baseX = useMotionValue(0);
    const directionRef = useRef(1);
    const pausedRef = useRef(false);

    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
    const velocityFactor = useTransform(smoothVelocity, [0, 1600], [0, 2.2], { clamp: false });

    const x = useTransform(baseX, (v) => `${v}%`);

    useAnimationFrame((_time, delta) => {
        if (reducedMotion || pausedRef.current) return;
        const clampedDelta = Math.min(delta, 50);
        const vel = velocityFactor.get();

        if (vel < -0.15) directionRef.current = -1;
        else if (vel > 0.15) directionRef.current = 1;

        const boost = Math.min(Math.abs(vel), 3) * 0.0009;
        const move = directionRef.current * (BASE_SPEED + boost) * clampedDelta;

        let next = baseX.get() - move;
        // Two identical halves sit side by side: wrap seamlessly at -50%.
        if (next <= -50) next += 50;
        else if (next >= 0) next -= 50;
        baseX.set(next);
    });

    const renderTrack = (copy: number) => (
        <div className="marquee__group" aria-hidden={copy > 0}>
            {ITEMS.map((item, idx) => (
                <span
                    key={`${copy}-${item.id}-${item.label}-${idx}`}
                    className={`marquee__item${item.kind === 'layer' ? ' marquee__item--layer' : ''}`}
                    style={layerVar(item.id)}
                >
                    <i className="dot" aria-hidden="true" />
                    {item.label}
                </span>
            ))}
        </div>
    );

    return (
        <div
            className="marquee"
            aria-label="Full stack layers and technologies"
            onPointerEnter={() => {
                pausedRef.current = true;
            }}
            onPointerLeave={() => {
                pausedRef.current = false;
            }}
        >
            <m.div className="marquee__track" style={{ x }}>
                {renderTrack(0)}
                {renderTrack(1)}
            </m.div>
        </div>
    );
}
