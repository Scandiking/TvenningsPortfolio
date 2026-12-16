import React, { useState } from 'react';

// Skjelett som gir fra seg plassen til bildet: lysstripen sveiper bildet fram, uten hardt bytte.
function ShimmerImage({ className = '', alt, ...imgProps }) {
    const [loaded, setLoaded] = useState(false);
    const done = () => setLoaded(true);

    return (
        <div className={`shimmer h-full w-full ${loaded ? 'shimmer-done' : ''}`}>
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
