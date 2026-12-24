import {BreadcrumbItem, Breadcrumbs} from "@heroui/breadcrumbs";
import React from "react";
import {Card, CardHeader, CardBody } from "@heroui/card";
import { Divider, Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/react";
import {Link, useNavigate} from "react-router-dom";

// Hardkodet data
const emneData = [
    // 1 semester
    { semester: 1, emnekode: "DAT1000", emnenavn: "Database 1", emnebeskrivelse: "Innføring i database gjennom MySQL. Entiteter, relasjonstyper"},
    { semester: 1, emnekode: "INF1000", emnenavn: "Informasjonssystemer", emnebeskrivelse: "Teori om informasjonssystemer i praksis."},
    { semester: 1, emnekode: "PRG1000", emnenavn: "Grunnleggende programmering 1", emnebeskrivelse: "Grunnleggende programmering hvor språket som benyttes er Python. If/else-tester, while/for-løkker."},
    { semester: 1, emnekode: "WEB1100", emnenavn: "Webutvikling og HCI", emnebeskrivelse: "HTML, CSS og menneske-maskin-interaksjon (HCI)."},
    // 2 semester
    { semester: 2, emnekode: "PRO1000", emnenavn: "Praktisk prosjektarbeid", emnebeskrivelse: "Praktisk håndtering av organisering rundt systemutvikling."},
    { semester: 2, emnekode: "SYS1000", emnenavn: "Systemutvikling", emnebeskrivelse: "Utvikle et informasjonssystem i samband med kundemøte og \"oversette\" dette til use cases osv."},
    { semester: 2, emnekode: "PRG1100", emnenavn: "Grunnleggende programmering 2", emnebeskrivelse: "Utvikling av mer robuste applikasjoner ved hjelp av grafiske brukergrensesnitt og feilmeldinger og try/else."},
    { semester: 2, emnekode: "ORL1000", emnenavn: "Organisering og ledelse", emnebeskrivelse: "Innføring i sentrale organisasjonsmessige fenomener. Verdiskaping, makt, målstyyring, motivasjon, kommunikasjon"},
    // 3 semester
    { semester: 3, emnekode: "APP2000", emnenavn: "Applikasjonsutvikling for web 1/2", emnebeskrivelse: "Utvikling av webapplikasjoner, tjener- og klientside. Bør ha kompetanse om web, programmering og databaser tilsvarende Webutvikling og HCI, Grunnleggende programmering 1 og Database 1 først."},
    { semester: 3, emnekode: "DAT2000", emnenavn: "Database 2", emnebeskrivelse: "Avansert kurs i database ang. administrasijon og drift av RDBMS."},
    { semester: 3, emnekode: "OBJ2000", emnenavn: "Objektorientert programmering 1", emnebeskrivelse: "Innføring i objektorientert programmering. Grafiske brukergrensesnitt med objektorientert språk. Bygger på PRG1000 Grunnleggende programmering 1 og PRG1100 Grunnleggende programmering 2."},
    { semester: 3, emnekode: "ESB1000", emnenavn: "Etikk og samfunnsansvar", emnebeskrivelse: "Grunnleggende innføring i etikk, etiske problemstillinger, FNs bærekraftsmål og CSR."},
    // 4 semester
    { semester: 4, emnekode: "APP2000", emnenavn: "Applikasjonsutvikling for web 2/2", emnebeskrivelse: "Emnet går over to semestre, og det finaliserende semestret fokuserer på utvikling av en fungerende webapplikasjon basert på det vi har lært i første halvdel av emnet."},
    { semester: 4, emnekode: "OBJ2100", emnenavn: "Objektorientert programmering 2", emnebeskrivelse: "Videreutvikling av kunnskap. Strømmer, tråder og asynkron prosessering. Bygger på OBJ2000 Objektorientert programmering."},
    { semester: 4, emnekode: "MET1020", emnenavn: "Samfunnsvitenskapelig metode", emnebeskrivelse: "Teorio om å samle inn, bearbeidelse og tolking av data. Vitenskapsteori, problemstilling, forskningsdesign, dataanalyse."},
    { semester: 4, emnekode: "SIK2000", emnenavn: "Informasjonssikkerhet", emnebeskrivelse: "Lovverk og standarder for informasjonssikkerhet. Trusler mot informasjonssikkerhet i bedrifter og privat. Hvordan man kan sikre informasjon. Risiko- og sårbarhetsanalyser."},
    // 5 semester
    { semester: 5, emnekode: "BID3000", emnenavn: "Business Intelligence og datavarehus", emnebeskrivelse: "På norsk kjent som forretningsanalyse. Samling og analyse av data for å forbedre kvaliteten på avgjørelser. Bruk av ulike utviklingsverktøy er sentralt i kurset. Bygger på database 1. Pentaho (ETL), PowerBI (visualisering og measures), Python (visualisering, ETL)."},
    { semester: 5, emnekode: "MOB3000", emnenavn: "Applikasjonsutvikling for mobile enheter", emnebeskrivelse: "Praktisk erfaring med utvikling av applikasjoner for mobile enheter. Android som utviklingsplattform, Java/Kotlin som språk."},
    { semester: 5, emnekode: "AI3000R", emnenavn: "Artificial Intelligence for Business Applications", emnebeskrivelse: "Innflytelse av AI i organisasjoner og samfunnet generelt. Prinsipper og metoder for å utvikle smarte data-avhengige AI-løsninger. Metoder i maskinlæring, dyplæring og datamining. Grunnleggende Python-kunnskaper trengs."},
    { semester: 5, emnekode: "SEL3000R",emnenavn: "Selvstudie IT og informasjonssystemer", emnebeskrivelse: "Faglig fordypning og spesialisering i selvvalgt tema. Personlig har jeg valg temaet 'enshittification' etter å ha sett mange gode tjenester stadig bli verre."},
    // 6 semester
    { semester: 6, emnekode: "INT3002", emnenavn: "Internship", emnebeskrivelse: ""},
    { semester: 6, emnekode: "SSS3000R",emnenavn: "IoT-teknologi og Mikrokontrollere i Smarte Systemer"},
    { semester: 6, emnekode: "INF2020", emnenavn: "Operativsystemer"}

];

const semestre = ["høst 2023", "vår 2024", "høst 2024", "vår 2025", "høst 2025", "vår 2026"];
const linkClass = "text-blue-600 dark:text-blue-300 hover:text-blue-800 hover:underline";

// Emner i 6. semester har ingen egen side, så de vises uten lenke.
const sidenTil = (emne) => (emne.semester < 6 ? `/emner/${emne.emnekode.toLowerCase()}` : null);

const Emner = () => {
    const navigate = useNavigate();

    return (
        <div className="container mx-auto px-4 py-8">

            <div className="py-1">
                <Breadcrumbs key="solid">
                    <BreadcrumbItem onPress={() => navigate('/')}>Hjem</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner')}>Emner</BreadcrumbItem>
                </Breadcrumbs>
            </div>

            <h1 className="text-3xl font-bold mb-6">Emner</h1>

            <Card>
                <CardHeader>Emneoversikt</CardHeader>
                <CardBody>
                    {semestre.map((tid, i) => (
                        <section key={tid}>
                            {i > 0 && <Divider className="my-5" />}
                            <h2 className="px-3 mb-1 text-lg font-semibold text-foreground">{i + 1}. semester, {tid}</h2>
                            {/* Faste kolonnebredder, så tabellene står på linje med hverandre. */}
                            <Table removeWrapper hideHeader aria-label={`Emner i ${i + 1}. semester`} classNames={{ table: "md:table-fixed" }}>
                                <TableHeader>
                                    <TableColumn key="emnekode" className="hidden md:table-cell">Emnekode</TableColumn>
                                    <TableColumn key="emnenavn">Emnenavn</TableColumn>
                                    <TableColumn key="emnebeskrivelse" className="hidden md:table-cell">Emnebeskrivelse</TableColumn>
                                </TableHeader>
                                <TableBody items={emneData.filter((e) => e.semester === i + 1)}>
                                    {(emne) => {
                                        const side = sidenTil(emne);
                                        return (
                                            <TableRow key={emne.emnekode}>
                                                <TableCell className="hidden md:table-cell md:w-32">
                                                    {side ? <Link to={side} className={linkClass}>{emne.emnekode}</Link> : emne.emnekode}
                                                </TableCell>
                                                <TableCell className="md:w-80">
                                                    {/* På mobil er emnekoden skjult, så navnet er lenken dit. */}
                                                    {side && <Link to={side} className={`block py-1 md:hidden ${linkClass}`}>{emne.emnenavn}</Link>}
                                                    <span className={side ? "hidden md:inline" : ""}>{emne.emnenavn}</span>
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell">{emne.emnebeskrivelse}</TableCell>
                                            </TableRow>
                                        );
                                    }}
                                </TableBody>
                            </Table>
                        </section>
                    ))}
                </CardBody>
            </Card>
        </div>
    );
};

export default Emner;
