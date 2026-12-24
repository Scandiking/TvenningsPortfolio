import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { canMorph } from '../hooks/useZoom';

// Fakta fra CV og LinkedIn. Måneder skrives 'ÅÅÅÅ-MM', og `til` er siste måned (tom = pågår).
// `perioder` brukes når noe ikke var sammenhengende, som somrene på gården.
const erfaring = [
    { type: "jobb", kort: "Meløy vgs", title: "Miljøarbeider", sted: "Meløy videregående skole", fra: "2026-11", tekst: "Lærerassistent for elever med lærevansker." },
    { type: "jobb", kort: "Outlier", title: "Frilansskribent", sted: "Outlier", fra: "2024-12", til: "2026-11", tekst: "Kvalitetssikring og evaluering av svar fra store språkmodeller." },
    { type: "jobb", kort: "Intern hos SpareBank\u00a01 Ringerike Hadeland", mobil: "SpareBank\u00a01", title: "IT-praktikant", sted: "SpareBank\u00a01 Ringerike Hadeland", fra: "2026-01", til: "2026-05", tekst: "Bestillingsløsning i Power Apps fra behovsavklaring til produksjon, Copilot-agenter for kolleger, kundeoppfølging og opplæring." },
    { type: "studie", kort: "Bachelor i IT og informasjonssystemer", mobil: "IT-bachelor", title: "Bachelor i IT og informasjonssystemer", sted: "Universitetet i Sørøst-Norge", fra: "2023-08", til: "2026-06", tekst: "Programmering, databaser, business intelligence, applikasjonsutvikling og informasjonssikkerhet." },
    { type: "jobb", kort: "Mobilvekter, Securitas", mobil: "Mobilvekter", title: "Mobilvekter", sted: "Securitas Norge", fra: "2022-04", til: "2022-10", tekst: "Mobil- og beredskapsvakt i Bodø med selvstendig ansvar." },
    { type: "jobb", kort: "Trafikkdirigent, Securitas", mobil: "Trafikkdirigent", title: "Trafikkdirigent og ledebilsjåfør", sted: "Securitas Norge", fra: "2021-08", til: "2022-04" },
    { type: "jobb", kort: "Sommerjobb på Nasjonalbiblioteket", mobil: "Nasjonalbiblioteket", title: "Skanneroperatør", sted: "Nasjonalbiblioteket", fra: "2020-07", til: "2020-08", tekst: "Digitalisering av bøker og arkivmateriale for Nasjonalbibliotekets samlinger." },
    { type: "jobb", kort: "Praksis i medieproduksjon", mobil: "Medieproduksjon", title: "Praksisstudent", sted: "Kameraproduksjon AS, Vestad Lighting og Infigo", fra: "2018-06", til: "2018-08" },
    { type: "studie", kort: "Bachelor i fjernsyns- og multimedieproduksjon", mobil: "TV-bachelor", title: "Bachelor i fjernsyns- og multimedieproduksjon", sted: "Universitetet i Stavanger", fra: "2016-08", til: "2019-06" },
    { type: "studie", kort: "NTNU", title: "Medievitenskap", sted: "NTNU", fra: "2015-08", til: "2016-06" },
    { type: "jobb", kort: "Coop", title: "Butikkmedarbeider", sted: "Coop", visning: "flere perioder 2014 til 2021", perioder: [["2014-08", "2015-08"], ["2017-06", "2017-08"], ["2018-03", "2018-03"], ["2019-07", "2021-07"]], tekst: "Dagligvare på Ørnes og i Meløy, med daglig kundekontakt." },
    { type: "jobb", kort: "Teamleder, Plantasjen", mobil: "Plantasjen", title: "Teamleder", sted: "Plantasjen", fra: "2023-02", til: "2023-07", tekst: "Detaljhandel i Bodø, med daglig kundekontakt." },
    { type: "jobb", kort: "Tvenningan Gård", title: "Gårdsarbeider", sted: "Tvenningan Gård", visning: "Somrene 2012, 2013 og 2016", perioder: [2012, 2013, 2016].map((år) => [`${år}-06`, `${år}-08`]) },
    { type: "jobb", kort: "UngJobb 2011", title: "UngJobb", sted: "Meløy kommune", fra: "2011-06", til: "2011-08" },
    { type: "studie", kort: "Media og kommunikasjon, vg1-vg3", mobil: "Media vg1-vg3", title: "Videregående, media og kommunikasjon", sted: "Bodin videregående skole", fra: "2011-08", til: "2014-06" },
    { type: "studie", kort: "Elektro, vg1", title: "Vg1 elektrofag", sted: "Meløy videregående skole, Glomfjord", fra: "2010-08", til: "2011-06" },
];

