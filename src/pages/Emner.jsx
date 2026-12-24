import {BreadcrumbItem, Breadcrumbs} from "@heroui/breadcrumbs";
import React from "react";
import {Card, CardHeader, CardBody } from "@heroui/card";
import { Divider, Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/react";
import {Link, useNavigate} from "react-router-dom";
import GradeBadge from "../components/GradeBadge";
import { emner, semestre } from "../data/emner";

const linkClass = "text-blue-600 dark:text-blue-300 hover:text-blue-800 hover:underline";
const sidenTil = (emne) => `/emner/${emne.emnekode.toLowerCase()}`;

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

            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h1 className="text-3xl font-bold">Emner</h1>
                <Link to="/karakterer" className="px-4 py-3 rounded-lg border border-default-300 text-foreground text-sm font-medium hover:bg-content2 active:scale-[0.98] transition">
                    Karakterer og snitt
                </Link>
            </div>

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
                                    <TableColumn key="karakter" className="hidden md:table-cell">Karakter</TableColumn>
                                </TableHeader>
                                <TableBody items={emner.filter((e) => e.semester === i + 1)}>
                                    {(emne) => {
                                        const side = sidenTil(emne);
                                        return (
                                            <TableRow key={emne.emnekode}>
                                                <TableCell className="hidden md:table-cell md:w-32">
                                                    <Link to={side} className={linkClass}>{emne.emnekode}</Link>
                                                </TableCell>
                                                <TableCell className="md:w-80">
                                                    {/* På mobil er emnekoden skjult, så navnet er lenken dit. */}
                                                    <Link to={side} className={`block py-1 md:hidden ${linkClass}`}>{emne.emnenavn}</Link>
                                                    <span className="hidden md:inline">{emne.emnenavn}</span>
                                                    {emne.ekstra && <span className="ml-2 text-xs text-default-500">(ekstraemne)</span>}
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell">{emne.emnebeskrivelse}</TableCell>
                                                <TableCell className="hidden md:table-cell md:w-32 text-right">
                                                    {/* APP2000 får karakteren i det siste av de to semestrene. */}
                                                    {emne.stp > 0 && <GradeBadge grade={emne.karakter} />}
                                                </TableCell>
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
