import React from 'react';

// Constructocat v2 er GitHubs offisielle bilde (octodex.github.com/constructocat-v2)
// og skal ikke tegnes om. Bildet har hvit bakgrunn, derfor den hvite flaten.
function UnderConstruction() {
    return (
        <figure className="flex flex-col items-center gap-2 py-4">
            <img
                src={`${process.env.PUBLIC_URL}/images/constructocat2.jpg`}
                alt="GitHubs Octocat med hjelm og skiftenøkkel"
                width="224"
                height="224"
                className="w-56 h-56 rounded-xl bg-white"
            />
            <figcaption className="text-default-500">Under konstruksjon. Innhold kommer.</figcaption>
        </figure>
    );
}

export default UnderConstruction;
