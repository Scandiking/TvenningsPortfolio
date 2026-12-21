import React from 'react';

// Samme bilde som på prosjektkortet, så det kan vokse over hit ved navigering.
function ProjectHero({ slug, alt }) {
    return (
        <div data-shared={slug} className="w-full max-w-3xl aspect-video overflow-hidden rounded-xl bg-content2 shadow-sm mb-5">
            <img src={`${process.env.PUBLIC_URL}/images/cards/${slug}.webp`} alt={alt} className="w-full h-full object-cover" />
        </div>
    );
}

export default ProjectHero;
