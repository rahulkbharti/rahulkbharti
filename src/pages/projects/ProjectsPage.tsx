import { AnimatePresence, m } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Coverage } from '../../components/Coverage';
import { Icon } from '../../components/Icon';
import { EASE, SPRING_SNAPPY, riseVariants, staggerVariants } from '../../lib/motion';
import { LAYERS, type LayerId } from '../../data/layers';
import { PROJECTS } from '../../data/projects';
import { layerVar, useTitle } from '../../lib/ui';
import '../pages.css';

const isLayer = (value: string | null): value is LayerId => LAYERS.some((layer) => layer.id === value);

const headVariants = staggerVariants(0.07);

export default function ProjectsPage() {
    useTitle('Projects', {
        path: '/projects',
        description: `All ${PROJECTS.length} full-stack, backend, realtime video, and AI projects by Rahul Bharti — mapped across UI, API, Data, Realtime, AI, and Infra.`,
    });
    const [params, setParams] = useSearchParams();
    const raw = params.get('layer');
    const filter = isLayer(raw) ? raw : null;
    const visible = filter ? PROJECTS.filter((project) => project.layers.includes(filter)) : PROJECTS;

    const setFilter = (layer: LayerId | null) => setParams(layer ? { layer } : {}, { replace: true });

    return (
        <div className="container page">
            <m.header className="page-head" variants={headVariants} initial="hidden" animate="show">
                <m.p className="eyebrow" variants={riseVariants}>
                    <span className="eyebrow__index">idx</span>Every project
                </m.p>
                <m.h1 variants={riseVariants}>
                    The index <span className="page-head__count mono">{PROJECTS.length}</span>
                </m.h1>
                <m.p className="page-head__lede" variants={riseVariants}>
                    Every repo I’ve documented, mapped to the layers of the stack it touches. Filter by layer to see where
                    I’ve done the work.
                </m.p>
            </m.header>

            <div className="filter-bar" role="group" aria-label="Filter by layer">
                <button type="button" className="filter" aria-pressed={!filter} onClick={() => setFilter(null)}>
                    {!filter && (
                        <m.span layoutId="projects-filter-pill" className="filter__pill" transition={SPRING_SNAPPY} aria-hidden="true" />
                    )}
                    <span className="filter__content">
                        All <span className="filter__count">{PROJECTS.length}</span>
                    </span>
                </button>
                {LAYERS.map((layer) => {
                    const active = filter === layer.id;
                    return (
                        <button
                            key={layer.id}
                            type="button"
                            className="filter"
                            style={layerVar(layer.id)}
                            aria-pressed={active}
                            onClick={() => setFilter(active ? null : layer.id)}
                        >
                            {active && (
                                <m.span layoutId="projects-filter-pill" className="filter__pill" transition={SPRING_SNAPPY} aria-hidden="true" />
                            )}
                            <span className="filter__content">
                                <i className="dot" />
                                {layer.short}
                                <span className="filter__count">{PROJECTS.filter((project) => project.layers.includes(layer.id)).length}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="index-head" aria-hidden="true">
                <span>#</span>
                <span>Project</span>
                <span>Type</span>
                <span>Layers</span>
                <span />
            </div>

            <ul className="index-list" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((project, index) => (
                        <m.li
                            key={project.slug}
                            layout="position"
                            className="index-row"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{
                                layout: SPRING_SNAPPY,
                                opacity: { duration: 0.22, ease: EASE },
                                y: { duration: 0.3, ease: EASE },
                            }}
                        >
                            <span className="index-row__num mono">{String(index + 1).padStart(2, '0')}</span>
                            <div className="index-row__main">
                                <Link to={`/projects/${project.slug}`} className="index-row__title mono">
                                    {project.title}
                                </Link>
                                <p>{project.overview}</p>
                            </div>
                            <span className="index-row__kind">{project.kind}</span>
                            <Coverage layers={project.layers} size="sm" animate={false} />
                            <div className="index-row__links">
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="icon-button icon-button--sm" aria-label={`${project.title} live site`}>
                                        <Icon name="arrowUpRight" size={16} />
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="icon-button icon-button--sm" aria-label={`${project.title} on GitHub`}>
                                        <Icon name="github" size={15} />
                                    </a>
                                )}
                            </div>
                        </m.li>
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    );
}
