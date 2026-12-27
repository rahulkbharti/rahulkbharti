import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState, type Dispatch, type KeyboardEvent, type SetStateAction } from 'react';
import { Link } from 'react-router-dom';
import { CodeWindow } from '../../components/CodeWindow';
import { Icon } from '../../components/Icon';
import { SectionHead } from '../../components/SectionHead';
import { LAYERS, LAYER_BY_ID, type LayerId } from '../../data/layers';
import { PROJECTS } from '../../data/projects';
import { EASE, SPRING_BOUNCY, SPRING_SNAPPY, SPRING_SOFT, VIEWPORT, popVariants, staggerVariants } from '../../lib/motion';
import { layerVar } from '../../lib/ui';

const TRACE_STEP_MS = 3600;
const ARROW_DELTA: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
const chipsStagger = staggerVariants(0.04, 0.14);

interface StackExplorerProps {
    active: LayerId;
    onChange: Dispatch<SetStateAction<LayerId>>;
}

export function StackExplorer({ active, onChange }: StackExplorerProps) {
    const [tracing, setTracing] = useState(false);
    const layer = LAYER_BY_ID[active];
    const activeIndex = LAYERS.findIndex((item) => item.id === active);
    const shippedIn = PROJECTS.filter((project) => project.layers.includes(active));
    const pipeProgress = LAYERS.length > 1 ? activeIndex / (LAYERS.length - 1) : 1;

    // While tracing, walk the request through each layer in turn.
    useEffect(() => {
        if (!tracing) return;
        const timer = window.setInterval(() => {
            onChange((current) => {
                const next = LAYERS.findIndex((item) => item.id === current) + 1;
                return LAYERS[next % LAYERS.length].id;
            });
        }, TRACE_STEP_MS);
        return () => window.clearInterval(timer);
    }, [tracing, onChange]);

    const select = (id: LayerId) => {
        setTracing(false);
        onChange(id);
    };

    const startTrace = () => {
        if (tracing) {
            setTracing(false);
            return;
        }
        onChange(LAYERS[0].id);
        setTracing(true);
    };

    const onKeyDown = (event: KeyboardEvent) => {
        const delta = ARROW_DELTA[event.key];
        if (!delta) return;
        event.preventDefault();
        const next = LAYERS[(activeIndex + delta + LAYERS.length) % LAYERS.length];
        select(next.id);
        document.getElementById(`layer-tab-${next.id}`)?.focus();
    };

    return (
        <section id="stack" className="section stack">
            <div className="container">
                <SectionHead
                    index="02"
                    label="The stack"
                    title={
                        <>
                            One feature, <span className="serif">every layer.</span>
                        </>
                    }
                    lede="Full stack isn’t a wall of logos. Here’s a seat-booking flow — the kind LibSpace handles every day — traced from the tap to the container, with the code I’d write at each step."
                />

                <m.div
                    className="explorer"
                    style={layerVar(active)}
                    initial={{ opacity: 0, y: 40, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.8, ease: EASE }}
                >
                    <div className="explorer__rail">
                        <div className="explorer__tabs" role="tablist" aria-label="Stack layers" aria-orientation="vertical" onKeyDown={onKeyDown}>
                            <m.span
                                className="explorer__pipe-fill"
                                aria-hidden="true"
                                style={{ transformOrigin: 'top center' }}
                                initial={false}
                                animate={{ scaleY: pipeProgress }}
                                transition={SPRING_SOFT}
                            />
                            <m.span
                                className="explorer__pipe-dot"
                                aria-hidden="true"
                                initial={false}
                                animate={{ top: `calc(24px + (100% - 48px) * ${pipeProgress})` }}
                                transition={SPRING_BOUNCY}
                            />
                            {LAYERS.map((item, index) => {
                                const selected = item.id === active;
                                return (
                                    <m.button
                                        key={item.id}
                                        id={`layer-tab-${item.id}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={selected}
                                        aria-controls="layer-panel"
                                        tabIndex={selected ? 0 : -1}
                                        className={`explorer__tab${index < activeIndex ? ' is-done' : ''}`}
                                        style={layerVar(item.id)}
                                        onClick={() => select(item.id)}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        {selected && (
                                            <m.span
                                                layoutId="stack-active-tab"
                                                className="explorer__tab-bg"
                                                transition={SPRING_BOUNCY}
                                                aria-hidden="true"
                                            />
                                        )}
                                        <span className="explorer__tab-index mono">{String(index + 1).padStart(2, '0')}</span>
                                        <span className="explorer__tab-name">{item.name}</span>
                                        <span className="explorer__tab-tools">{item.tools.slice(0, 3).join(' · ')}</span>
                                        {tracing && selected && (
                                            <m.span
                                                key={active}
                                                className="explorer__tab-timer"
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ duration: TRACE_STEP_MS / 1000, ease: 'linear' }}
                                            />
                                        )}
                                    </m.button>
                                );
                            })}
                        </div>

                        <m.button
                            type="button"
                            className="btn btn--sm explorer__trace"
                            onClick={startTrace}
                            aria-pressed={tracing}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.94 }}
                            transition={SPRING_SNAPPY}
                        >
                            <Icon name={tracing ? 'pause' : 'play'} size={15} />
                            {tracing ? 'Pause trace' : 'Trace the request'}
                        </m.button>
                    </div>

                    <div id="layer-panel" className="explorer__panel" role="tabpanel" aria-labelledby={`layer-tab-${active}`}>
                        <AnimatePresence mode="wait" initial={false}>
                            <m.div
                                key={active}
                                className="explorer__stage"
                                initial={{ opacity: 0, x: 28, filter: 'blur(6px)' }}
                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                                transition={{ duration: 0.34, ease: EASE }}
                            >
                                <p className="explorer__step">
                                    <span className="chip chip--layer">
                                        <i className="dot" /> {layer.short}
                                    </span>
                                    {layer.step}
                                </p>

                                <m.div
                                    className="explorer__code"
                                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.05, ease: EASE }}
                                >
                                    <CodeWindow file={layer.file} code={layer.code} lang={layer.lang} aside={`${activeIndex + 1} / ${LAYERS.length}`} />
                                </m.div>

                                <div className="explorer__meta">
                                    <div>
                                        <p className="mini-title">What I do here</p>
                                        <p>{layer.role}</p>
                                    </div>
                                    <div>
                                        <p className="mini-title">Tools</p>
                                        <m.ul className="chips" variants={chipsStagger} initial="hidden" animate="show">
                                            {layer.tools.map((tool) => (
                                                <m.li key={tool} className="chip" variants={popVariants}>
                                                    {tool}
                                                </m.li>
                                            ))}
                                        </m.ul>
                                    </div>
                                    <div>
                                        <p className="mini-title">Shipped in</p>
                                        <m.ul className="chips" variants={chipsStagger} initial="hidden" animate="show">
                                            {shippedIn.map((project) => (
                                                <m.li key={project.slug} variants={popVariants}>
                                                    <Link to={`/projects/${project.slug}`} className="chip chip--link">
                                                        {project.title}
                                                    </Link>
                                                </m.li>
                                            ))}
                                        </m.ul>
                                    </div>
                                </div>
                            </m.div>
                        </AnimatePresence>
                    </div>
                </m.div>
            </div>
        </section>
    );
}
