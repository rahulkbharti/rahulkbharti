import { m, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Icon } from '../../components/Icon';
import { Magnetic, Reveal } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { PROFILE, RELEASES } from '../../data/profile';
import { VIEWPORT, popVariants, riseVariants, slideLeftVariants, staggerVariants } from '../../lib/motion';

const releaseVariants = staggerVariants(0.08, 0.05);
const chipStagger = staggerVariants(0.04, 0.08);

export function Experience() {
    const listRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ['start 75%', 'end 65%'],
    });
    const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

    return (
        <section id="experience" className="section container">
            <SectionHead
                index="03"
                label="Experience"
                title={
                    <>
                        Release notes <span className="serif">for my career.</span>
                    </>
                }
                lede="Versioned like software, newest first. Every release shipped something real."
            />

            <div ref={listRef} className="releases-wrap">
                <m.span
                    className="releases__rail"
                    aria-hidden="true"
                    style={{ scaleY: lineScale, transformOrigin: 'top center' }}
                />
                <ol className="releases">
                    {RELEASES.map((release, index) => (
                        <m.li
                            key={release.version}
                            className="release"
                            variants={releaseVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={VIEWPORT}
                        >
                            <m.span className="release__node" aria-hidden="true" variants={popVariants} />
                            <m.div className="release__tag" variants={slideLeftVariants}>
                                <m.span className="release__version mono" variants={popVariants}>
                                    {release.version}
                                </m.span>
                                {index === 0 && <span className="release__latest">Latest</span>}
                                <span className="release__period">{release.period}</span>
                            </m.div>

                            <div className="release__body">
                                <m.h3 className="release__role" variants={riseVariants}>
                                    {release.role}
                                    <span className="release__at"> @ </span>
                                    {release.orgUrl ? (
                                        <a href={release.orgUrl} target="_blank" rel="noreferrer" className="release__org">
                                            {release.org} <Icon name="arrowUpRight" size={16} />
                                        </a>
                                    ) : (
                                        <span className="release__org">{release.org}</span>
                                    )}
                                </m.h3>
                                {release.note && (
                                    <m.p className="release__note mono" variants={riseVariants}>
                                        {release.note}
                                    </m.p>
                                )}
                                <m.ul className="release__points" variants={staggerVariants(0.06, 0.06)}>
                                    {release.points.map((point) => (
                                        <m.li key={point} variants={slideLeftVariants}>
                                            {point}
                                        </m.li>
                                    ))}
                                </m.ul>
                                <m.ul className="chips" variants={chipStagger}>
                                    {release.stack.map((tech) => (
                                        <m.li key={tech} className="chip" variants={popVariants}>
                                            {tech}
                                        </m.li>
                                    ))}
                                </m.ul>
                            </div>
                        </m.li>
                    ))}
                </ol>
            </div>

            <Reveal className="section-foot" y={28}>
                <Magnetic>
                    <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="btn">
                        <Icon name="download" /> Full résumé
                    </a>
                </Magnetic>
            </Reveal>
        </section>
    );
}
