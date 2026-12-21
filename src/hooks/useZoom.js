import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export const canMorph = () => Boolean(document.startViewTransition) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lar ett bilde vokse eller krympe over i et annet (se view-transition-name "zoom" i index.css).
export function morph(from, update, findTo) {
    if (!canMorph() || !from) return update();
    let to;
    from.style.viewTransitionName = 'zoom';
    const transition = document.startViewTransition(() => {
        from.style.viewTransitionName = '';
        flushSync(update);
        to = findTo();
        if (to) to.style.viewTransitionName = 'zoom';
    });
    transition.ready.catch(() => {});
    transition.finished.finally(() => { if (to) to.style.viewTransitionName = ''; });
}

// Lyst og mørkt bilde kan ligge side om side, så velg det som faktisk vises.
const visible = (elements) => [...elements].find((el) => el.getClientRects().length);
const zoomed = () => visible(document.querySelectorAll('[data-zoomed]'));

// Lysboks der bildet vokser ut fra knappen som ble trykket, og tilbake igjen.
// Storbildet må merkes med data-zoomed og ha samme fil som det lille, så det allerede er lastet.
export function useZoomLightbox() {
    const [item, setItem] = useState(null);
    const source = useRef(null);
    const thumbnail = () => source.current && visible(source.current.querySelectorAll('img'));

    const show = (next, button) => {
        source.current = button;
        morph(thumbnail(), () => setItem(next), zoomed);
    };
    const close = () => morph(zoomed(), () => setItem(null), thumbnail);

    return [item, show, close];
}
