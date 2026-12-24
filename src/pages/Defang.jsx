import { useBackToClose, useSwipeToClose } from '../hooks/useOverlay';
import { canMorph, useZoomLightbox } from '../hooks/useZoom';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Tab } from "@heroui/tabs";
import { Card, CardBody, CardHeader } from "@heroui/card";
import ProjectHero from '../components/ProjectHero';
import AnimatedPage from "../components/AnimatedPage";
import GitHubPeek from '../components/GitHubPeek';
import AnimatedTabs from "../components/AnimatedTabs";

// Skjermbilder fra debug-bygg, kjørt i Android-emulator og tatt med
// `adb screencap`. Filene ligger i public/images/Defang/screenshots/ som WebP.
// `dark: false` = skjermen er et mørkt overlegg uten egen nattmodus-variant,
// så samme bilde vises i begge temaer.
const SHOTS = [
    { file: "home_clock.webp", title: "Hjemskjerm", caption: "Klokke, dato og en kildebelagt opplysning. Ingen ikoner, ingen merker, ingenting som roper." },
    { file: "home_tidbit.webp", title: "Hjemskjerm uten klokke", caption: "Skjermen viser bare opplysningen. Hjemskjermen kan skrus ned til det absolutt minimale." },
    { file: "home_empty.webp", title: "Tom hjemskjerm", caption: "Skjermen er helt tom. Det er ingenting å klikke seg videre til herfra." },
    { file: "drawer.webp", title: "App-skuff", caption: "Alfabetisk liste med søk og bokstavindeks. Bare tekst, uten fargerike ikoner som frister." },
    { file: "intent_gate.webp", title: "Intent gate", caption: "Pause i fullskjerm før en overvåket app åpnes: en opplysning, et forslag til noe annet å gjøre, og «skyv for å åpne».", dark: false },
    { file: "gate_math_personal.webp", title: "Mattelås + personlig linje", caption: "Løs et regnestykke for å åpne. Av og til vises dine egne tall: «This is what you spend 47 minutes a day on?»", dark: false },
    { file: "cooldown.webp", title: "Nedkjølingslås", caption: "Etter økta er appen låst en stund. Å lukke og åpne igjen med en gang hjelper ikke.", dark: false },
    { file: "onboarding.webp", title: "Onboarding", caption: "«This is a speed bump. Not a wall.» Tonen settes direkte, uten pekefinger." },
    { file: "cue_loop.webp", title: "Cue → rutine → belønning", caption: "Onboarding forklarer vane-loopen appene har industrialisert." },
    { file: "watched_apps.webp", title: "Overvåkede apper", caption: "Sorter apper i Verktøy / Overvåket / Gjemt. Du velger hvilke som får fartsdumpen." },
    { file: "timer_adjustment.webp", title: "Tidsinnstillinger", caption: "Portforsinkelse (8 sek), øktgrense (15 min) og nedkjøling (30 min)." },
    { file: "settings.webp", title: "Innstillinger", caption: "Overvåkede nettsider, jobbprofil-apper, QR/strekkode-lås og mattelås." },
    { file: "settings_unlock.webp", title: "Opplåsing og terskel", caption: "Vanskelighetsgrad på mattelåsen, personlige linjer og adaptiv terskel som øker ventetiden ved gjentatte åpninger." },
    { file: "tidbit_library.webp", title: "Tidbit-bibliotek", caption: "Kildebelagte fakta om manipulerende design: pull-to-refresh, uendelig scroll, variabel belønning." },
];

const SHOT_BASE = `${process.env.PUBLIC_URL}/images/Defang/screenshots`;
const darkFileOf = ({ file, dark = true }) => (dark ? file.replace(/\.webp$/, "_dark.webp") : file);

// Toppbildet: samme fil som på prosjektkortet, likt i begge temaer.
const HERO = {
    src: `${process.env.PUBLIC_URL}/images/cards/defang.webp`,
    title: "Tre skjermer fra Defang",
    caption: "Hjemskjerm med klokke, pause før åpning og regnestykke.",
};