const farge = { jobb: "bg-primary", studie: "bg-warning" };
const navn = { jobb: "Jobb", studie: "Studie" };
const måneder = ["jan.", "feb.", "mars", "april", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];

const START = 2010;
const nå = new Date();
const SLUTT = nå.getFullYear() + 1;
// Posisjon på aksen i prosent. `etter` = 1 gir slutten av måneden.
const pos = (ym, etter = 0) => {
    const [år, mnd] = ym ? ym.split("-").map(Number) : [nå.getFullYear(), nå.getMonth() + 1];
    return (((år - START) + (mnd - 1 + etter) / 12) / (SLUTT - START)) * 100;
};
const dato = (ym) => {
    const [år, mnd] = ym.split("-").map(Number);
    return `${måneder[mnd - 1]} ${år}`;
};
const periodeTekst = (e) => e.visning ?? `${dato(e.fra)} til ${e.til ? dato(e.til) : "nå"}`;
const merker = Array.from({ length: Math.ceil((SLUTT - START) / 2) }, (_, i) => START + i * 2);
const deler = (e) => e.perioder ?? [[e.fra, e.til]];
// Eldste øverst, så diagrammet leses fra venstre mot høyre.
const rader = [...erfaring].sort((a, b) => deler(a)[0][0].localeCompare(deler(b)[0][0]));

// Samme navn på en stolpe i begge visningene, så den flytter seg fra den ene til den andre.
const stolpe = (e, i) => ({ '--stolpe': `stolpe-${rader.indexOf(e)}-${i}` });

