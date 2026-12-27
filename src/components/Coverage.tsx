import { m } from 'framer-motion';
import { LAYERS, type LayerId } from '../data/layers';
import { layerVar } from '../lib/ui';
import { EASE, VIEWPORT } from '../lib/motion';

interface CoverageProps {
    layers: LayerId[];
    /** Print the layer name under each cell. */
    labeled?: boolean;
    size?: 'sm' | 'md';
    /** Disable entrance stagger for rapidly filtered lists. */
    animate?: boolean;
}

/** Six cells, one per stack layer — filled when the work touches that layer. */
export function Coverage({ layers, labeled = false, size = 'md', animate = true }: CoverageProps) {
    const touched = new Set(layers);
    const names = LAYERS.filter((layer) => touched.has(layer.id)).map((layer) => layer.name);

    return (
        <div
            className={`coverage coverage--${size}${labeled ? ' coverage--labeled' : ''}`}
            role="img"
            aria-label={`Stack layers: ${names.join(', ')}`}
        >
            {LAYERS.map((layer, index) => {
                const isOn = touched.has(layer.id);
                if (!animate) {
                    return (
                        <span
                            key={layer.id}
                            className={isOn ? 'is-on' : undefined}
                            style={layerVar(layer.id)}
                            title={layer.name}
                        >
                            {labeled && <em>{layer.short}</em>}
                        </span>
                    );
                }

                return (
                    <m.span
                        key={layer.id}
                        className={isOn ? 'is-on' : undefined}
                        style={{ ...layerVar(layer.id), ...(labeled ? undefined : { transformOrigin: 'left center' }) }}
                        title={layer.name}
                        initial={labeled ? { opacity: 0, y: 6 } : { scaleX: 0, opacity: 0 }}
                        whileInView={labeled ? { opacity: 1, y: 0 } : { scaleX: 1, opacity: 1 }}
                        viewport={VIEWPORT}
                        transition={{
                            duration: 0.42,
                            delay: 0.08 + index * 0.055,
                            ease: EASE,
                        }}
                    >
                        {labeled && <em>{layer.short}</em>}
                    </m.span>
                );
            })}
        </div>
    );
}
