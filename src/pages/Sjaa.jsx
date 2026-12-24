import { useBackToClose, useSwipeToClose } from '../hooks/useOverlay';
import { canMorph, useZoomLightbox } from '../hooks/useZoom';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Tab } from "@heroui/tabs";
import { Card, CardBody, CardHeader } from "@heroui/card";
import ProjectHero from '../components/ProjectHero';
import AnimatedPage from "../components/AnimatedPage";
import AnimatedTabs from "../components/AnimatedTabs";

// Skjermbilder tatt av Sjå på Windows med Big Buck Bunny (CC BY 3.0) og egne norske
// lydbeskrivende undertekster. Appen er mørk, så bildene ser like ut i begge temaer.
const IMG_BASE = `${process.env.PUBLIC_URL}/images/Sjaa`;

const HERO = {
    file: "hovedvindu.webp",
    title: "Sjå spiller Big Buck Bunny",
    caption: "Menylinje øverst, video i midten, tidslinje og knapper under. Kjent for alle som har brukt VLC.",
};

const SHOTS = [
    {
        file: "tidslinje.webp",
        title: "Forhåndsvisning på tidslinjen",
        caption: "Hold musen over tidslinjen, så vises bildet fra det tidspunktet. Videoen som spilles, påvirkes ikke.",
    },
    {
        file: "undertekstmeny.webp",
        title: "Undertekster-menyen",
        caption: "Legg til fil, last ned fra OpenSubtitles, velg spor og juster tidsforskyvning i steg på 100 ms.",
    },
    {
        file: "hastighet.webp",
        title: "Raskere med L, bakover med J",
        caption: "Trykk L flere ganger for 2×, 4× og 8×. J spiller bakover på samme måte. En liten melding i hjørnet viser farten.",
    },
];

const STYLE_SHOTS = [
    {
        file: "stil_standard.webp",
        title: "Standard",
        caption: "Hvit tekst med svart kant, midtstilt.",
    },
    {
        file: "stil_nrk.webp",
        title: "Klassisk NRK",
        caption: "Venstrejusterte linjer i en halvgjennomsiktig svart boks.",
    },
];

const STATS = [
    { value: "35", label: "video- og lydformater" },
    { value: "8", label: "undertekstformater" },
    { value: "2", label: "språk: engelsk og bokmål" },
    { value: "~4 000", label: "linjer Python" },
];

const SKILLS = [
    { title: "Kravspesifikasjon først", text: "Skrev en egen PRD med mål, faser, akseptansekriterier og en logg over 15 beslutninger med begrunnelse." },
    { title: "Arkitektur som tåler endring", text: "Avspillingsmotoren ligger bak et eget grensesnitt. Da jeg byttet motor, trengte brukergrensesnittet nesten ingen endringer." },
    { title: "Feilsøking", text: "Fant ut hvorfor AV1-filer ga lyd men svart bilde: Qt sin innebygde FFmpeg mangler programvaredekoder for AV1." },
    { title: "Brukervennlighet", text: "Snarveier hentet fra YouTube, Premiere og Windows Media Player, så man kan se en hel film uten å ta på musen." },
];

const FEATURES = [
    "Spiller nesten alle video- og lydformater, også AV1",
    "Forhåndsvisning når musen holdes over tidslinjen",
    "Fortsetter der du slapp i filmer og episoder",
    "Spilleliste med gjenta, tilfeldig rekkefølge og hele mapper",
    "Undertekster lastes automatisk når filnavnet stemmer",
    "Last ned undertekster fra OpenSubtitles",
    "Juster utseendet på undertekstene, med forhåndsvisning",
    "Fullskjerm med kontroller som skjuler seg selv",
    "«Åpne med Sjå» i Windows Utforsker",
    "Varsler om nye versjoner, kan slås av",
];

const STYLE_OPTIONS = ["Skrift og størrelse", "Fet og kursiv", "Tekstfarge", "Kant: farge og bredde", "Skygge: farge og avstand", "Boks bak hver linje", "Justering av linjene", "Topp eller bunn", "Avstand fra kanten"];