// Egen ramme per tema: lyse skjermbilder når siden er i lys modus, mørke
// skjermbilder (samme skjermer, tatt i Android sitt nattmodus) i mørk modus.
function PhoneShot({ onOpen, ...shot }) {
    const { file, title, caption } = shot;
    return (
        <figure className="flex flex-col gap-3">
            <button
                type="button"
                onClick={(e) => onOpen(shot, e.currentTarget)}
                aria-label={`Vis ${title} i fullskjerm`}
                className="mx-auto block w-full max-w-[240px] aspect-[9/20] rounded-[0.75rem] border-4 border-black bg-content2 overflow-hidden shadow-md cursor-zoom-in transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                <img
                    src={`${SHOT_BASE}/${file}`}
                    alt={`Defang: ${title}`}
                    loading="lazy"
                    className="h-full w-full object-cover dark:hidden"
                />
                <img
                    src={`${SHOT_BASE}/${darkFileOf(shot)}`}
                    alt={`Defang: ${title}`}
                    loading="lazy"
                    className="hidden h-full w-full object-cover dark:block"
                />
            </button>
            <figcaption className="text-center">
                <span className="block text-sm font-semibold text-foreground">{title}</span>
                <span className="block text-xs text-default-500">{caption}</span>
            </figcaption>
        </figure>
    );
}

