import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import PortraitCard from '../components/PortraitCard';
import Magnetic from '../components/Magnetic';
import ShimmerImage from '../components/ShimmerImage';
import LinkReveal from '../components/LinkReveal';

const images = `${process.env.PUBLIC_URL}/images`;

// Utvalgte prosjekter — vist først for å lede med det sterkeste arbeidet.
const featured = [
    {
        title: "Defang",
        shared: "defang",
        to: "/projects/defang",
        image: `${images}/cards/defang.webp`,
        placeholder: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAQCdASoQAAkAAoBCJaQAA1Yyd9Z65AAA/vqWN7gS1xYWO8eO1Q3P3PyynAAAAAA=",
        alt: "Tre skjermer fra Defang: hjemskjerm med klokke, pause før åpning og regnestykke",
        tags: "Kotlin, Android, publisert på F-Droid",
        description: "Android-launcher som hjelper deg å redusere tid sløst på Instagram og TikTok.",
    },
    {
        title: "Meløyvær",
        to: "https://meløyvær.net",
        external: true,
        image: `${images}/cards/meloyvar.webp`,
        placeholder: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAABwAQCdASoQAAkAAoBCJZQCdAFAAAD+918OnkynQYC9DMWTqR7HuDiMM6wAAA==",
        alt: "Meløyvær med temperatur, vind og timevarsel for Ørnes",
        tags: "TypeScript, i drift",
        description: "Se vær, vind og vannstand i en og samme app.",
    },
    {
        title: "Boligpriser i California",
        shared: "boligpriser",
        to: "/projects/boligpriser",
        image: `${images}/cards/boligpriser.webp`,
        placeholder: "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoQAAkAAoBCJaQAAvqo4LTmAAD+/H0aIMZfTC+Wynugmx6DRuQaAAAA",
        alt: "Kart over California delt inn i prisregioner",
        tags: "Python, PySpark, pytest",
        description: "Distribuert datapipeline som rydder i og analyserer boligdata for 20 640 områder, og finner prisregioner.",
    },
    {
        title: "Sjå",
        shared: "sjaa",
        to: "/projects/sjaa",
        image: `${images}/cards/sjaa.webp`,
        placeholder: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwAgCdASoQAAkAAoBCJYgCdAYs3uJ9W/6DgAD+0rDswOy1XNNptbqeECOSVQZFjSv1NYXH6hNU5ay16jNyULYMS/k5YcVk7pj65V1D7H8OUXnkBoGrFctnHj3tl09cq6xgAAAA",
        alt: "Hovedvinduet i videospilleren Sjå",
        tags: "Python, PyQt6, mpv",
        description: "Lett videospiller for Windows med tastaturstyring, forhåndsbilder på tidslinjen og gode undertekstverktøy.",
    },
];

const primaryLink = "inline-block px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity";
const secondaryLink = "inline-block px-5 py-2.5 rounded-full border border-primary text-primary font-medium hover:bg-content2 transition-colors";

