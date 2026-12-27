import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';
import { Icon } from '../../components/Icon';
import { Magnetic } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { PROFILE } from '../../data/profile';
import { EASE, SPRING_BOUNCY, VIEWPORT, slideLeftVariants, staggerVariants } from '../../lib/motion';
import { copyEmail } from '../../lib/ui';

const TOPICS = [
    { id: 'full-time', label: 'Full-time role' },
    { id: 'freelance', label: 'Freelance project' },
    { id: 'collab', label: 'Collaboration' },
    { id: 'hello', label: 'Just saying hi' },
] as const;

type Topic = (typeof TOPICS)[number]['id'];

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Live JSON preview of the "request" — empty fields show their placeholder, dimmed. */
function payloadHtml(fields: { key: string; value: string; placeholder: string }[]) {
    const rows = fields.map(({ key, value, placeholder }, index) => {
        const text = value.trim() ? JSON.stringify(value.trim()) : `"${placeholder}"`;
        const valueClass = value.trim() ? 'tok-str' : 'tok-com';
        const comma = index < fields.length - 1 ? ',' : '';
        return `  <span class="tok-prop">"${key}"</span>: <span class="${valueClass}">${escapeHtml(text)}</span>${comma}`;
    });
    return ['{', ...rows, '}'].join('\n');
}

export function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [topic, setTopic] = useState<Topic>('full-time');
    const [message, setMessage] = useState('');
    const [sent, setSent] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: formRef,
        offset: ['start end', 'center center'],
    });
    const formRotateX = useTransform(scrollYProgress, [0, 1], [11, 0]);
    const formScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
    const formY = useTransform(scrollYProgress, [0, 1], [48, 0]);

    const topicLabel = TOPICS.find((item) => item.id === topic)?.label ?? '';

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        const subject = `[${topicLabel}] from ${name.trim()}`;
        const body = `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <section id="contact" className="section container">
            <SectionHead
                index="07"
                label="Contact"
                title={
                    <>
                        Let’s build <span className="serif">something.</span>
                    </>
                }
            />

            <div className="contact">
                <m.div
                    className="contact__intro"
                    variants={staggerVariants(0.1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                >
                    <m.p className="contact__lede" variants={slideLeftVariants}>
                        Hiring for a full stack role, or have a product that needs building end to end? Send a request — I
                        usually reply within 24–48 hours.
                    </m.p>

                    <m.ul className="contact__channels" variants={staggerVariants(0.08, 0.1)}>
                        <m.li variants={slideLeftVariants}>
                            <span className="mini-title">Email</span>
                            <span className="contact__row">
                                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                                <m.button
                                    type="button"
                                    className="icon-button icon-button--sm"
                                    onClick={copyEmail}
                                    aria-label="Copy email address"
                                    whileTap={{ scale: 0.88 }}
                                >
                                    <Icon name="copy" size={16} />
                                </m.button>
                            </span>
                        </m.li>
                        <m.li variants={slideLeftVariants}>
                            <span className="mini-title">LinkedIn</span>
                            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                                in/rahul-kbharti <Icon name="arrowUpRight" size={14} />
                            </a>
                        </m.li>
                        <m.li variants={slideLeftVariants}>
                            <span className="mini-title">GitHub</span>
                            <a href={PROFILE.github} target="_blank" rel="noreferrer">
                                @rahulkbharti <Icon name="arrowUpRight" size={14} />
                            </a>
                        </m.li>
                    </m.ul>
                </m.div>

                <m.form
                    ref={formRef}
                    className="request"
                    onSubmit={onSubmit}
                    style={{
                        rotateX: reducedMotion ? 0 : formRotateX,
                        scale: reducedMotion ? 1 : formScale,
                        y: reducedMotion ? 0 : formY,
                        transformPerspective: 1100,
                    }}
                >
                    <div className="request__bar">
                        <span className="request__method">POST</span>
                        <span className="request__path mono">/v1/hire/rahul</span>
                    </div>

                    <div className="request__grid">
                        <div className="request__fields">
                            <div className="field-row">
                                <label className="field">
                                    <span>Name</span>
                                    <input value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" placeholder="Ada Lovelace" />
                                </label>
                                <label className="field">
                                    <span>Email</span>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        required
                                        autoComplete="email"
                                        placeholder="ada@company.com"
                                    />
                                </label>
                            </div>

                            <fieldset className="field">
                                <legend>What’s this about?</legend>
                                <div className="topic-group">
                                    {TOPICS.map((item) => {
                                        const selected = topic === item.id;
                                        return (
                                            <label key={item.id} className={`topic${selected ? ' is-selected' : ''}`}>
                                                <input type="radio" name="topic" value={item.id} checked={selected} onChange={() => setTopic(item.id)} />
                                                <span className="topic__control">
                                                    {selected && (
                                                        <m.span
                                                            layoutId="contact-topic-pill"
                                                            className="topic__pill"
                                                            transition={SPRING_BOUNCY}
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <span className="topic__label">{item.label}</span>
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            <label className="field">
                                <span>Message</span>
                                <textarea
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                    required
                                    rows={5}
                                    placeholder="What are you building, and where could I help?"
                                />
                            </label>
                        </div>

                        <pre
                            className="request__payload"
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{
                                __html: payloadHtml([
                                    { key: 'name', value: name, placeholder: 'your name' },
                                    { key: 'email', value: email, placeholder: 'you@company.com' },
                                    { key: 'topic', value: topic, placeholder: '' },
                                    { key: 'message', value: message, placeholder: '…' },
                                ]),
                            }}
                        />
                    </div>

                    <div className="request__foot">
                        <span className="mono request__header">Content-Type: application/json</span>
                        <Magnetic>
                            <button type="submit" className="btn btn--primary">
                                Send request <Icon name="arrowRight" />
                            </button>
                        </Magnetic>
                    </div>

                    <AnimatePresence initial={false}>
                        {sent && (
                            <m.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.28, ease: EASE }}
                                style={{ overflow: 'hidden' }}
                            >
                                <p className="request__response" role="status">
                                    <span className="request__status mono">202 Accepted</span>
                                    Your email app should open with the message filled in. Nothing happened?{' '}
                                    <button type="button" className="link-button" onClick={copyEmail}>
                                        Copy my email instead
                                    </button>
                                </p>
                            </m.div>
                        )}
                    </AnimatePresence>
                </m.form>
            </div>
        </section>
    );
}