const Defang = () => {
    const navigate = useNavigate();
    const [lightbox, show, close] = useZoomLightbox();
    useBackToClose(lightbox !== null, close);
    const swipe = useSwipeToClose(close);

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
                    <BreadcrumbItem onPress={() => navigate("/projects/defang")}>Defang</BreadcrumbItem>
                </Breadcrumbs>
            </div>

            {/* Bildet øverst på mobil, til høyre for teksten på PC. */}
            <div className="grid gap-x-8 lg:grid-cols-2 lg:items-center mb-8">
                <div className="lg:order-2">
                    <ProjectHero slug="defang" alt="Tre skjermer fra Defang: hjemskjerm med klokke, pause før åpning og regnestykke" onZoom={(button) => show(HERO, button)} />
                </div>
                <div>
                    {/* TITTEL + INGRESS */}
                    <h1 className="text-3xl font-bold mb-2">Defang: en fartsdump, ikke en mur</h1>
                    <p className="text-default-500 max-w-3xl mb-10">
                        Apper som Instagram og TikTok er laget for at du skal åpne dem uten å tenke deg om, og bli
                        sittende. Defang er en Android-launcher som legger inn en pause før appen åpner, så du rekker
                        å velge selv. Du kan fortsatt gå videre, men ikke på refleks. Bygget i Kotlin.
                    </p>

                    {/* LENKER */}
                    <div className="flex flex-wrap gap-2">
                        <GitHubPeek>
                            <a
                                href="https://github.com/Scandiking/Defang"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-default-300 text-foreground bg-background text-sm font-medium hover:bg-content2 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clipRule="evenodd" />
                                </svg>
                                Se kode på GitHub
                            </a>
                        </GitHubPeek>
                        <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-content2 text-default-600 text-xs font-medium">
                            Kotlin, Jetpack Compose, GPLv3, v0.1.6
                        </span>
                    </div>
                </div>
            </div>

            {/* FANER */}
            <AnimatedTabs variant="solid" aria-label="Defang">

                {/* --- OVERSIKT --- */}
                <Tab key="oversikt" title="Oversikt">
                    <Card>
                        <CardBody className="gap-4 leading-relaxed">
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Problemet</h2>
                                <p className="text-default-600">
                                    Sosiale apper er ikke laget for å bli lagt fra seg. De er konstruert rundt
                                    vane-loopen <span className="font-medium text-foreground">signal → rutine → belønning</span>:
                                    en varsling er signalet, appen åpner seg umiddelbart, og en algoritmestyrt feed med
                                    uendelig scroll leverer uforutsigbare belønninger som holder deg der. Så lenge som mulig.
                                </p>
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Hvorfor eksisterende tiltak ikke holder</h2>
                                <p className="text-default-600">
                                    Systemtiltak som gråtoner, digitalt velvære, de fleste minimalistiske launchere, angriper bare
                                    <span className="font-medium text-foreground"> signal-fasen</span>. De gjør ingenting når
                                    appen først er åpen. Verre er det at Instagrams egen tidsgrense kommer med en
                                    «15 minutter til»-knapp du trykker på uten å tenke. Grensen finnes, men utgangen er så
                                    friksjonsfri at den trener deg til å <em>ignorere</em> grensen, ikke respektere den.
                                    Mottiltaket blir en del av vanen.
                                </p>
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Løsningen: friksjon, ikke forbud</h2>
                                <p className="text-default-600">
                                    Defang blokkerer ikke. Du kan fortsatt åpne Instagram, og du kan fortsatt overstyre
                                    timeren. Poenget er å legge inn nettopp nok friksjon til at du må <em>ville</em> det,
                                    å gjøre den ubevisste åpningen bevisst. En mur skaper press, og press krever utløp.
                                    En fartsdump skaper pause. Pause til å gjøre et bevisst valg.
                                </p>
                            </div>
                            <div className="rounded-lg bg-content2 p-4">
                                <p className="text-sm text-default-600">
                                    <span className="font-semibold text-foreground">Vanebrudd, ikke symptombehandling.</span>{" "}
                                    En ren blokker fjerner bare tilgangen, altså symptomet. I det øyeblikket blokkeren er borte,
                                    er loopen intakt, og man har gått tilbake igjen. Defang retter seg mot selve loopen: den bryter <em>signalet</em> med en
                                    pause før, og forsøker å gi en <em>belønning du kan ta på</em> etterpå.
                                </p>
                            </div>
                        </CardBody>
                    </Card>
                </Tab>

                {/* --- HJERNEN BAK --- */}
                <Tab key="hjernen" title="Hjernen bak">
                    <div className="flex flex-col gap-4">
                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Cue → rutine → belønning</h2>
                            </CardHeader>
                            <CardBody className="leading-relaxed text-default-600">
                                <p>
                                    Hver vane går på en tredelt loop: et <span className="font-medium text-foreground">signal (cue)</span> utløser
                                    en <span className="font-medium text-foreground">rutine</span> som gir en <span className="font-medium text-foreground">belønning</span>.
                                    Apper har industrialisert signalet. Den røde badgen, varselet på nøyaktig riktig tidspunkt, muskelminnet
                                    som låser opp telefonen når du kjeder deg...  Alt er designede signaler som starter rutinen før du har
                                    bestemt deg for noe. Defang angriper to punkter loopen faktisk lar seg røre på: signalet før, og landingen etter.
                                </p>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Dopamin: kortvarig vs. vedvarende</h2>
                            </CardHeader>
                            <CardBody className="leading-relaxed text-default-600">
                                <p>
                                    Et scroll gir en dopamin-topp som falmer på sekunder. Dette er akkurat kort nok til at du trenger neste ladning.
                                    Å fullføre noe konkret gir en annen slags belønning: den som varer. Derfor foreslår Defang små,
                                    fullførbare oppgaver («sett én ting tilbake der den hører hjemme») etter en økt. Ikke for å gjøre deg
                                    produktiv, men for å gi belønningssystemet noe <em>håndfast</em> å jobbe med før loopen resettes.
                                </p>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Sosial validering: hjernen ser ingen forskjell</h2>
                            </CardHeader>
                            <CardBody className="leading-relaxed text-default-600">
                                <p>
                                    Hjernen skiller ikke en <span className="font-medium text-foreground">Instagram-like</span> fra
                                    noen som står foran deg, smiler og gir to tomler opp. Samme belønningskrets, samme signal om
                                    sosial aksept, samme dopamin. Det er dette som gjør like-knappen så potent: den kaprer en
                                    eldgammel mekanisme for flokktilhørighet og leverer den i uforutsigbare doser, når som helst,
                                    gjennom en glassplate i lomma di. Du føler det du føler. Det er leveringssystemet som er manipulert.
                                </p>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Deceptive design / dark patterns</h2>
                            </CardHeader>
                            <CardBody className="leading-relaxed text-default-600 gap-3">
                                <p>Mekanismene er ikke tilfeldige. De er valgt bevisst, mot deg:</p>
                                <ul className="list-disc pl-5 space-y-1.5">
                                    <li><span className="font-medium text-foreground">Pull-to-refresh</span> er modellert på spilleautomaten. Det er <em>uforutsigbarheten</em> i hva som dukker opp (variabel belønning) som holder tommelen i gang.</li>
                                    <li><span className="font-medium text-foreground">Den røde badgen</span> er rød fordi rød kaprer oppmerksomhet raskere enn noen annen farge. Fargen er en beslutning.</li>
                                    <li><span className="font-medium text-foreground">Varslingen</span> kommer på et optimalisert tidspunkt. Signalet er tunet for å treffe når du er mest mottakelig.</li>
                                    <li><span className="font-medium text-foreground">Uendelig scroll og autoplay</span> fjerner ethvert naturlig stoppunkt der du ellers ville tatt en beslutning.</li>
                                    <li><span className="font-medium text-foreground">Fargekodet feed</span> gjør innholdet «belønnende» å se på. Derfor kan Defang legge gråtone <em>bare</em> på overvåkede apper.</li>
                                </ul>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader className="pb-0">
                                <h2 className="text-xl font-semibold">Pausen er der refleksjonen bor</h2>
                            </CardHeader>
                            <CardBody className="leading-relaxed text-default-600">
                                <p>
                                    Systemene som jobber mot deg er ikke rettet mot kunnskapen din. Du vet allerede om <em>"algoritmen"</em>. Systemene er rettet mot den delen av
                                    hjernen din som handler før du tenker. Å vite at Instagram er designet for å holde deg der, har ikke
                                    vært nok. Defang ber deg ikke prøve hardere. Den setter en liten pause mellom impulsen og
                                    handlingen, og det er i den pausen prefrontal cortex, den bevisste beslutningen, får plass.
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                </Tab>

                {/* --- SLIK VIRKER DET --- */}
                <Tab key="virker" title="Slik virker det">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { t: "Intensjonsport", d: "Når du åpner en overvåket app, dukker en full-skjerms pause opp før appen laster. Du leser en tidbit om hvordan appen manipulerer deg, og velger et forhåndsdeklarert formål, eller venter ut nedtellingen. Kan alltid avbrytes: det er en fartsdump, ikke en felle." },
                            { t: "Sesjonstidtaker (HUD)", d: "Inne i appen teller en liten HUD ned øktgrensen din (standard 15 min). Når den når null, skyves appen automatisk til bakgrunnen." },
                            { t: "Sluttkort med friksjon", d: "Ved øktslutt: hvor lenge du var inne, ditt eget oppgitte formål vs. tid brukt, og «Jeg trenger mer tid», men knappen er skjult de første 30 sekundene, krever en skriftlig begrunnelse (min. 10 tegn), og gjelder bare én gang per dag på tvers av alle apper." },
                            { t: "Nedkjølingslås", d: "Etter økta (eller forlengelsen) låses appen en cooldown-periode (standard 30 min). Å lukke og umiddelbart åpne igjen blokkeres. Låsen overlever omstart av telefonen." },
                            { t: "Per-app gråtone", d: "Overvåkede apper rendres i gråtone via en overlay. De dopamin-kodede fargene som gjør feeden belønnende fjernes, mens kamera, kart og kalkulator beholder fargene." },
                            { t: "Varselssamling", d: "Varsler fra overvåkede apper holdes tilbake og leveres samlet i tidsvinduer du velger. Anrop og meldinger fra kontakter i adresseboka slipper alltid gjennom." },
                        ].map((f) => (
                            <Card key={f.t} className="h-full">
                                <CardBody className="gap-1.5">
                                    <h3 className="text-lg font-semibold text-foreground">{f.t}</h3>
                                    <p className="text-sm text-default-600 leading-relaxed">{f.d}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </Tab>

                {/* --- SKJERMBILDER --- */}
                <Tab key="skjermbilder" title="Skjermbilder">
                    <Card>
                        <CardBody className="gap-6">
                            <p className="text-sm text-default-500">
                                Skjermbilder fra debug-bygg, kjørt i Android-emulator.
                                De følger temaet på siden. Bytt til lys/mørk modus for å se appens eget lyse eller mørke tema.
                                Portene og nedkjølingslåsen er mørke overlegg i begge temaer.
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8">
                                {SHOTS.map((s) => (
                                    <PhoneShot key={s.file} {...s} onOpen={show} />
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                </Tab>

                {/* --- TEKNOLOGI --- */}
                <Tab key="teknologi" title="Teknologi">
                    <Card>
                        <CardBody className="gap-4 leading-relaxed text-default-600">
                            <div>
                                <h2 className="text-xl font-semibold text-foreground mb-2">Teknologistabel</h2>
                                <ul className="list-disc pl-5 space-y-1.5">
                                    <li><span className="font-medium text-foreground">Kotlin + Jetpack Compose</span>: launcher- og innstillings-UI.</li>
                                    <li><span className="font-medium text-foreground">AccessibilityService</span>: deteksjon av app i forgrunnen via <code>TYPE_WINDOW_STATE_CHANGED</code>.</li>
                                    <li><span className="font-medium text-foreground">View-baserte overlays</span>: intent gate, HUD og end card kjører i tjenesten, uten Activity-livssyklus.</li>
                                    <li><span className="font-medium text-foreground">Room</span>: persistering av økter og app-konfigurasjon.</li>
                                    <li><span className="font-medium text-foreground">DataStore</span>: onboarding-status og daglig forlengelses-sporing.</li>
                                    <li><span className="font-medium text-foreground">Hilt</span>: dependency injection.</li>
                                </ul>
                            </div>
                            <div className="flex flex-wrap gap-2 text-xs">
                                <span className="px-3 py-1 rounded-full bg-content2 text-default-600">minSdk 26 (Android 8.0)</span>
                                <span className="px-3 py-1 rounded-full bg-content2 text-default-600">targetSdk 35</span>
                                <span className="px-3 py-1 rounded-full bg-content2 text-default-600">Ingen root</span>
                                <span className="px-3 py-1 rounded-full bg-content2 text-default-600">GPLv3</span>
                            </div>
                            <p className="text-sm text-default-500">
                                Plattformbegrensning: uten root eller et tredjeparts-API kan ikke launcheren fjerne Reels-fanen,
                                skru av pull-to-refresh eller endre feed-algoritmen. Defang eier <em>signalet</em> og <em>landingen</em>,
                                ikke innsiden av appen.
                            </p>
                        </CardBody>
                    </Card>
                </Tab>

            </AnimatedTabs>

            {/* LIGHTBOX — klikk utenfor bildet eller X for å lukke */}
            {lightbox && (
                <div
                    {...swipe}
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightbox.title}
                    onClick={close}
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 ${canMorph() ? '' : 'grow-from-click'}`}
                >
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); close(); }}
                        aria-label="Lukk"
                        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white text-2xl leading-none hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                    <figure
                        onClick={(e) => e.stopPropagation()}
                        className="flex max-h-full flex-col items-center gap-3"
                    >
                        {lightbox.src ? (
                            <img data-zoomed src={lightbox.src} alt={lightbox.title} className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl" />
                        ) : (
                            <>
                            <img
                                data-zoomed
                                src={`${SHOT_BASE}/${lightbox.file}`}
                                alt={`Defang: ${lightbox.title}`}
                                className="max-h-[80vh] w-auto rounded-lg border-4 border-black shadow-2xl dark:hidden"
                            />
                            <img
                                data-zoomed
                                src={`${SHOT_BASE}/${darkFileOf(lightbox)}`}
                                alt={`Defang: ${lightbox.title}`}
                                className="hidden max-h-[80vh] w-auto rounded-lg border-4 border-black shadow-2xl dark:block"
                            />
                            </>
                        )}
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

export default Defang;
