import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';
import { onToast } from '../lib/ui';
import { Icon } from './Icon';
import { SPRING_SNAPPY } from '../lib/motion';

export function Toaster() {
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        let timer: number | undefined;
        const off = onToast((next) => {
            setMessage(next);
            window.clearTimeout(timer);
            timer = window.setTimeout(() => setMessage(null), 2400);
        });
        return () => {
            off();
            window.clearTimeout(timer);
        };
    }, []);

    // The live region stays mounted so screen readers announce each message.
    return (
        <div className="toast-viewport" role="status" aria-live="polite">
            <AnimatePresence>
                {message && (
                    <m.div
                        key={message}
                        className="toast"
                        initial={{ opacity: 0, y: 24, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.96 }}
                        transition={SPRING_SNAPPY}
                    >
                        <Icon name="check" size={16} />
                        {message}
                    </m.div>
                )}
            </AnimatePresence>
        </div>
    );
}
