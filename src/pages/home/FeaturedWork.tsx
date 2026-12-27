import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BrowserFrame } from '../../components/BrowserFrame';
import { Coverage } from '../../components/Coverage';
import { Icon } from '../../components/Icon';
import { ClipReveal, Magnetic, Reveal, TiltCard } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { LAYERS } from '../../data/layers';
import { getProject, PRODUCTS, PROJECTS, type Product, type Project } from '../../data/projects';
import { EASE, VIEWPORT, popVariants, staggerVariants } from '../../lib/motion';
import { useMediaQuery } from '../../lib/ui';

const repoLabel = (project: Project, total: number) => {
    if (total === 1) return 'Source';
    return project.kind === 'Frontend' ? 'Frontend repo' : 'Backend repo';
};

const bodyVariants = staggerVariants(0.08, 0.08);
const chipListVariants = staggerVariants(0.035, 0.06);

function ProductCard({ product, index }: { product: Product; index: number }) {
    const cardRef = useRef<HTMLElement>(null);
    const reducedMotion = useReducedMotion();
    const wide = useMediaQuery('(min-width: 901px)');
    const scrub = wide && !reducedMotion;
    const even = index % 2 === 1;

    // Continuous scroll-scrubbed 3D unfold as the product glides through the viewport.
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ['start end', 'end start'],
    });
    const mediaY = useTransform(scrollYProgress, [0, 0.5, 1], [68, 0, -48]);
    const mediaRotateX = useTransform(scrollYProgress, [0, 0.42, 1], [15, 0, -6]);
    const mediaScale = useTransform(scrollYProgress, [0, 0.42, 1], [0.9, 1, 0.96]);

    const slideFromX = even ? -48 : 48;
    const bodyItem = {
        hidden: { opacity: 0, x: reducedMotion ? 0 : slideFromX, y: 14 },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.72, ease: EASE } },
    };

    const repos = product.slugs.map(getProject).filter((project): project is Project => project !== undefined);
    const [primary] = repos;
    if (!primary) return null;

    const layers = LAYERS.map((layer) => layer.id).filter((id) => repos.some((repo) => repo.layers.includes(id)));
    const stack = [...new Set(repos.flatMap((repo) => repo.stack))].slice(0, 9);
    const images = primary.images ?? [];
    const glowColor = `var(--l-${layers[0] ?? 'ui'})`;

    return (
        <article ref={cardRef} className="product">
            <m.div
                className="product__media"
                style={{
                    y: scrub ? mediaY : 0,
                    rotateX: scrub ? mediaRotateX : 0,
                    scale: scrub ? mediaScale : 1,
                    transformPerspective: 1100,
                }}
            >
                <ClipReveal>
                    <TiltCard intensity={4.5} glowColor={glowColor} className="product__tilt">
                        <BrowserFrame images={images} alt={product.name} url={primary.liveUrl} />
                    </TiltCard>
                </ClipReveal>
            </m.div>

            <m.div
                className="product__body"
                variants={bodyVariants}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
            >
                <m.p className="product__index mono" variants={bodyItem}>
                    {String(index + 1).padStart(2, '0')} <span>/</span> {product.tagline}
                </m.p>
                <m.h3 className="product__name" variants={bodyItem}>
                    {product.name}
                </m.h3>
                <m.p className="product__summary" variants={bodyItem}>
                    {product.summary}
                </m.p>

                <m.div className="product__coverage" variants={bodyItem}>
                    <Coverage layers={layers} labeled />
                </m.div>

                <m.ul className="chips" aria-label="Tech stack" variants={chipListVariants}>
                    {stack.map((tech) => (
                        <m.li key={tech} className="chip" variants={popVariants}>
                            {tech}
                        </m.li>
                    ))}
                </m.ul>

                <m.div className="product__links" variants={bodyItem}>
                    <Magnetic>
                        <Link to={`/projects/${primary.slug}`} className="btn btn--primary btn--sm">
                            Case study <Icon name="arrowRight" size={16} />
                        </Link>
                    </Magnetic>
                    {primary.liveUrl && (
                        <a href={primary.liveUrl} target="_blank" rel="noreferrer" className="btn btn--sm">
                            Live <Icon name="arrowUpRight" size={16} />
                        </a>
                    )}
                    {repos.map(
                        (repo) =>
                            repo.githubUrl && (
                                <a key={repo.slug} href={repo.githubUrl} target="_blank" rel="noreferrer" className="btn btn--sm btn--ghost">
                                    <Icon name="github" size={15} /> {repoLabel(repo, repos.length)}
                                </a>
                            ),
                    )}
                </m.div>
            </m.div>
        </article>
    );
}

export function FeaturedWork() {
    return (
        <section id="work" className="section container">
            <SectionHead
                index="01"
                label="Selected work"
                title={
                    <>
                        Products, <span className="serif">not just repos.</span>
                    </>
                }
                lede="Each one is a whole product — interface, API, data and deployment — designed and built by me. The bar under each shows which layers of the stack it covers."
            />

            <div className="products">
                {PRODUCTS.map((product, index) => (
                    <ProductCard key={product.name} product={product} index={index} />
                ))}
            </div>

            <Reveal className="section-foot" y={28}>
                <Magnetic>
                    <Link to="/projects" className="btn">
                        All {PROJECTS.length} projects <Icon name="arrowRight" />
                    </Link>
                </Magnetic>
            </Reveal>
        </section>
    );
}
