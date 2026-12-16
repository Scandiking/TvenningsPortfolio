import { useEffect, useRef } from 'react';

// Android sin tilbake-bevegelse lukker det som er åpent, i stedet for å forlate siden.
export function useBackToClose(isOpen, close) {
    const closeRef = useRef(close);
    closeRef.current = close;

    useEffect(() => {
        if (!isOpen || !window.CloseWatcher) return undefined;
        const watcher = new window.CloseWatcher();
        watcher.onclose = () => closeRef.current();
        return () => watcher.destroy();
    }, [isOpen]);
}

const THRESHOLD = 90;

// Dra flaten bort for å lukke. Den følger fingeren og kan angres ved å dra tilbake.
export function useSwipeToClose(close, direction = 'down') {
    const drag = useRef(null);
    const horizontal = direction === 'left';

    const end = (cancelled) => {
        const d = drag.current;
        drag.current = null;
        if (!d) return;
        d.el.style.transition = 'translate 0.2s ease-out';
        d.el.style.translate = '';
        if (!cancelled && d.distance > THRESHOLD) close();
    };

    return {
        onTouchStart: (e) => {
            if (e.touches.length !== 1) return end(true);
            const el = e.currentTarget.closest('[role="dialog"]') || e.currentTarget;
            drag.current = { el, x: e.touches[0].clientX, y: e.touches[0].clientY, distance: 0 };
            return undefined;
        },
        onTouchMove: (e) => {
            const d = drag.current;
            if (!d || e.touches.length !== 1) return end(true);
            const dx = e.touches[0].clientX - d.x;
            const dy = e.touches[0].clientY - d.y;
            const along = horizontal ? -dx : dy;
            const across = Math.abs(horizontal ? dy : dx);
            d.distance = along > across ? along : 0;
            d.el.style.transition = 'none';
            d.el.style.translate = horizontal ? `${-d.distance}px 0` : `0 ${d.distance}px`;
            return undefined;
        },
        onTouchEnd: () => end(false),
        onTouchCancel: () => end(true),
    };
}
