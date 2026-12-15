import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import PortraitCard from '../components/PortraitCard';

const images = `${process.env.PUBLIC_URL}/images`;

// Utvalgte prosjekter — vist først for å lede med det sterkeste arbeidet.
const featured = [
    {
        title: "Defang",
        to: "/projects/defang",
        image: `${images}/Defang/screenshots/home_clock_dark.webp`,
        alt: "Hjemskjermen i Defang med klokke og en kort opplysning",
        tags: "Kotlin · Android · Publisert på F-Droid",
        description: "Android-launcher som legger inn en bevisst pause før du åpner apper som Instagram og TikTok.",
    },
    {
        title: "Meløyvær",
        to: "https://meloyvar.vercel.app",
        external: true,
        image: `${images}/Meloyvar/forside.webp`,
        alt: "Meløyvær med temperatur, vind og timevarsel for Ørnes",
        tags: "TypeScript · I drift",
        description: "Vær- og tidevannsapp med timevarsel, vind og tidevannsnivåer.",
    },
    {
        title: "Boligpriser i California",
        to: "/projects/boligpriser",
        image: `${images}/Boligpriser/04_geographic_price_clusters.webp`,
        alt: "Kart over California delt inn i prisregioner",
        tags: "Python · PySpark · pytest",
        description: "Distribuert datapipeline som rydder i og analyserer boligdata for 20 640 områder, og finner prisregioner.",
    },
    {
        title: "Sjå",
        to: "/projects/sjaa",
        image: `${images}/Sjaa/hovedvindu.webp`,
        alt: "Hovedvinduet i videospilleren Sjå",
        tags: "Python · PyQt6 · mpv",
        description: "Lett videospiller for Windows med tastaturstyring, forhåndsbilder på tidslinjen og gode undertekstverktøy.",
    },
];

const primaryLink = "px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity";
const secondaryLink = "px-5 py-2.5 rounded-full border border-primary text-primary font-medium hover:bg-content2 transition-colors";

function Home() {
    const reduceMotion = useReducedMotion();

    // Glir inn nedenfra, litt etter hverandre. Av for dem som har valgt redusert bevegelse.
    const enter = (delay) => ({
        initial: reduceMotion ? false : { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: 'easeOut', delay },
    });

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="bg-content1 rounded-xl shadow-sm p-6 md:p-10 mb-10 flex flex-col md:flex-row items-center gap-8">
                <motion.div {...enter(0)} className="shrink-0">
                    <PortraitCard
                        src={`${images}/om-meg/portrett.jpg`}
                        alt="Portrett av Kristian Martin Tvenning"
                        name="Kristian Martin Tvenning"
                        title="Systemutvikler"
                    />
                </motion.div>
                <div className="text-center md:text-left">
                    <motion.p {...enter(0.1)} className="text-primary font-medium mb-2">Åpen for jobb</motion.p>
                    <motion.h1 {...enter(0.2)} className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-2">
                        Kristian Martin Tvenning
                    </motion.h1>
                    <motion.p {...enter(0.3)} className="text-2xl text-default-600 mb-4">Systemutvikler</motion.p>
                    <motion.p {...enter(0.4)} className="font-body text-default-500 max-w-2xl mb-6">
                        Jeg bygger og slipper egne applikasjoner: en Android-launcher på F-Droid, en vær- og tidevannsapp i drift og en testet datapipeline i PySpark. Bachelor i IT og informasjonssystemer fra Universitetet i Sørøst-Norge.
                    </motion.p>
                    <motion.div {...enter(0.5)} className="flex flex-wrap justify-center md:justify-start gap-3">
                        <a href="https://www.linkedin.com/in/kristian-martin-tvenning-77475773" target="_blank" rel="noopener noreferrer" className={primaryLink}>
                            Kontakt meg på LinkedIn
                        </a>
                        <a href="https://github.com/Scandiking" target="_blank" rel="noopener noreferrer" className={secondaryLink}>GitHub</a>
                        <Link to="/om-meg" className={secondaryLink}>Om meg</Link>
                    </motion.div>
                </div>
            </header>

            <section className="mb-10">
                <div className="flex items-baseline justify-between mb-4">
                    <h2 className="text-2xl font-medium text-foreground">Utvalgte prosjekter</h2>
                    <Link to="/projects" className="text-sm text-primary hover:underline">Alle prosjekter →</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featured.map((p, i) => {
                        const inner = (
                            <div className="group bg-content1 rounded-xl h-full overflow-hidden shadow-sm transition-shadow duration-200 hover:shadow-xl">
                                <div className="h-64 overflow-hidden bg-content2">
                                    <img
                                        src={p.image}
                                        alt={p.alt}
                                        className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-foreground mb-1">{p.title}</h3>
                                    <p className="text-xs font-medium text-primary mb-2">{p.tags}</p>
                                    <p className="text-default-500 text-sm">{p.description}</p>
                                </div>
                            </div>
                        );
                        return (
                            <motion.div
                                key={p.to}
                                initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 2) * 0.1 }}
                            >
                                {p.external ? (
                                    <a href={p.to} target="_blank" rel="noopener noreferrer" className="block h-full">{inner}</a>
                                ) : (
                                    <Link to={p.to} className="block h-full">{inner}</Link>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            <section className="bg-content1 rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-medium text-foreground mb-2">Studiet</h2>
                <p className="font-body text-default-500 mb-4">
                    Systemutvikling, programmering, databaser, informasjonssikkerhet, maskinlæring og{" "}
                    <Link to="/emner/bid3000" className="text-primary underline underline-offset-2">Business Intelligence</Link>.
                    Emnesidene viser arbeidskrav, eksamener og prosjekter.
                </p>
                <Link to="/emner" className="text-primary font-medium hover:underline">Se alle emner →</Link>
            </section>
        </div>
    );
}

export default Home;
