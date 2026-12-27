import { m } from 'framer-motion';
import { Icon } from '../../components/Icon';
import { Reveal, TiltCard } from '../../components/Motion';
import { EASE, VIEWPORT, riseVariants, staggerVariants } from '../../lib/motion';
import { CURRENTLY, EDUCATION, PROFILE } from '../../data/profile';
import { LAYERS } from '../../data/layers';
import { layerVar, useTitle } from '../../lib/ui';
import '../pages.css';

const PRINCIPLES = [
    {
        title: 'Model the business first',
        text: 'Good systems start from a data model that matches how the business actually works. Get that right and the API and UI almost write themselves.',
    },
    {
        title: 'Boring in production',
        text: 'Reliable, observable, predictable. The best compliment a system can get is that nobody has to think about it.',
    },
    {
        title: 'Simple beats clever',
        text: 'Simplicity is the ultimate sophistication in system design. Build it clean, make it scalable, and design for the person using it.',
    },
    {
        title: 'Write it down',
        text: 'I work from a “second brain”: organised notes, mapped systems and clear architecture docs. It’s how I adapt fast and keep delivery clean.',
    },
];

const listStagger = staggerVariants(0.06);

export default function About() {
    useTitle('About', {
        path: '/about',
        description:
            'About Rahul Bharti — Software Developer at Nexteir Technologies, founder of LibSpace multi-tenant ERP, and builder of realtime and AI products.',
    });

    return (
        <div className="container page about">
            <m.aside
                className="about__card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
            >
                <div className="about__avatar" aria-hidden="true">
                    <span>RB</span>
                    {(['ui', 'api', 'data'] as const).map((id, index) => (
                        <m.i
                            key={id}
                            style={{ ...layerVar(id), transformOrigin: 'left center' }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.5, delay: 0.25 + index * 0.08, ease: EASE }}
                        />
                    ))}
                </div>
                <h1>{PROFILE.name}</h1>
                <p>
                    {PROFILE.role}
                    <br />
                    at {PROFILE.company}
                </p>
                <div className="about__links">
                    <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
                        <Icon name="download" size={16} /> Résumé
                    </a>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-button" aria-label="GitHub">
                        <Icon name="github" />
                    </a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-button" aria-label="LinkedIn">
                        <Icon name="linkedin" />
                    </a>
                    <a href={`mailto:${PROFILE.email}`} className="icon-button" aria-label="Email">
                        <Icon name="mail" />
                    </a>
                </div>
            </m.aside>

            <div className="about__main">
                <m.p
                    className="about__lede"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
                >
                    I like owning a feature from the first sketch to the production dashboard — and{' '}
                    <span className="serif">every layer in between.</span>
                </m.p>

                <m.div
                    className="prose-plain"
                    variants={staggerVariants(0.08, 0.14)}
                    initial="hidden"
                    animate="show"
                >
                    <m.p variants={riseVariants}>
                        I started on the backend — databases, APIs, data pipelines — and grew outward until I could own
                        whole products. I built <a href={PROFILE.libspace}>LibSpace</a>, a multi-tenant library ERP, on my
                        own and took it to paying institutions. Shipping real software taught me as much about product–market
                        fit, cloud costs and operational efficiency as it did about code.
                    </m.p>
                    <m.p variants={riseVariants}>
                        Today I’m a {PROFILE.role.toLowerCase()} at {PROFILE.company}, where I joined as an intern and was
                        moved to full-time within three months. Outside work I go deep on realtime video, WebRTC and AI
                        agents — usually by building a small project around whatever I’m trying to understand.
                    </m.p>
                </m.div>

                <section className="about__section">
                    <Reveal y={14}>
                        <h2>How I work</h2>
                    </Reveal>
                    <m.ol className="principles" variants={listStagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
                        {PRINCIPLES.map((principle, index) => (
                            <m.li key={principle.title} variants={riseVariants}>
                                <TiltCard
                                    intensity={6}
                                    glowColor={`var(--l-${(['ui', 'api', 'data', 'ai'] as const)[index % 4]})`}
                                    className="principle-card"
                                >
                                    <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                                    <h3>{principle.title}</h3>
                                    <p>{principle.text}</p>
                                </TiltCard>
                            </m.li>
                        ))}
                    </m.ol>
                </section>

                <section className="about__section">
                    <Reveal y={14}>
                        <h2>Right now I’m exploring</h2>
                    </Reveal>
                    <m.ul className="now-list" variants={listStagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
                        {CURRENTLY.map((item) => (
                            <m.li key={item} variants={riseVariants}>
                                {item}
                            </m.li>
                        ))}
                    </m.ul>
                </section>

                <section className="about__section">
                    <Reveal y={14}>
                        <h2>Toolbox, by layer</h2>
                    </Reveal>
                    <m.dl className="toolbox" variants={listStagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
                        {LAYERS.map((layer) => (
                            <m.div key={layer.id} style={layerVar(layer.id)} variants={riseVariants}>
                                <dt>
                                    <i className="dot" />
                                    {layer.name}
                                </dt>
                                <dd>{layer.tools.join(', ')}</dd>
                            </m.div>
                        ))}
                    </m.dl>
                </section>

                <section className="about__section">
                    <Reveal y={14}>
                        <h2>Education</h2>
                    </Reveal>
                    <m.ol className="education" variants={listStagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
                        {EDUCATION.map((item) => (
                            <m.li key={item.school} variants={riseVariants}>
                                <span className="mono">{item.period}</span>
                                <div>
                                    <h3>{item.program}</h3>
                                    <p>
                                        {item.school}
                                        {item.note && <span className="chip">{item.note}</span>}
                                    </p>
                                </div>
                            </m.li>
                        ))}
                    </m.ol>
                </section>
            </div>
        </div>
    );
}
