import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useBackToClose } from '../hooks/useOverlay';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const MAX_TILT = 14; // grader

// Portrett som åpnes i fullskjerm, der bildet vipper etter pekeren med et lysskjær (som et samlekort).
// Med `to` blir navn og tittel en lenke. `shape` og `size` styrer bildet som åpner kortet.
function PortraitCard({ src, alt, name, title, to, shared, shape = "rounded-full", size = "w-40 h-40 md:w-56 md:h-56 shadow-lg ring-4 ring-primary/30", glimmer = false }) {
    const [open, setOpen] = useState(false);
    const reduceMotion = useReducedMotion();
    const openerRef = useRef(null);
    const closeRef = useRef(null);
    const linkRef = useRef(null);
    useBackToClose(open, () => setOpen(false));

    // Pekerens posisjon på kortet, fra 0 til 1. Midten er 0,5.
    const x = useMotionValue(0.5);
    const y = useMotionValue(0.5);
    const spring = { stiffness: 200, damping: 20 };
    const rotateX = useSpring(useTransform(y, [0, 1], [MAX_TILT, -MAX_TILT]), spring);
    const rotateY = useSpring(useTransform(x, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
    const glareX = useTransform(x, [0, 1], [0, 100]);
    const glareY = useTransform(y, [0, 1], [0, 100]);
    const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.35), transparent 55%)`;

    const move = (e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1));
        y.set(Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1));
    };
    const reset = () => {
        x.set(0.5);
        y.set(0.5);
    };

    // Lukk med Escape, hold fokus i modalen og lås scrolling mens den er åpen.
    useEffect(() => {
        if (!open) return;
        const opener = openerRef.current;
        const onKey = (e) => {
            if (e.key === "Escape") setOpen(false);
            if (e.key !== "Tab") return;
            // Hold fokus i dialogen: veksle mellom lukkeknappen og lenken, hvis den finnes.
            e.preventDefault();
            const next = document.activeElement === closeRef.current ? linkRef.current : closeRef.current;
            (next || closeRef.current).focus();
        };
        window.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            opener?.focus({ preventScroll: true });
        };
    }, [open]);

    return (
        <>
            <button
                ref={openerRef}
                data-shared={shared}
                type="button"
                onClick={() => { reset(); setOpen(true); }}
                aria-label="Vis portrettet i fullskjerm"
                className={`relative block shrink-0 ${shape} cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-primary motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-105`}
            >
                <img src={src} alt={alt} className={`${size} ${shape} object-cover`} />
                {glimmer && (
                    <span aria-hidden="true" className="glimmer">
                        <span className="glimmer-ring" />
                        <span className="glimmer-star" />
                    </span>
                )}
            </button>

            {open && createPortal(
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-6 grow-from-click"
                >
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Lukk"
                        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white text-2xl hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        ×
                    </button>
                    <div
                        style={{ perspective: 1000 }}
                        className="w-full max-w-[min(28rem,70vh)]"
                    >
                        <motion.figure
                            onClick={(e) => e.stopPropagation()}
                            onPointerMove={move}
                            onPointerLeave={reset}
                            onPointerUp={reset}
                            onPointerCancel={reset}
                            style={{ rotateX, rotateY }}
                            className="relative overflow-hidden rounded-2xl bg-content1 shadow-2xl touch-none select-none"
                        >
                            <img src={src} alt={alt} draggable={false} data-shared={shared && to ? `${shared}-kort` : undefined} className="block w-full aspect-square object-cover" />
                            <figcaption className="p-4 text-center">
                                {to ? (
                                    <Link ref={linkRef} to={to} className="group block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                                        <span className="block text-xl font-bold font-heading text-foreground underline decoration-primary/50 underline-offset-4 group-hover:text-primary">{name}</span>
                                        <span className="block text-default-500 group-hover:text-primary">{title}</span>
                                    </Link>
                                ) : (
                                    <>
                                        <span className="block text-xl font-bold font-heading text-foreground">{name}</span>
                                        <span className="block text-default-500">{title}</span>
                                    </>
                                )}
                            </figcaption>
                            {!reduceMotion && (
                                <motion.div aria-hidden="true" style={{ background: glare }} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
                            )}
                        </motion.figure>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}

export default PortraitCard;