export default function Tidslinje() {
    const [valgt, setValgt] = useState(null);
    const [utvidet, setUtvidet] = useState(false);

    const knappRef = useRef(null);

    const veksle = () => {
        const bytt = () => {
            flushSync(() => setUtvidet(!utvidet));
            // Når listen lukkes kan hele tidslinja havne over skjermkanten.
            knappRef.current.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        };
        if (!canMorph()) return bytt();
        const root = document.documentElement;
        root.dataset.tidslinje = '';
        const transition = document.startViewTransition(bytt);
        transition.ready.catch(() => {});
        transition.finished.finally(() => delete root.dataset.tidslinje);
    };

    const knapp = (
        <button
            ref={knappRef}
            type="button"
            onClick={veksle}
            aria-expanded={utvidet}
            className="hit-slop mt-3 text-sm font-medium text-primary hover:underline"
        >
            {utvidet ? "Vis mindre" : "Vis hele tidslinja"}
        </button>
    );

    // Kompakt: ett spor for studier og ett for jobb, uten navn på stolpene.
    if (!utvidet) {
        return (
            <>
                {["studie", "jobb"].map((type) => (
                    <div key={type} className="flex items-center h-5">
                        <span className="w-14 shrink-0 text-xs text-default-600">{navn[type]}</span>
                        <span className="relative flex-1 h-3">
                            {rader.filter((e) => e.type === type).flatMap((e) => deler(e).map(([fra, til], i) => (
                                <span
                                    key={`${e.kort}-${fra}`}
                                    data-stolpe
                                    className={`absolute inset-y-0 rounded-sm ${farge[type]}`}
                                    style={{ ...stolpe(e, i), left: `${pos(fra)}%`, width: `${pos(til, 1) - pos(fra)}%` }}
                                />
                            )))}
                        </span>
                    </div>
                ))}
                <div aria-hidden="true" className="flex justify-between pl-14 text-xs text-default-400">
                    <span>{START}</span>
                    <span>{nå.getFullYear()}</span>
                </div>
                {knapp}
            </>
        );
    }

    return (
        <>
            <div className="flex gap-4 mb-3 text-sm text-default-600">
                {Object.keys(navn).map((type) => (
                    <span key={type} className="flex items-center gap-2">
                        <span className={`h-2.5 w-5 rounded-sm ${farge[type]}`} />
                        {navn[type]}
                    </span>
                ))}
            </div>
            <ol>
                {rader.map((e) => {
                    const perioder = deler(e);
                    const venstre = pos(perioder[0][0]);
                    const høyre = pos(perioder[perioder.length - 1][1], 1);
                    // Navnet settes på den siden av stolpen der det er mest plass.
                    const foran = venstre > 100 - høyre;
                    return (
                        <li key={e.kort}>
                            <button
                                type="button"
                                onMouseEnter={() => setValgt(e)}
                                onFocus={() => setValgt(e)}
                                onClick={() => setValgt(e)}
                                aria-label={`${navn[e.type]}: ${e.title}, ${e.sted}, ${periodeTekst(e)}`}
                                className={`relative block w-full h-7 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${valgt === e ? "bg-content2" : ""}`}
                            >
                                {/* Mobil: navnene i egen kolonne til venstre. */}
                                <span className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 w-32 truncate text-left text-xs text-default-600">
                                    {e.mobil ?? e.kort}
                                </span>
                                <span className="absolute inset-y-0 right-0 left-32 md:left-0">
                                    {perioder.map(([fra, til], i) => (
                                        <span
                                            key={fra}
                                            data-stolpe
                                            className={`absolute top-2 h-3 rounded-sm ${farge[e.type]}`}
                                            style={{ ...stolpe(e, i), left: `${pos(fra)}%`, width: `${pos(til, 1) - pos(fra)}%` }}
                                        />
                                    ))}
                                    <span
                                        className="hidden md:block absolute top-1/2 -translate-y-1/2 whitespace-nowrap px-2 text-xs text-default-600"
                                        style={foran ? { right: `${100 - venstre}%` } : { left: `${høyre}%` }}
                                    >
                                        {e.kort}
                                    </span>
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
            <div aria-hidden="true" className="mt-1 pl-32 md:pl-0 border-t border-default-200 text-xs text-default-400">
                <div className="relative h-5">
                    {merker.map((år, i) => (
                        // På smale skjermer vises bare annethvert årstall.
                        <span key={år} className={`absolute top-1 ${i % 2 ? "hidden md:inline" : ""}`} style={{ left: `${((år - START) / (SLUTT - START)) * 100}%` }}>{år}</span>
                    ))}
                </div>
            </div>
            {/* Fast minstehøyde så siden ikke hopper når man går fra stolpe til stolpe. */}
            <div aria-live="polite" className="mt-4 min-h-[6.5rem] sm:min-h-[4rem] text-sm">
                {valgt ? (
                    <>
                        <p className="text-foreground">
                            <span className="font-semibold">{valgt.title}</span>, {valgt.sted}
                            <span className="text-default-500"> ({periodeTekst(valgt)})</span>
                        </p>
                        {valgt.tekst && <p className="font-body text-default-500">{valgt.tekst}</p>}
                    </>
                ) : (
                    <p className="text-default-500">Hold over eller trykk på en stolpe for å lese mer.</p>
                )}
            </div>
            {knapp}
        </>
    );
}
