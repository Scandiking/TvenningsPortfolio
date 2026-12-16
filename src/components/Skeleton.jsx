import React from 'react';

const widths = ['w-2/5', 'w-full', 'w-11/12', 'w-4/5', 'w-full', 'w-3/5'];

// Plassholder med samme form som teksten som kommer.
function Skeleton({ label, lines = 12 }) {
    return (
        <div role="status" className="flex flex-col gap-3 p-4">
            <span className="sr-only">{label}</span>
            {Array.from({ length: lines }, (_, i) => (
                <div key={i} aria-hidden="true" className={`h-4 rounded bg-default-200 motion-safe:animate-pulse ${widths[i % widths.length]}`} />
            ))}
        </div>
    );
}

export default Skeleton;
