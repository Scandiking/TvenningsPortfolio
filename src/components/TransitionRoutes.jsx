import React, { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Routes, useLocation } from 'react-router-dom';

// Prosjektsider med bilde øverst. Kortbildet vokser over i det (se data-shared i index.css).
const projectOf = (path) => path.match(/^\/projects\/(defang|boligpriser|sjaa)$/)?.[1];

// Hvilket bilde som skal flyttes mellom to sider, og om man går inn på siden med det store bildet.
function sharedImage(from, to) {
    // Portrettet flyttes bare mellom forsiden og Om meg.
    if (from === '/' && to === '/om-meg') return { hero: 'portrett', into: true };
    if (from === '/om-meg' && to === '/') return { hero: 'portrett', into: false };
    return { hero: projectOf(to) || projectOf(from), into: Boolean(projectOf(to)) };
}

// Myk overgang mellom sider der nettleseren støtter View Transitions, ellers vanlig bytte.
function TransitionRoutes({ children }) {
    const location = useLocation();
    const [shown, setShown] = useState(location);

    const scrolled = useRef({}); // hvor langt ned man var på hver side

    useLayoutEffect(() => {
        if (location === shown) return;
        if (location.pathname === shown.pathname) {
            setShown(location);
            return;
        }
        scrolled.current[shown.pathname] = window.scrollY;
        const { hero, into } = sharedImage(shown.pathname, location.pathname);
        const swap = () => {
            flushSync(() => setShown(location));
            // Siden man går inn på åpnes øverst. På vei tilbake skal kortet ligge der det lå.
            if (hero) {
                const top = into ? 0 : scrolled.current[location.pathname] || 0;
                window.scrollTo({ top, behavior: 'instant' });
            } else if (location.state?.top) {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
        };
        if (!document.startViewTransition) {
            swap();
            return;
        }
        const root = document.documentElement;
        if (hero) root.dataset.hero = hero;
        const transition = document.startViewTransition(swap);
        transition.ready.catch(() => {});
        transition.finished.finally(() => delete root.dataset.hero);
    }, [location, shown]);

    return <Routes location={shown}>{children}</Routes>;
}

export default TransitionRoutes;
