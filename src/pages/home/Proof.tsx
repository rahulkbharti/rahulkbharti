import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { CountUp, TiltCard } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { ACHIEVEMENTS, TESTIMONIALS } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { VIEWPORT, popVariants, riseVariants, slideLeftVariants, staggerVariants } from '../../lib/motion';

const STATS: { value: ReactNode; label: string }[] = [
    { value: <CountUp to={1961} duration={1.6} />, label: 'Global rank in TCS CodeVita S12 — top 0.5% of 537k+' },
    { value: '0 → paid', label: 'LibSpace, from empty repo to paying institutions' },
    { value: <CountUp to={3} suffix=" mo" duration={0.9} />, label: 'From intern to full-time engineer at Nexteir' },
    { value: <CountUp to={PROJECTS.length} duration={1.1} />, label: 'Projects documented, across all six layers' },
];

const listStagger = staggerVariants(0.09);

export function Proof() {
    const gridRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: gridRef,
        offset: ['start end', 'end start'],
    });
    const quotesY = useTransform(scrollYProgress, [0, 1], [36, -36]);

    return (
        <section id="proof" className="section proof">
            <div className="container">
                <SectionHead
                    index="04"
                    label="Proof"
                    title={
                        <>
                            Receipts, <span className="serif">not adjectives.</span>
                        </>
                    }
                />

                <m.dl
                    className="stats"
                    variants={listStagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                >
                    {STATS.map((stat) => (
                        <m.div key={stat.label} className="stat" variants={riseVariants}>
                            <dt>{stat.label}</dt>
                            <dd>{stat.value}</dd>
                        </m.div>
                    ))}
                </m.dl>

                <div ref={gridRef} className="proof__grid">
                    <m.ol
                        className="achievements"
                        variants={listStagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={VIEWPORT}
                    >
                        {ACHIEVEMENTS.map((item, index) => (
                            <m.li key={item.title} variants={slideLeftVariants}>
                                <m.span className="achievements__index mono" variants={popVariants}>
                                    {String(index + 1).padStart(2, '0')}
                                </m.span>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.detail}</p>
                                </div>
                            </m.li>
                        ))}
                    </m.ol>

                    <m.div
                        className="quotes"
                        style={{ y: reducedMotion ? 0 : quotesY }}
                        variants={staggerVariants(0.14, 0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={VIEWPORT}
                    >
                        {TESTIMONIALS.map((item, index) => (
                            <m.div key={item.name} variants={riseVariants}>
                                <TiltCard
                                    intensity={5}
                                    glowColor={index % 2 === 0 ? 'var(--l-data)' : 'var(--l-ui)'}
                                    className="quote"
                                >
                                    <blockquote>“{item.quote}”</blockquote>
                                    <figcaption>
                                        <strong>{item.name}</strong>
                                        <span>{item.org}</span>
                                    </figcaption>
                                </TiltCard>
                            </m.div>
                        ))}
                    </m.div>
                </div>
            </div>
        </section>
    );
}
