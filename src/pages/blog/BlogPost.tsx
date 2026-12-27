import { m } from 'framer-motion';
import type { ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Reveal } from '../../components/Motion';
import { EASE, riseVariants, staggerVariants } from '../../lib/motion';
import { formatDate, POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { useTitle } from '../../lib/ui';
import NotFound from '../NotFound';
import Backpropagation from './posts/Backpropagation';
import LibSpacePost from './posts/LibSpace';
import '../pages.css';

const BODIES: Record<string, ComponentType> = {
    'building-libspace-solo': LibSpacePost,
    'neural-network-backpropagation': Backpropagation,
};

export default function BlogPost() {
    const { slug = '' } = useParams();
    const post = POSTS.find((item) => item.slug === slug);
    const Body = BODIES[slug];
    useTitle(post?.title ?? 'Not found', {
        path: post ? `/blog/${post.slug}` : `/blog/${slug}`,
        description: post?.excerpt,
        type: post ? 'article' : 'website',
        image: post?.cover,
        robots: post ? 'index, follow' : 'noindex, follow',
    });

    if (!post || !Body) return <NotFound />;

    return (
        <article className="container page post">
            <m.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                <Link to="/blog" className="back-link">
                    <Icon name="arrowLeft" size={16} /> All writing
                </Link>
            </m.div>

            <m.header className="post__head" variants={staggerVariants(0.07)} initial="hidden" animate="show">
                <m.p className="post__meta mono" variants={riseVariants}>
                    {formatDate(post.date)} · {post.readMinutes} min read
                </m.p>
                <m.h1 variants={riseVariants}>{post.title}</m.h1>
                <m.ul className="chips" variants={riseVariants}>
                    {post.tags.map((tag) => (
                        <li key={tag} className="chip">
                            {tag}
                        </li>
                    ))}
                </m.ul>
            </m.header>

            {post.cover && (
                <m.img
                    className="post__cover"
                    src={post.cover}
                    alt=""
                    initial={{ opacity: 0, y: 20, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
                />
            )}

            <Body />

            <Reveal y={18}>
                <footer className="post__foot">
                    <p>Questions, corrections or a better explanation? I’d like to hear it.</p>
                    <div className="post__foot-actions">
                        <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`} className="btn btn--sm">
                            <Icon name="mail" size={16} /> Email me
                        </a>
                        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn--sm">
                            <Icon name="linkedin" size={15} /> Discuss on LinkedIn
                        </a>
                    </div>
                </footer>
            </Reveal>
        </article>
    );
}
