import React from 'react';

// Octocat kikker fram bak knappen, som om knappen var en bordkant.
// Bildet er GitHubs offisielle (octodex.github.com) og skal ikke tegnes om.
// Knappen må ha egen bakgrunn, siden den skjuler den nederste delen.
function GitHubPeek({ children }) {
    return (
        <span className="group relative inline-flex">
            <span aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[calc(100%-10px)] w-[88px] h-[51px] overflow-hidden">
                <img
                    src={`${process.env.PUBLIC_URL}/images/octocat.png`}
                    alt=""
                    className="absolute left-0 -top-[5px] w-[88px] max-w-none translate-y-full transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:translate-y-0 group-focus-within:translate-y-0 dark:drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
                />
            </span>
            <span className="relative z-10 inline-flex">{children}</span>
        </span>
    );
}

export default GitHubPeek;
