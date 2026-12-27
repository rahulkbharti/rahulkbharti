import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { TiltCard } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { DRAFTS, formatDate, POSTS } from '../../data/blog';
import { EASE, VIEWPORT, slideLeftVariants, staggerVariants } from '../../lib/motion';

export function Writing() {
    return (
        <section id="writing" className="section container">
            <SectionHead
                index="06"
                label="Writing"
                title={
                    <>
                        Notes from <span className="serif">the workbench.</span>
                    </>
                }
                lede="Long-form explanations of things I had to understand properly to build."
            />

            <div className="writing">
                <div className="writing__posts">
                    {POSTS.map((post) => (
                        <m.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 40, scale: 0.96 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={VIEWPORT}
                            transition={{ duration: 0.78, ease: EASE }}
                        >
                            <TiltCard intensity={4} glowColor="var(--l-ai)" className="post-card-tilt">
                                <Link to={`/blog/${post.slug}`} className={`post-card${post.cover ? '' : ' post-card--text'}`}>
                                    {post.cover && (
                                        <div className="post-card__cover">
                                            <img src={post.cover} alt="" loading="lazy" />
                                        </div>
                                    )}
                                    <div className="post-card__body">
                                        <p className="post-card__meta mono">
                                            {formatDate(post.date)} · {post.readMinutes} min read
                                        </p>
                                        <h3>{post.title}</h3>
                                        <p>{post.excerpt}</p>
                                        <span className="link-arrow">
                                            Read the post <Icon name="arrowRight" size={16} />
                                        </span>
                                    </div>
                                </Link>
                            </TiltCard>
                        </m.div>
                    ))}
                </div>

                <m.div
                    className="drafts"
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
                >
                    <p className="mini-title">In the drafts folder</p>
                    <m.ul
                        variants={staggerVariants(0.08, 0.14)}
                        initial="hidden"
                        whileInView="show"
                        viewport={VIEWPORT}
                    >
                        {DRAFTS.map((draft) => (
                            <m.li key={draft} variants={slideLeftVariants}>
                                <span className="chip">draft</span>
                                {draft}
                            </m.li>
                        ))}
                    </m.ul>
                </m.div>
            </div>
        </section>
    );
}
