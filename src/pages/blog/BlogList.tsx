import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { riseVariants, staggerVariants } from '../../lib/motion';
import { DRAFTS, formatDate, POSTS } from '../../data/blog';
import { useTitle } from '../../lib/ui';
import '../pages.css';

export default function BlogList() {
    useTitle('Writing', {
        path: '/blog',
        description:
            'Long-form engineering notes and tutorials by Rahul Bharti on backend architecture, multi-tenancy, video pipelines, and machine learning.',
    });
    const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

    return (
        <div className="container page">
            <m.header className="page-head" variants={staggerVariants(0.07)} initial="hidden" animate="show">
                <m.p className="eyebrow" variants={riseVariants}>
                    <span className="eyebrow__index">log</span>Writing
                </m.p>
                <m.h1 variants={riseVariants}>
                    Notes from <span className="serif">the workbench.</span>
                </m.h1>
                <m.p className="page-head__lede" variants={riseVariants}>
                    Long-form explanations of things I had to understand properly to build.
                </m.p>
            </m.header>

            <m.ul className="post-list" variants={staggerVariants(0.06, 0.12)} initial="hidden" animate="show">
                {posts.map((post) => (
                    <m.li key={post.slug} variants={riseVariants}>
                        <Link to={`/blog/${post.slug}`} className="post-row">
                            <span className="post-row__date mono">{formatDate(post.date)}</span>
                            <span className="post-row__main">
                                <span className="post-row__title">{post.title}</span>
                                <span className="post-row__excerpt">{post.excerpt}</span>
                                <span className="chips">
                                    {post.tags.map((tag) => (
                                        <span key={tag} className="chip">
                                            {tag}
                                        </span>
                                    ))}
                                </span>
                            </span>
                            <Icon name="arrowRight" className="post-row__arrow" />
                        </Link>
                    </m.li>
                ))}
                {DRAFTS.map((draft) => (
                    <m.li key={draft} className="post-row post-row--draft" variants={riseVariants}>
                        <span className="post-row__date mono">Coming soon</span>
                        <span className="post-row__main">
                            <span className="post-row__title">{draft}</span>
                        </span>
                        <span className="chip">draft</span>
                    </m.li>
                ))}
            </m.ul>
        </div>
    );
}
