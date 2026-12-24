import React from 'react';

// Samme bilde som på prosjektkortet, så det kan vokse over hit ved navigering.
// Med onZoom blir bildet en knapp som åpner det i fullskjerm.
function ProjectHero({ slug, alt, onZoom }) {
    const Tag = onZoom ? 'button' : 'div';
    const zoom = onZoom && {
        type: 'button',
        onClick: (e) => onZoom(e.currentTarget),
        'aria-label': `Vis «${alt}» i fullskjerm`,
    };

    return (
        <Tag
            {...zoom}
            data-shared={slug}
            className={`block w-full max-w-3xl aspect-video overflow-hidden rounded-xl bg-content2 shadow-sm mb-5 ${onZoom ? 'cursor-zoom-in transition-transform hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary' : ''}`}
        >
            <img src={`${process.env.PUBLIC_URL}/images/cards/${slug}.webp`} alt={alt} className="w-full h-full object-cover" />
        </Tag>
    );
}

export default ProjectHero;
