import { m } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { BrowserFrame } from '../../components/BrowserFrame';
import { Coverage } from '../../components/Coverage';
import { Icon } from '../../components/Icon';
import { ClipReveal, Reveal, TiltCard } from '../../components/Motion';
import { EASE, VIEWPORT, popVariants, riseVariants, staggerVariants } from '../../lib/motion';
import { getProject, PROJECTS } from '../../data/projects';
import { useTitle } from '../../lib/ui';
import NotFound from '../NotFound';
import '../pages.css';

export default function ProjectDetail() {
    const { slug = '' } = useParams();
    const project = getProject(slug);
    useTitle(project?.title ?? 'Not found', {
        path: project ? `/projects/${project.slug}` : `/projects/${slug}`,
        description: project?.overview,
        type: project ? 'article' : 'website',
        image: project?.images?.[0],
        robots: project ? 'index, follow' : 'noindex, follow',
    });

    if (!project) return <NotFound />;

    const index = PROJECTS.indexOf(project);
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const paired = project.pairedWith ? getProject(project.pairedWith) : undefined;
    const steps = project.architecture.split('->').map((step) => step.trim());

    return (
        <article className="container page case">
            <m.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                <Link to="/projects" className="back-link">
                    <Icon name="arrowLeft" size={16} /> All projects
                </Link>
            </m.div>

            <m.header className="case__head" variants={staggerVariants(0.07)} initial="hidden" animate="show">
                <m.p className="eyebrow" variants={riseVariants}>
                    <span className="eyebrow__index">{String(index + 1).padStart(2, '0')}</span>
                    {project.kind}
                </m.p>
                <m.h1 className="case__title mono" variants={riseVariants}>
                    {project.title}
                </m.h1>
                <m.p className="page-head__lede" variants={riseVariants}>
                    {project.overview}
                </m.p>
                <m.div className="case__actions" variants={riseVariants}>
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
                            Live site <Icon name="arrowUpRight" />
                        </a>
                    )}
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn">
                            <Icon name="github" /> Source
                        </a>
                    )}
                </m.div>
            </m.header>

            {project.images && project.images.length > 0 && (
                <ClipReveal className="case__gallery" delay={0.12}>
                    <TiltCard intensity={3} glowColor={`var(--l-${project.layers[0] ?? 'ui'})`} className="product__tilt">
                        <BrowserFrame key={project.slug} images={project.images} alt={project.title} url={project.liveUrl} large />
                    </TiltCard>
                </ClipReveal>
            )}

            <div className="case__grid">
                <aside className="case__aside">
                    <Reveal y={16}>
                        <p className="mini-title">Layers</p>
                        <Coverage layers={project.layers} labeled />
                    </Reveal>
                    <Reveal y={16} delay={0.06}>
                        <p className="mini-title">Stack</p>
                        <ul className="chips">
                            {project.stack.map((tech) => (
                                <li key={tech} className="chip">
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    {paired && (
                        <Reveal y={16} delay={0.12}>
                            <p className="mini-title">The other half</p>
                            <Link to={`/projects/${paired.slug}`} className="paired">
                                <span className="mono">{paired.title}</span>
                                <span>{paired.kind}</span>
                                <Icon name="arrowRight" size={16} />
                            </Link>
                        </Reveal>
                    )}
                </aside>

                <div className="case__story">
                    <Reveal y={18}>
                        <section>
                            <h2>The problem</h2>
                            <p>{project.problem}</p>
                        </section>
                    </Reveal>
                    <Reveal y={18} delay={0.04}>
                        <section>
                            <h2>The solution</h2>
                            <p>{project.solution}</p>
                        </section>
                    </Reveal>
                    <section>
                        <Reveal y={14}>
                            <h2>Architecture</h2>
                        </Reveal>
                        <m.ol
                            className="flow"
                            variants={staggerVariants(0.1, 0.08)}
                            initial="hidden"
                            whileInView="show"
                            viewport={VIEWPORT}
                        >
                            {steps.map((step, i) => (
                                <m.li key={`${step}-${i}`} variants={popVariants}>
                                    <span className="flow__num mono">{i + 1}</span>
                                    {step}
                                </m.li>
                            ))}
                        </m.ol>
                    </section>
                    <Reveal y={18}>
                        <section>
                            <h2>What I learned</h2>
                            <p>{project.learnings}</p>
                        </section>
                    </Reveal>
                </div>
            </div>

            <Reveal y={16}>
                <nav className="pager" aria-label="More projects">
                    <Link to={`/projects/${prev.slug}`} className="pager__link">
                        <span className="mini-title">
                            <Icon name="arrowLeft" size={14} /> Previous
                        </span>
                        <span className="mono">{prev.title}</span>
                    </Link>
                    <Link to={`/projects/${next.slug}`} className="pager__link pager__link--next">
                        <span className="mini-title">
                            Next <Icon name="arrowRight" size={14} />
                        </span>
                        <span className="mono">{next.title}</span>
                    </Link>
                </nav>
            </Reveal>
        </article>
    );
}
