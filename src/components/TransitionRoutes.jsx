import React, { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Routes, useLocation } from 'react-router-dom';

// Myk overgang mellom sider der nettleseren støtter View Transitions, ellers vanlig bytte.
function TransitionRoutes({ children }) {
    const location = useLocation();
    const [shown, setShown] = useState(location);

    useLayoutEffect(() => {
        if (location === shown) return;
        if (!document.startViewTransition || location.pathname === shown.pathname) {
            setShown(location);
            return;
        }
        const transition = document.startViewTransition(() => flushSync(() => setShown(location)));
        transition.ready.catch(() => {});
    }, [location, shown]);

    return <Routes location={shown}>{children}</Routes>;
}

export default TransitionRoutes;
