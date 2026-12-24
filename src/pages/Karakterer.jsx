import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { Tooltip } from "@heroui/react";
import AnimatedPage from '../components/AnimatedPage';
import GradeBadge from '../components/GradeBadge';
import { emner, felter, semestre } from "../data/emner";

const BOKSTAVER = ["A", "B", "C", "D", "E"];
const poeng = { A: 5, B: 4, C: 3, D: 2, E: 1 };
const tall = (n) => n.toLocaleString("nb-NO", { maximumFractionDigits: 2 });
const studiear = (semester) => Math.ceil(semester / 2);

// Vektet etter studiepoeng.
const snitt = (liste) => liste.reduce((sum, e) => sum + poeng[e.karakter] * e.stp, 0) / liste.reduce((sum, e) => sum + e.stp, 0);
const stp = (liste) => liste.reduce((sum, e) => sum + e.stp, 0);
const bokstav = (verdi) => BOKSTAVER[5 - Math.round(verdi)];

// APP2000 ligger i to semestre, men er ett emne.
const slaSammen = (liste) => Object.values(liste.reduce((ut, e) => {
    const forrige = ut[e.emnekode];
    ut[e.emnekode] = forrige
        ? { ...forrige, stp: forrige.stp + e.stp }
        : { ...e, emnenavn: e.emnenavn.replace(/ [12]\/2$/, "") };
    return ut;
}, {}));

const grupper = (liste, niva) => {
    const nokkel = niva === "semester" ? (e) => e.semester : (e) => studiear(e.semester);
    return [...new Set(liste.map(nokkel))].sort().map((n) => {
        const innhold = liste.filter((e) => nokkel(e) === n);
        return {
            id: n,
            navn: niva === "semester" ? `${n}. sem.` : `${n}. år`,
            detalj: niva === "semester" ? `${n}. semester, ${semestre[n - 1]}` : `${n}. studieår`,
            verdi: snitt(innhold),
            stp: stp(innhold),
        };
    });
};

const kort = "bg-content1 rounded-xl shadow-sm p-5 md:p-6";
const valg = (aktiv) => `px-3 py-1.5 rounded-lg text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${aktiv ? "bg-primary text-primary-foreground" : "bg-content2 text-foreground hover:bg-content3"}`;

function Velger({ navn, alternativer, verdi, velg }) {
    return (
        <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="text-xs text-default-500 mb-1">{navn}</legend>
            {alternativer.map(([id, tekst]) => (
                <button key={id} type="button" aria-pressed={verdi === id} onClick={() => velg(id)} className={valg(verdi === id)}>{tekst}</button>
            ))}
        </fieldset>
    );
}

// Stolper med felles grunnlinje. Verdien står over hver stolpe.
function Stolper({ data, maks, valgt, velg }) {
    return (
        <div className="flex items-end gap-2 sm:gap-4 h-52">
            {data.map((d) => {
                const stolpe = (
                    <button
                        type="button"
                        onClick={velg && (() => velg(d.id))}
                        aria-pressed={velg ? valgt === d.id : undefined}
                        aria-label={`${d.detalj}: ${d.tekst}`}
                        className="flex flex-1 min-w-0 h-full flex-col items-center justify-end gap-1 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <span className="text-xs font-medium text-foreground tabular-nums">{d.merke}</span>
                        <span
                            className={`w-full max-w-14 rounded-t bg-primary transition-[height,opacity] duration-500 ease-out ${valgt && valgt !== d.id ? "opacity-30" : ""}`}
                            style={{ height: `${(d.verdi / maks) * 75}%` }}
                        />
                        <span className="w-full border-t border-default-300 pt-1 text-xs text-default-500">{d.navn}</span>
                    </button>
                );
                return <Tooltip key={d.id} content={`${d.detalj}: ${d.tekst}`}>{stolpe}</Tooltip>;
            })}
        </div>
    );
}

