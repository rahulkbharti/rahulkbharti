import { m } from 'framer-motion';
import { Coverage } from '../../components/Coverage';
import { TiltCard } from '../../components/Motion';
import { SectionHead } from '../../components/SectionHead';
import { SERVICES } from '../../data/services';
import { EASE, VIEWPORT, staggerVariants } from '../../lib/motion';

const gridVariants = staggerVariants(0.085);

const deckCard = {
    hidden: { opacity: 0, y: 52, rotateX: 14, scale: 0.92 },
    show: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transition: { duration: 0.78, ease: EASE },
    },
};

export function Services() {
    return (
        <section id="services" className="section container">
            <SectionHead
                index="05"
                label="Services"
                title={
                    <>
                        What I can build <span className="serif">for you.</span>
                    </>
                }
                lede="Open to full-time roles and focused freelance work. These are the places I add the most value — and the layers each one touches."
            />

            <m.ul
                className="services"
                variants={gridVariants}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
            >
                {SERVICES.map((service, index) => (
                    <m.li
                        key={service.title}
                        variants={deckCard}
                        style={{ transformPerspective: 1000 }}
                    >
                        <TiltCard
                            intensity={7}
                            glowColor={`var(--l-${service.layers[0] ?? 'ui'})`}
                            className="service"
                        >
                            <span className="service__index mono">{String(index + 1).padStart(2, '0')}</span>
                            <h3>{service.title}</h3>
                            <p>{service.detail}</p>
                            <Coverage layers={service.layers} size="sm" />
                        </TiltCard>
                    </m.li>
                ))}
            </m.ul>
        </section>
    );
}