function Home() {
    const reduceMotion = useReducedMotion();
    // Kommer portrettet flyttende fra Om meg, skal det ikke sveipes inn en gang til.
    const [portraitArrives] = useState(() => document.documentElement.dataset.hero === 'portrett');

    // Sveipes fram fra venstre, som kortbildene. Av for dem som har valgt redusert bevegelse.
    // De negative verdiene gir plass til skygger, ring og knapper som flytter seg.
    const enter = (delay) => ({
        initial: reduceMotion ? false : { clipPath: 'inset(-25% 125% -25% -25%)' },
        animate: { clipPath: 'inset(-25% -25% -25% -25%)' },
        transition: { duration: 0.8, ease: 'easeInOut', delay },
    });

    return (
        <div className="container mx-auto px-4 py-4">
            <header className="bg-content1 rounded-xl shadow-sm p-6 mb-6 flex flex-col md:flex-row items-center gap-6">
                <motion.div {...(portraitArrives ? {} : enter(0))} className="shrink-0">
                    <PortraitCard
                        src={`${images}/om-meg/portrett.jpg`}
                        alt="Portrett av Kristian Martin Tvenning"
                        name="Kristian Martin Tvenning"
                        title="Systemutvikler"
                        to="/om-meg"
                        shared="portrett"
                        size="w-32 h-32 md:w-40 md:h-40 shadow-lg ring-4 ring-[#3366cc]"
                        glimmer
                    />
                </motion.div>
                <div className="text-center md:text-left">
                    <motion.h1 {...enter(0.2)} className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-1">
                        Kristian Martin Tvenning
                    </motion.h1>
                    <motion.p {...enter(0.3)} className="text-xl text-default-600 mb-2">Systemutvikler</motion.p>
                    <motion.p {...enter(0.4)} className="font-body text-default-500 max-w-3xl mb-4">
                        Jeg utvikler og vedlikeholder systemer. Enten det er Android-launcher på F-Droid, en vær- og tidevannsapp i drift på meløyvær.net, eller datainnsikt for forretningsapplikasjoner. Bachelor i IT og informasjonssystemer fra Universitetet i Sørøst-Norge.
                    </motion.p>
                    <motion.div {...enter(0.5)} className="flex flex-wrap justify-center md:justify-start gap-3">

                      <Magnetic>
                          <a href="https://github.com/Scandiking" target="_blank" rel="noopener noreferrer" className={secondaryLink}>GitHub</a>
                      </Magnetic>
                      <Magnetic>
                          <Link to="/om-meg" className={secondaryLink}>Om meg</Link>
                      </Magnetic>

                        <Magnetic>
                            <LinkReveal
                                href="https://www.linkedin.com/in/kristian-martin-tvenning-77475773"
                                name="LinkedIn"
                                image={`${images}/om-meg/portrett.jpg`}
                                className={primaryLink}
                            >
                                Kontakt meg på LinkedIn
                            </LinkReveal>
                        </Magnetic>

                    </motion.div>
                </div>
            </header>

            <section className="mb-10">
                <div className="flex items-baseline justify-between mb-4">
                    <h2 className="text-2xl font-medium text-foreground">Utvalgte prosjekter</h2>
                    <Link to="/projects" state={{ top: true }} className="hit-slop text-sm text-primary hover:underline">Alle prosjekter</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featured.map((p) => {
                        const inner = (
                            <div className="group bg-content1 rounded-xl h-full overflow-hidden shadow-sm transition-[box-shadow,transform] duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1.5">
                                <div data-shared={p.shared} className="aspect-video overflow-hidden bg-content2">
                                    <ShimmerImage
                                        shared={p.shared}
                                        placeholder={p.placeholder}
                                        src={p.image}
                                        alt={p.alt}
                                        className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-foreground mb-1">{p.title}</h3>
                                    <p className="text-xs font-medium text-primary mb-2">{p.tags}</p>
                                    <p className="text-default-500 text-sm">{p.description}</p>
                                </div>
                            </div>
                        );
                        return p.external ? (
                            <a key={p.to} href={p.to} target="_blank" rel="noopener noreferrer" className="block h-full">{inner}</a>
                        ) : (
                            <Link key={p.to} to={p.to} className="block h-full">{inner}</Link>
                        );
                    })}
                </div>
                {/* Samme knapp som nederst på prosjektsidene (se AnimatedTabs). */}
                <div className="flex justify-end">
                    <Link to="/projects" state={{ top: true }} className="mt-4 w-full sm:w-auto text-center px-4 py-3 rounded-lg border border-default-300 text-foreground text-sm font-medium hover:bg-content2 active:scale-[0.98] transition">
                        Vis alle prosjekter
                    </Link>
                </div>
            </section>

            <section className="bg-content1 rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-medium text-foreground mb-2">Studiet</h2>
                <p className="font-body text-default-500 mb-4">
                    Systemutvikling, programmering, databaser, informasjonssikkerhet, maskinlæring og{" "}
                    <Link to="/emner/bid3000" className="text-primary underline underline-offset-2">Business Intelligence</Link>.
                    Emnesidene viser arbeidskrav, eksamener og prosjekter.
                </p>
                <Link to="/emner" state={{ top: true }} className="text-primary font-medium hover:underline">Se alle emner</Link>
            </section>
        </div>
    );
}

export default Home;