// Hurtigtaster fra README. Hver rad: tastene, hva de gjør.
const KEYS = [
    { keys: ["Mellomrom"], action: "Spill av / pause" },
    { keys: ["F"], action: "Fullskjerm" },
    { keys: ["M"], action: "Lyd av / på" },
    { keys: ["J", "K", "L"], action: "Bakover, pause, fremover. Trykk igjen for å gå fortere" },
    { keys: ["K", "+", "J / L"], action: "Ett bilde om gangen bakover eller fremover" },
    { keys: ["←", "→"], action: "Hopp 5 sekunder" },
    { keys: ["Shift", "+", "← →"], action: "Hopp 30 sekunder" },
    { keys: ["↑", "↓"], action: "Volum" },
    { keys: ["P", "N"], action: "Forrige / neste i spillelisten" },
    { keys: ["V"], action: "Undertekster av / på" },
    { keys: ["G", "H"], action: "Flytt undertekstene 100 ms" },
    { keys: ["Ctrl", "+", "D"], action: "Last ned undertekster" },
];

const icon = (d) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
);

// Hvordan forhåndsvisningen på tidslinjen er bygget (FramePreviewer i player_backend.py).
const PREVIEW_STEPS = [
    {
        n: 1, label: "Musen over tidslinjen",
        text: "Tidslinjen sier hvilket tidspunkt musen peker på.",
        icon: icon("M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59"),
    },
    {
        n: 2, label: "Egen spiller uten lyd",
        text: "En ekstra mpv uten lyd og bilde åpner samme fil. Den startes først når noen faktisk holder musen der.",
        icon: icon("M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z"),
    },
    {
        n: 3, label: "Spole og ta bilde",
        text: "Den spoler nøyaktig dit og tar et lite bilde, 160 piksler bredt.",
        icon: icon("M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316ZM16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"),
    },
    {
        n: 4, label: "Husk bildet",
        text: "Bildet lagres, så neste gang vises det med en gang. Rask musebevegelse lager ikke kø.",
        icon: icon("M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"),
    },
];

const TECH = ["Python", "PyQt6", "libmpv (python-mpv)", "OpenGL", "QSS", "Qt Linguist", "OpenSubtitles API", "GitHub Releases API"];

const DECISIONS = [
    { title: "mpv i stedet for Qt Multimedia:", text: "Qt sin motor ga svart bilde på AV1-video. mpv har programvaredekoder for AV1 og bakoverspilling, og bruker skjermkortet der det støttes." },
    { title: "Motoren bak et eget grensesnitt:", text: "Brukergrensesnittet snakker med en PlayerBackend-klasse, ikke med mpv direkte. Derfor gikk motorbyttet smertefritt." },
    { title: "Tekst på engelsk i koden, oversatt til bokmål:", text: "Vanlig praksis i Qt. Nye språk legges til som en fil, uten kodeendring. Sjå følger språket i Windows." },
    { title: "Ingen popup midt i filmen:", text: "Ny versjon vises som en diskret knapp i menylinjen. Nedlastingen sjekkes mot SHA-256 fra GitHub før den kjøres." },
    { title: "Krasjlogg:", text: "Uventede feil havner i en loggfil med en lesbar melding til brukeren, i stedet for at vinduet bare forsvinner." },
];

