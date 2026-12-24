import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const GROW = 0.7; // sekunder sirkelen bruker på å dekke skjermen
const STAY = 0.7; // sekunder synlig fane etter åpning før teksten kommer

// Ekstern lenke der en blå sirkel vokser ut fra knappen før siden åpnes i ny fane.
// Blir brukeren stående (ingen fanebytte eller blokkert vindu), ligger det en knapp på den blå flaten.
function LinkReveal({ href, name, image, className, children }) {
    const [origin, setOrigin] = useState(null); // sentrum av knappen, null = lukket
    const [blocked, setBlocked] = useState(false);
    const [stayed, setStayed] = useState(false); // fanen byttet ikke, så vis innholdet
    const reduceMotion = useReducedMotion();
    const linkRef = useRef(null);
    const panelRef = useRef(null);
    const timer = useRef(null);

    const onClick = (e) => {
        // Ctrl-, cmd- og shift-klikk skal virke som vanlig, og redusert bevegelse gir en vanlig lenke.
        if (reduceMotion || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        setBlocked(false);
        setStayed(false);
        setOrigin({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            // Den tette delen av masken (86 %) skal dekke hele skjermen.
            r: Math.hypot(window.innerWidth, window.innerHeight) / 0.86,
        });
        timer.current = setTimeout(() => {
            const tab = window.open(href, '_blank');
            if (!tab) {
                setBlocked(true);
                setStayed(true);
                return;
            }
            tab.opener = null;
            // Ved automatisk fanebytte er siden skjult her, og flaten forblir helt blå.
            timer.current = setTimeout(() => {
                if (document.visibilityState === 'visible') setStayed(true);
            }, STAY * 1000);
        }, GROW * 1000);
    };

    const close = () => {
        clearTimeout(timer.current);
        setOrigin(null);
    };

    useEffect(() => () => clearTimeout(timer.current), []);

    const open = origin !== null;
    useEffect(() => {
        if (!open) return;
        const opener = linkRef.current;
        let left = false;
        // Når brukeren kommer tilbake til fanen, trekker sirkelen seg sammen igjen.
        const onVisibility = () => {
            if (document.visibilityState === 'hidden') left = true;
            else if (left) close();
        };
        const onKey = (e) => {
            if (e.key === 'Escape') close();
            if (e.key !== 'Tab') return;
            // Hold fokus på de to kontrollene i dialogen.
            e.preventDefault();
            const items = [...panelRef.current.querySelectorAll('a, button')];
            if (!items.length) return setStayed(true);
            const next = items.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1);
            items[(next + items.length) % items.length].focus();
        };
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        panelRef.current?.focus();
        return () => {
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
            opener?.focus({ preventScroll: true });
        };
    }, [open]);

    // Samme myke kant som ved temabytte (se index.css).
    const mask = origin && `radial-gradient(circle at ${origin.x}px ${origin.y}px, #000 calc(var(--r) * 0.86), rgb(0 0 0 / 0.84) calc(var(--r) * 0.895), rgb(0 0 0 / 0.5) calc(var(--r) * 0.93), rgb(0 0 0 / 0.16) calc(var(--r) * 0.965), transparent var(--r))`;

    return (
        <>
            <a ref={linkRef} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
                {children}
            </a>
            {createPortal(
                <AnimatePresence>
                    {open && (
                        <motion.div
                            ref={panelRef}
                            tabIndex={-1}
                            role="dialog"
                            aria-modal="true"
                            aria-label={`${name} åpnes i ny fane`}
                            initial={{ '--r': '0px' }}
                            animate={{ '--r': `${origin.r}px` }}
                            exit={{ '--r': '0px' }}
                            transition={{ duration: GROW, ease: [0.4, 0, 0.6, 0.6] }}
                            style={{ maskImage: mask, WebkitMaskImage: mask }}
                            className="fixed inset-0 z-[10000] flex items-center justify-center bg-primary text-primary-foreground p-6 text-center outline-none"
                        >
                            {stayed && (
                                <motion.div
                                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                                    className="flex flex-col items-center gap-4"
                                >
                                    {image && <img src={image} alt="" className="w-28 h-28 rounded-full object-cover ring-4 ring-white/40" />}
                                    <p aria-live="polite" className="text-2xl md:text-3xl font-bold font-heading">
                                        {blocked ? `Trykk for å åpne ${name}` : `${name} åpnes i ny fane`}
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-3 mt-2">
                                        <a href={href} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white text-blue-700 font-medium focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60">
                                            Åpne {name}
                                        </a>
                                        <button type="button" onClick={close} className="px-5 py-2.5 rounded-full border border-white font-medium hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60">
                                            Tilbake til siden
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}

export default LinkReveal;