function Karakterer() {
    const navigate = useNavigate();
    const [ar, setAr] = useState(0);
    const [felt, setFelt] = useState("");
    const [niva, setNiva] = useState("semester");
    const [karakter, setKarakter] = useState(null);
    const [sortering, setSortering] = useState("tid");
    const [medEkstra, setMedEkstra] = useState(true);

    // APP2000 har 0 studiepoeng i det første semesteret og telles i det andre.
    const utvalg = emner.filter((e) => e.stp > 0 && (medEkstra || !e.ekstra) && (!ar || studiear(e.semester) === ar) && (!felt || e.felt === felt));
    // Karakterfilteret styres fra fordelingen, så den regnes ut før filteret brukes.
    const filtrert = utvalg.filter((e) => !karakter || e.karakter === karakter);
    const liste = slaSammen(filtrert);
    if (sortering === "karakter") liste.sort((a, b) => poeng[b.karakter] - poeng[a.karakter]);

    const fordeling = BOKSTAVER.map((b) => {
        const antall = slaSammen(utvalg.filter((e) => e.karakter === b));
        return { id: b, navn: b, detalj: `Karakter ${b}`, verdi: stp(antall), merke: antall.length, tekst: `${antall.length} emner, ${tall(stp(antall))} studiepoeng` };
    });
    const perGruppe = niva === "emne" ? [] : grupper(filtrert, niva).map((g) => ({
        ...g, merke: tall(g.verdi), tekst: `snitt ${tall(g.verdi)} (${bokstav(g.verdi)}), ${tall(g.stp)} studiepoeng`,
    }));

    const nokkeltall = filtrert.length ? [
        ["Snitt", `${tall(snitt(filtrert))} (${bokstav(snitt(filtrert))})`],
        ["Emner", liste.length],
        ["Studiepoeng", tall(stp(filtrert)), stp(filtrert.filter((e) => e.ekstra))],
    ] : [];

    return (
        <AnimatedPage className="container mx-auto px-4 py-8">
            <div className="py-1">
                <Breadcrumbs>
                    <BreadcrumbItem onPress={() => navigate('/')}>Hjem</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner')}>Emner</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/karakterer')}>Karakterer</BreadcrumbItem>
                </Breadcrumbs>
            </div>
            <h1 className="text-3xl font-bold mb-2">Karakterer</h1>
            <p className="text-default-500 text-sm mb-6">Snittet er vektet etter studiepoeng, der A er 5 og E er 1.</p>

            <div className={`${kort} mb-4 flex flex-wrap items-end gap-x-6 gap-y-4`}>
                <Velger navn="Studieår" verdi={ar} velg={setAr} alternativer={[[0, "Alle"], [1, "1."], [2, "2."], [3, "3."]]} />
                <label className="flex flex-col text-xs text-default-500 gap-1">
                    Fagfelt
                    <select value={felt} onChange={(e) => setFelt(e.target.value)} className="rounded-lg bg-content2 text-foreground text-sm px-3 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <option value="">Alle</option>
                        {Object.keys(felter).map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                </label>
                <Velger navn="Vis per" verdi={niva} velg={setNiva} alternativer={[["emne", "Emne"], ["semester", "Semester"], ["ar", "Studieår"]]} />
                <label className="flex items-center gap-2 py-1.5 text-sm text-foreground">
                    <input type="checkbox" checked={medEkstra} onChange={(e) => setMedEkstra(e.target.checked)} className="h-4 w-4 accent-[#006FEE]" />
                    Ta med ekstraemner
                </label>
                {karakter && <button type="button" onClick={() => setKarakter(null)} className={valg(false)}>Fjern filter: karakter {karakter}</button>}
            </div>

            <dl aria-live="polite" className="grid grid-cols-3 gap-4 mb-4">
                {nokkeltall.map(([navn, verdi, ekstraStp]) => (
                    <div key={navn} className={kort}>
                        <dt className="text-xs text-default-500">{navn}</dt>
                        <dd className="text-xl md:text-3xl font-semibold text-foreground">{verdi}</dd>
                        {ekstraStp > 0 && <dd className="text-xs text-default-500">hvorav {tall(ekstraStp)} ekstra</dd>}
                    </div>
                ))}
            </dl>

            {!filtrert.length && <p className={`${kort} mb-4 text-default-500`}>Ingen emner passer med filtrene.</p>}

            <div className="grid gap-4 lg:grid-cols-3 mb-4">
                <section className={`${kort} lg:col-span-2`}>
                    <h2 className="text-lg font-semibold text-foreground mb-4">
                        {niva === "emne" ? "Karakter per emne" : niva === "semester" ? "Snitt per semester" : "Snitt per studieår"}
                    </h2>
                    {niva !== "emne" ? <Stolper data={perGruppe} maks={5} /> : (
                        <>
                            <div className="flex gap-2 mb-3">
                                <Velger navn="Sorter" verdi={sortering} velg={setSortering} alternativer={[["tid", "Semester"], ["karakter", "Karakter"]]} />
                            </div>
                            <ul className="space-y-2">
                                {liste.map((e) => (
                                    <li key={e.emnekode} className="flex items-center gap-3 text-sm">
                                        <Link to={`/emner/${e.emnekode.toLowerCase()}`} title={e.emnenavn} className="w-20 sm:w-72 shrink-0 truncate text-foreground hover:underline">
                                            <span className="sm:hidden">{e.emnekode}</span>
                                            <span className="hidden sm:inline">{e.emnenavn}{e.ekstra && " (ekstra)"}</span>
                                        </Link>
                                        <span className="flex-1 h-3">
                                            <span className="block h-full rounded-r bg-primary transition-[width] duration-500 ease-out" style={{ width: `${poeng[e.karakter] * 20}%` }} />
                                        </span>
                                        <span className="w-4 text-right font-medium text-foreground">{e.karakter}</span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </section>
                <section className={`${kort} self-start`}>
                    <h2 className="text-lg font-semibold text-foreground mb-1">Fordeling</h2>
                    <p className="text-xs text-default-500 mb-3">Antall emner. Trykk på en stolpe for å filtrere.</p>
                    <Stolper data={fordeling} maks={Math.max(...fordeling.map((f) => f.verdi), 1)} valgt={karakter} velg={(b) => setKarakter(karakter === b ? null : b)} />
                </section>
            </div>

            <details className={kort}>
                <summary className="cursor-pointer text-sm font-medium text-foreground">Vis som tabell</summary>
                <table className="mt-3 w-full text-sm">
                    <thead className="text-left text-default-500">
                        <tr><th className="py-1 font-medium">Emne</th><th className="font-medium">Studiepoeng</th><th className="font-medium">Karakter</th></tr>
                    </thead>
                    <tbody>
                        {liste.map((e) => (
                            <tr key={e.emnekode} className="border-t border-default-200">
                                <td className="py-2 pr-2">{e.emnekode} {e.emnenavn}{e.ekstra && " (ekstraemne)"}</td>
                                <td className="tabular-nums">{tall(e.stp)}</td>
                                <td><GradeBadge grade={e.karakter} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </details>
        </AnimatedPage>
    );
}

export default Karakterer;
