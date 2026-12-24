import React from 'react';
import GradeBadge from '../components/GradeBadge';
import {useNavigate} from "react-router-dom";
import {BreadcrumbItem, Breadcrumbs} from "@heroui/breadcrumbs";
import {Tab} from "@heroui/tabs";
import {Card, CardBody, CardHeader} from "@heroui/card";
import AnimatedPage from '../components/AnimatedPage';
import AnimatedTabs from '../components/AnimatedTabs';

const INT3002 = () => {
    const navigate = useNavigate();

    return (
        <AnimatedPage className="container mx-auto px-4 py-8">

            {/* BREADCRUMBS */}
            <div className="py-1">
                <Breadcrumbs key="solid">
                    <BreadcrumbItem onPress={() => navigate('/')}>Hjem</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner')}>Emner</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner/int3002')}>Internship</BreadcrumbItem>
                </Breadcrumbs>
            </div>

            {/* EMNENAVN */}
            <h1 className="text-3xl font-bold mb-6">INT3002 - Internship</h1>

            {/* FANER */}
            <AnimatedTabs variant="solid" aria-label="INT3002">
                <Tab key="praksis" title="Praksisperiode">
                    <Card>
                        <CardHeader><h2 className="text-lg font-semibold">Praksisperiode</h2></CardHeader>
                        <CardBody>
                            <p>Praksis som IT-praktikant i SpareBank 1 Ringerike Hadeland fra januar til mai 2026. Jeg laget en bestillingsløsning i Power Apps fra behovsavklaring til produksjon og Copilot-agenter for kolleger, og hadde kundeoppfølging og opplæring.</p>
                            <p className="mt-2">Mer info kommer...</p>
                        </CardBody>
                    </Card>
                </Tab>
                <Tab key="rapport" title="Rapport">
                    <Card>
                        <CardHeader><h2 className="text-lg font-semibold">Rapport</h2></CardHeader>
                        <CardBody>
                            <p>Rapporten kan ikke publiseres.</p>
                            <p className="mt-2">Mer info kommer...</p>
                            <GradeBadge grade="A" />
                        </CardBody>
                    </Card>
                </Tab>
            </AnimatedTabs>
        </AnimatedPage>
    );
};

export default INT3002;
