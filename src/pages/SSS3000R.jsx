import React from 'react';
import GradeBadge from '../components/GradeBadge';
import {useNavigate} from "react-router-dom";
import {BreadcrumbItem, Breadcrumbs} from "@heroui/breadcrumbs";
import {Tab} from "@heroui/tabs";
import {Card, CardBody, CardHeader} from "@heroui/card";
import AnimatedPage from '../components/AnimatedPage';
import UnderConstruction from '../components/UnderConstruction';
import AnimatedTabs from '../components/AnimatedTabs';

const SSS3000R = () => {
    const navigate = useNavigate();

    return (
        <AnimatedPage className="container mx-auto px-4 py-8">

            {/* BREADCRUMBS */}
            <div className="py-1">
                <Breadcrumbs key="solid">
                    <BreadcrumbItem onPress={() => navigate('/')}>Hjem</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner')}>Emner</BreadcrumbItem>
                    <BreadcrumbItem onPress={() => navigate('/emner/sss3000r')}>IoT og mikrokontrollere</BreadcrumbItem>
                </Breadcrumbs>
            </div>

            {/* EMNENAVN */}
            <h1 className="text-3xl font-bold mb-6">SSS3000R - IoT-teknologi og mikrokontrollere i smarte systemer</h1>

            {/* FANER */}
            <AnimatedTabs variant="solid" aria-label="SSS3000R">
                <Tab key="arbkrv" title="Arbeidskrav">
                    <Card>
                        <CardHeader><h2 className="text-lg font-semibold">Arbeidskrav</h2></CardHeader>
                        <CardBody>
                            <UnderConstruction />
                        </CardBody>
                    </Card>
                </Tab>
                <Tab key="eksamen" title="Eksamen">
                    <Card>
                        <CardHeader><h2 className="text-lg font-semibold">Eksamen</h2></CardHeader>
                        <CardBody>
                            <UnderConstruction />
                            <GradeBadge grade="D" />
                        </CardBody>
                    </Card>
                </Tab>
            </AnimatedTabs>
        </AnimatedPage>
    );
};

export default SSS3000R;