function Shot({ shot, onOpen, className = "" }) {
    return (
        <button
            type="button"
            onClick={(e) => onOpen(shot, e.currentTarget)}
            aria-label={`Vis «${shot.title}» i fullskjerm`}
            className={`block w-full overflow-hidden rounded-lg bg-black shadow-sm cursor-zoom-in transition-transform hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        >
            <img src={`${IMG_BASE}/${shot.file}`} alt={shot.title} loading="lazy" className="w-full h-auto" />
        </button>
    );
}

function Key({ children }) {
    return (
        <kbd className="inline-flex min-w-[2rem] items-center justify-center rounded-md border border-default-300 border-b-2 bg-content2 px-2 py-1 font-sans text-xs font-semibold text-foreground">
            {children}
        </kbd>
    );
}

function Credit() {
    return (
        <p className="text-xs text-default-400">
            Video: <i>Big Buck Bunny</i> © Blender Foundation,{" "}
            <a href="https://peach.blender.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-default-600">peach.blender.org</a>,{" "}
            <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-default-600">CC BY 3.0</a>.
            Undertekstene er mine egne lydbeskrivelser, siden filmen ikke har dialog.
        </p>
    );
}

const Sjaa = () => {
    const navigate = useNavigate();
    const [lightbox, show, close] = useZoomLightbox();
    useBackToClose(lightbox !== null, close);
    const swipe = useSwipeToClose(close);

    // Storbildet er en annen fil enn toppbildet, så hent det før noen klikker.
    useEffect(() => {
        new Image().src = `${IMG_BASE}/${HERO.file}`;
    }, []);

    // Lukk med Escape og lås scrolling mens modalen er åpen.
    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e) => e.key === "Escape" && close();
        window.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [lightbox]);

    return (
        <AnimatedPage className="container mx-auto px-4 py-8">

            {/* BREADCRUMBS */}
            <div className="py-1">
                <Breadcrumbs key="solid">
                    <BreadcrumbItem onPress={() => navigate("/")}>Hjem</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate("/projects")}>Prosjekter</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate("/projects/sjaa")}>Sjå</BreadcrumbItem>
                </Breadcrumbs>
            </div>

            {/* Bildet øverst på mobil, til høyre for teksten på PC. */}
            <div className="grid gap-x-8 lg:grid-cols-2 lg:items-center mb-8">
                <div className="lg:order-2">
                    <figure className="mb-5 lg:mb-0">
                        <ProjectHero slug="sjaa" alt="Hovedvinduet i videospilleren Sjå" onZoom={(button) => show(HERO, button)} />
                        <div className="max-w-3xl text-center">
                            <Credit />
                        </div>
                    </figure>
                </div>
                <div>
                    {/* TITTEL + INGRESS */}
                    <h1 className="text-3xl font-bold mb-2">Sjå: en lett videospiller for Windows</h1>
                    <p className="text-default-500 max-w-3xl mb-5">
                        Sjå spiller av video- og lydfiler fra din egen PC. Oppsettet er kjent fra VLC, men i en mørkere og
                        ryddigere drakt. Den er laget for å styres med tastaturet, og har gode verktøy for undertekster.
                        Bygget i Python med PyQt6, med mpv som avspillingsmotor.
                    </p>

                    <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-content2 text-default-600 text-xs font-medium">
                            Python, PyQt6, libmpv, Windows
                        </span>
                    </div>
                </div>
            </div>

            {/* FANER */}
            <AnimatedTabs variant="solid" aria-label="Sjå">

                {/* --- OVERSIKT --- */}
                <Tab key="oversikt" title="Oversikt">
                    <div className="flex flex-col gap-4">

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {STATS.map((s) => (
                                <Card key={s.label}>
                                    <CardBody className="items-center text-center py-5 gap-1">
                                        <span className="text-3xl font-bold text-primary">{s.value}</span>
                                        <span className="text-sm text-default-500">{s.label}</span>
                                    </CardBody>
                                </Card>
                            ))}
                        </div>

                        <Card>
                            <CardBody className="grid grid-cols-1 lg:grid-cols-2 gap-6 leading-relaxed">
                                <div>
                                    <h2 className="text-xl font-semibold mb-2">Hvorfor enda en videospiller?</h2>
                                    <p className="text-default-600">
                                        De fleste spillere gjør enten alt og ser rotete ut, eller ser pene ut og gjemmer
                                        knappene man faktisk bruker. Sjå ligger midt imellom: den åpner raskt, holder seg
                                        unna, og alt kan gjøres fra tastaturet.
                                    </p>
                                    <p className="text-default-600 mt-2">
                                        <span className="font-medium text-foreground">Navnet:</span> «sjå» betyr «se» på
                                        nynorsk og mange dialekter. Det kan også bety et lite, enkelt skur, som passer for
                                        en liten spiller uten dilldall.
                                    </p>
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold mb-2">Funksjoner</h2>
                                    <ul className="space-y-1.5 text-sm text-default-600">
                                        {FEATURES.map((f) => (
                                            <li key={f} className="flex gap-2">
                                                <span className="text-primary shrink-0" aria-hidden="true">✓</span>
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Kompetanse i praksis</h2>
                            </CardHeader>
                            <CardBody>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {SKILLS.map((s) => (
                                        <div key={s.title} className="rounded-lg bg-content2 p-4">
                                            <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
                                            <p className="text-sm text-default-600">{s.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </Tab>

                {/* --- UNDERTEKSTER --- */}
                <Tab key="undertekster" title="Undertekster">
                    <div className="flex flex-col gap-4">
                        <Card>
                            <CardBody className="gap-4">
                                <div>
                                    <h2 className="text-xl font-semibold mb-1">Utseende på undertekster</h2>
                                    <p className="text-default-600 text-sm max-w-3xl">
                                        Alle endringer vises med en gang, både i forhåndsvisningen og i videoen bak. To
                                        ferdige oppsett følger med, og alt kan justeres for hånd.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {STYLE_SHOTS.map((s) => (
                                        <figure key={s.file} className="flex flex-col gap-2">
                                            <Shot shot={s} onOpen={show} />
                                            <figcaption className="text-sm">
                                                <span className="font-semibold text-foreground">{s.title}: </span>
                                                <span className="text-default-600">{s.caption}</span>
                                            </figcaption>
                                        </figure>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs">
                                    {STYLE_OPTIONS.map((o) => (
                                        <span key={o} className="px-3 py-1 rounded-full bg-content2 text-default-600">{o}</span>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardBody className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                                <Shot shot={SHOTS[1]} onOpen={show} />
                                <div className="flex flex-col gap-3 text-default-600 leading-relaxed">
                                    <h2 className="text-xl font-semibold text-foreground">Finne og tilpasse</h2>
                                    <ul className="list-disc pl-5 space-y-1.5 text-sm">
                                        <li>Ligger det en undertekstfil med samme navn som videoen, lastes den automatisk.</li>
                                        <li>Søk og last ned fra OpenSubtitles rett i programmet, med valgfri innlogging for flere nedlastinger per dag. Passordet lagres i Windows sin innebygde passordlagring.</li>
                                        <li>Er tekstene ute av takt med lyden, flyttes de 100 ms per trykk med G og H.</li>
                                        <li>Velg mellom flere spor i samme fil, eller slå tekstene av og på med V.</li>
                                    </ul>
                                </div>
                            </CardBody>
                        </Card>
                        <Credit />
                    </div>
                </Tab>

                {/* --- SKJERMBILDER --- */}
                <Tab key="skjermbilder" title="Skjermbilder">
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[HERO, ...SHOTS, ...STYLE_SHOTS].map((s) => (
                                <Card key={s.file}>
                                    <CardBody className="gap-3">
                                        <Shot shot={s} onOpen={show} />
                                        <div>
                                            <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                                            <p className="text-sm text-default-600">{s.caption}</p>
                                        </div>
                                    </CardBody>
                                </Card>
                            ))}
                        </div>
                        <Credit />
                    </div>
                </Tab>

                {/* --- TASTATUR --- */}
                <Tab key="tastatur" title="Tastatur">
                    <Card>
                        <CardBody className="gap-4">
                            <p className="text-default-600 max-w-3xl">
                                Målet er å kunne se en hel film uten å ta på musen. Snarveiene er hentet fra
                                programmer folk allerede kjenner: YouTube, Premiere, spill og Windows Media Player.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                                {KEYS.map((k) => (
                                    <div key={k.action} className="flex items-center gap-3 border-b border-default-200 py-2">
                                        <div className="flex shrink-0 items-center gap-1 w-36">
                                            {k.keys.map((key, i) =>
                                                key === "+"
                                                    ? <span key={i} className="text-default-400 text-xs">+</span>
                                                    : <Key key={i}>{key}</Key>
                                            )}
                                        </div>
                                        <span className="text-sm text-default-600">{k.action}</span>
                                    </div>
                                ))}
                            </div>
                            <figure className="flex flex-col gap-2 lg:w-2/3 lg:self-center">
                                <Shot shot={SHOTS[2]} onOpen={show} />
                                <figcaption className="text-sm text-default-600 text-center">{SHOTS[2].caption}</figcaption>
                            </figure>
                        </CardBody>
                    </Card>
                </Tab>

                {/* --- TEKNOLOGI --- */}
                <Tab key="teknologi" title="Teknologi">
                    <div className="flex flex-col gap-4">
                        <Card>
                            <CardHeader className="pb-0 flex-col items-start gap-1">
                                <h2 className="text-xl font-semibold">Slik virker forhåndsvisningen</h2>
                                <p className="text-sm text-default-500">
                                    Den vanskeligste funksjonen: vise et bilde fra et annet sted i filmen uten at
                                    avspillingen hakker.
                                </p>
                            </CardHeader>
                            <CardBody className="gap-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                    {PREVIEW_STEPS.map((s) => (
                                        <div key={s.n} className="rounded-lg bg-content2 p-4 flex flex-col gap-2">
                                            <div className="text-primary">{s.icon}</div>
                                            <h3 className="font-semibold text-foreground">{s.label}</h3>
                                            <p className="text-sm text-default-600">{s.text}</p>
                                        </div>
                                    ))}
                                </div>
                                <Shot shot={SHOTS[0]} onOpen={show} className="lg:w-2/3 lg:self-center" />
                            </CardBody>
                        </Card>

                        <Card>
                            <CardBody className="gap-5 leading-relaxed text-default-600">
                                <div className="flex flex-wrap gap-2 text-xs">
                                    {TECH.map((t) => (
                                        <span key={t} className="px-3 py-1 rounded-full bg-content2 text-default-600">{t}</span>
                                    ))}
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold text-foreground mb-2">Valg jeg kan forsvare</h2>
                                    <ul className="list-disc pl-5 space-y-1.5">
                                        {DECISIONS.map((d) => (
                                            <li key={d.title}><span className="font-medium text-foreground">{d.title}</span> {d.text}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="rounded-lg bg-content2 p-4">
                                        <h3 className="font-semibold text-foreground mb-2">Hva jeg lærte</h3>
                                        <p className="text-sm">
                                            PyQt6 fra grunnen: signaler og slots, egne widgets, menyer, docks, QSettings og
                                            stilark. I tillegg hvordan videoformater lagrer bilder, og hvorfor det er
                                            vanskelig å spille bakover.
                                        </p>
                                    </div>
                                    <div className="rounded-lg bg-content2 p-4">
                                        <h3 className="font-semibold text-foreground mb-2">Neste steg</h3>
                                        <p className="text-sm">
                                            Installasjonsprogram for Windows, valg av lydspor, automatisk valg av språk
                                            på tekst og lyd, DVD-støtte, og senere Linux og Mac.
                                        </p>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </Tab>

            </AnimatedTabs>

            {/* LIGHTBOX: klikk utenfor bildet eller X for å lukke */}
            {lightbox && (
                <div
                    {...swipe}
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightbox.title}
                    onClick={close}
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 ${canMorph() ? '' : 'grow-from-click'}`}
                >
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); close(); }}
                        aria-label="Lukk"
                        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                    <figure onClick={(e) => e.stopPropagation()} className="flex max-h-full flex-col items-center gap-3">
                        <img
                            data-zoomed
                            src={`${IMG_BASE}/${lightbox.file}`}
                            alt={lightbox.title}
                            className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl"
                        />
                        <figcaption className="text-center text-white max-w-md">
                            <span className="block text-sm font-semibold">{lightbox.title}</span>
                            <span className="block text-xs text-white/70">{lightbox.caption}</span>
                        </figcaption>
                    </figure>
                </div>
            )}
        </AnimatedPage>
    );
};

export default Sjaa;
