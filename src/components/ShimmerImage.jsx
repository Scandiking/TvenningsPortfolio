import React, { useState } from 'react';

// Skjelett som gir fra seg plassen til bildet: lysstripen sveiper bildet fram, uten hardt bytte.
function ShimmerImage({ className = '', alt, placeholder, shared, ...imgProps }) {
    const [loaded, setLoaded] = useState(false);
    const done = () => setLoaded(true);
    // Bildet som krymper tilbake fra prosjektsiden skal vises direkte, uten sveip.
    const [instant] = useState(() => Boolean(shared) && document.documentElement.dataset.hero === shared);

    return (
        <div
            className={`h-full w-full bg-cover ${instant ? '' : `shimmer ${loaded ? 'shimmer-done' : ''}`}`}
            style={placeholder && { backgroundImage: `url(${placeholder})` }}
        >
            <img
                {...imgProps}
                alt={alt}
                ref={(img) => { if (img?.complete && !loaded) done(); }}
                onLoad={done}
                onError={done}
                className={className}
            />
        </div>
    );
}

export default ShimmerImage;
