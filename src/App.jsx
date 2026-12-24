import React, { useEffect, useState } from 'react';
import { Route, Link, Navigate, useLocation } from 'react-router-dom';
import { HashRouter as Router } from 'react-router-dom';
import { MathJaxContext } from 'better-react-mathjax';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import OmMeg from './pages/OmMeg';
import Emner from './pages/Emner';
import PRG1000 from './pages/PRG1000.jsx';
import DAT1000 from './pages/DAT1000.jsx';
import WEB1100 from './pages/WEB1100.jsx';
import INF1000 from './pages/INF1000.jsx';
import PRO1000 from './pages/PRO1000.jsx';
import SYS1000 from './pages/SYS1000.jsx';
import PRG1100 from './pages/PRG1100.jsx';
import APP2000 from './pages/APP2000.jsx';
import DAT2000 from './pages/DAT2000.jsx';
import OBJ2000 from './pages/OBJ2000.jsx';
import OBJ2100 from './pages/OBJ2100.jsx';
import ESB1000 from './pages/ESB1000.jsx';
import MET1020 from './pages/MET1020.jsx';
import AI3000R from './pages/AI3000R.jsx';
import SIK2000 from "./pages/SIK2000.jsx";
import BID3000 from './pages/BID3000.jsx';
import MOB3000 from './pages/MOB3000.jsx';
import SEL3000R from './pages/SEL3000R';
import INT3002 from "./pages/INT3002";
import SSS3000R from "./pages/SSS3000R";
import INF2020 from "./pages/INF2020";
import Karakterer from "./pages/Karakterer";
import Projects from './pages/Projects';
import Defang from './pages/Defang';
import Boligpriser from './pages/Boligpriser';
import Sjaa from './pages/Sjaa';
import Personvern from './pages/Personvern';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';
import CommandMenu from './components/CommandMenu';
import TransitionRoutes from './components/TransitionRoutes';
import { useBackToClose, useSwipeToClose } from './hooks/useOverlay';

import {ThemeProvider} from "./context/ThemeProvider";
import ThemeSwitcher from "./components/ThemeSwitcher";
import ORL1000 from "./pages/ORL1000";
import {HeroUIProvider} from "@heroui/system";
import {Accordion, AccordionItem, Button, Drawer, DrawerBody, DrawerContent, DrawerHeader, useDisclosure} from "@heroui/react";
import {Image} from "@heroui/image";


function AppContent() {
  // const [expandedSemesters, setExpandedSemesters] = useState({});
  const location = useLocation();

  const {isOpen, onOpen, onOpenChange} = useDisclosure();


  const [openSemester, setOpenSemester] = useState(null);

  const closeDrawer = () => { if (isOpen) onOpenChange(); };
  useBackToClose(isOpen, closeDrawer);
  const drawerSwipe = useSwipeToClose(closeDrawer, 'left');

  const semesterData = [
    {
      id: 1,
      title: "1. semester",
      courses: [
        { id: "prg1000", title: "Grunnleggende programmering 1", path: "/emner/prg1000" },
        { id: "dat1000", title: "Database 1", path: "/emner/dat1000" },
        { id: "web1100", title: "Webutvikling og HCI", path: "/emner/web1100" },
        { id: "inf1000", title: "Digital forretningsforståelse", path: "/emner/inf1000" },
      ]
    },
    {
      id: 2,
      title: "2. semester",
      courses: [
        { id: "pro1000", title: "Praktisk prosjektarbeid", path: "/emner/pro1000" },
        { id: "sys1000", title: "Systemutvikling", path: "/emner/sys1000" },
        { id: "prg1100", title: "Grunnleggende programmering 2", path: "/emner/prg1100" },
        { id: "orl1000", title: "Organisering og ledelse", path: "/emner/orl1000" },
      ]
    },
    {
      id: 3,
      title: "3. semester",
      courses: [
        { id: "app2000", title: "Applikasjonsutvikling for web", path: "/emner/app2000" },
        { id: "dat2000", title: "Database 2", path: "/emner/dat2000" },
        { id: "obj2000", title: "Objektorientert programmering", path: "/emner/obj2000" },
        { id: "esb1000", title: "Etikk og samfunnsansvar", path: "/emner/esb1000" },
      ]
    },
    {
      id: 4,
      title: "4. semester",
      courses: [
        { id: "app2000", title: "Applikasjonsutvikling for web", path: "/emner/app2000" },
        { id: "obj2100", title: "Objektorientert programmering 2", path: "/emner/obj2100" },
        { id: "met1020", title: "Samfunnsvitenskapelig metode", path: "/emner/met1020" },
        { id: "sik2000", title: "Informasjonssikkerhet", path: "/emner/sik2000" }
      ]
    },
    {
      id: 5,
      title: "5. semester",
      courses: [
        { id: "bid3000", title: "Business intelligence og datavarehus", path: "/emner/bid3000" },
        { id: "ai3000r", title: "Artificial Intelligence for Business Applications", path: "/emner/ai3000r" },
        { id: "sel3000r", title: "Selvstudie", path: "/emner/sel3000r" },
        { id: "mob3000", title: "Applikasjonsutvikling for mobile enheter", path: "/emner/mob3000" }
      ]
    },
    {
      id: 6,
      title: "6. semester",
      courses: [
        { id: "int3002", title: "Internship", path: "/emner/int3002" },
        { id: "sss3000r", title: "IoT-teknologi og mikrokontrollere i smarte systemer", path: "/emner/sss3000r" },
        { id: "inf2020", title: "Operativsystemer", path: "/emner/inf2020" }
      ]
    },
  ]

  // Hurtigmenyen.
  const courses = new Map(semesterData.flatMap((s) => s.courses)
      .map((c) => [c.path, { path: c.path, label: `${c.id.toUpperCase()} ${c.title}` }]));
  const commands = [
    { path: "/", label: "Hjem" },
    { path: "/om-meg", label: "Om meg" },
    { path: "/projects", label: "Prosjekter" },
    { path: "/projects/defang", label: "Defang" },
    { path: "/projects/boligpriser", label: "Boligpriser i California" },
    { path: "/projects/sjaa", label: "Sjå" },
    { path: "/emner", label: "Emner" },
    { path: "/karakterer", label: "Karakterer" },
    ...courses.values(),
    { path: "/personvern", label: "Personvern" },
    { href: "https://github.com/Scandiking", label: "GitHub (ny fane)" },
    { href: "https://www.linkedin.com/in/kristian-martin-tvenning-77475773", label: "LinkedIn (ny fane)" },
  ];

  // Fanetittel per rute. Emnesider hentes fra semesterData, resten fra pageTitles.
  useEffect(() => {
    const pageTitles = {
      "/": null,
      "/om-meg": "Om meg",
      "/emner": "Emner",
      "/karakterer": "Karakterer",
      "/projects": "Prosjekter",
      "/projects/defang": "Defang",
      "/projects/boligpriser": "Boligpriser i California",
      "/projects/sjaa": "Sjå",
      "/personvern": "Personvern",
    };
    const course = semesterData.flatMap((s) => s.courses).find((c) => c.path === location.pathname);
    const page = course
      ? `${course.id.toUpperCase()} ${course.title}`
      : location.pathname in pageTitles ? pageTitles[location.pathname] : "Fant ikke siden";
    document.title = page ? `${page} | Tvennings portfolio` : "Tvennings portfolio";
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
      <div className="min-h-screen text-foreground relative bg-background">

        {/* DRAWER */}
        <Drawer
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            placement="left"
            size="sm"
            backdrop="opaque"
            portalContainer={document.body}
            classNames={{
              wrapper: "z-[9999]",
              backdrop: "z-[9998]",
              base: "z-[9999]",
            }}
        >
          <DrawerContent className="bg-content1 text-foreground
          style={{ backgroundColor: 'var(--heroui-content1)' }}">
            {(onClose) => (
                <>
                  <DrawerHeader className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold font-heading">Meny</h2>
                  </DrawerHeader>
                  <DrawerBody className="overflow-y-auto" {...drawerSwipe}>
                    <div className="flex flex-col space-y-4">
                      <Link
                          to="/"
                          className={`p-2 rounded flex items-center gap-2 ${location.pathname === '/' ? 'bg-primary text-primary-foreground' : 'hover:bg-content2'}`}
                          onClick={onClose}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                        </svg>
                        Hjem
                      </Link>

                      <Link
                          to="/om-meg"
                          className={`p-2 rounded flex items-center gap-2 ${location.pathname === '/om-meg' ? 'bg-primary text-primary-foreground':'hover:bg-content2'}`}
                          onClick={onClose}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
                        </svg>
                        Om meg
                      </Link>

                      <div className="flex flex-col">
                        <Link
                            to="/emner"
                            className={`p-2 rounded font-medium flex items-center gap-2 ${location.pathname === '/emner' ? 'bg-primary text-primary-foreground' : 'hover:bg-content2'}`}
                            onClick={onClose}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/>
                          </svg>
                          Emner
                        </Link>

                        <Link
                            to="/karakterer"
                            className={`p-2 pl-9 rounded ${location.pathname === '/karakterer' ? 'bg-primary text-primary-foreground' : 'hover:bg-content2'}`}
                            onClick={onClose}
                        >
                          Karakterer
                        </Link>

                        <Accordion
                            selectedKeys={openSemester ? [openSemester] : []}
                            onSelectionChange={(keys) => {
                              const selectedKey = Array.from(keys)[0];
                              setOpenSemester(selectedKey === openSemester ? null : selectedKey);
                            }}
                            className="pl-4"
                        >
                          {semesterData.map((semester) => (
                              <AccordionItem
                                  key={semester.id}
                                  title={semester.title}
                                  indicator={({ isOpen }) => (
                                      <svg
                                          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                      </svg>
                                  )}
                                  classNames={{
                                    trigger: "p-2 font-thin hover:bg-content2",
                                    content: "pl-4 flex flex-col space-y-2 pb-2"
                                  }}
                              >
                                {semester.courses.map((course) => (
                                    <Link
                                        key={course.id}
                                        to={course.path}
                                        className={`p-2 rounded ${location.pathname === course.path ? 'bg-primary text-primary-foreground' : 'hover:bg-content2'}`}
                                        onClick={onClose}
                                    >
                                      {course.title}
                                    </Link>
                                ))}
                              </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    </div>
                  </DrawerBody>
                </>
            )}
          </DrawerContent>
        </Drawer>


        <nav className="bg-content1 shadow-sm p-4 sticky top-0 z-40">
          <div className="container mx-auto flex items-center">
            <div className="w-1/3 flex justify-start">
              <Button
                  color="bg-content1"
                  onPress={onOpen}
                  isIconOnly
                  className="hit-slop overflow-visible p-0.5 bg-content2 hover:bg-content4 dark:bg-content2 dark:hover:bg-content3"
                  aria-label="Åpne meny"
              >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-6 h-6">
                  <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              </Button>
            </div>

            <div className="w-1/3 flex justify-center">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="bg-primary rounded-lg w-8 h-7 flex items-center justify-center">
                  <img src={`${process.env.PUBLIC_URL}/assets/TvenningLogo-596.png`} alt="" className="w-6" />
                </div>
                <span className="font-heading font-bold text-base text-foreground hidden sm:inline">
                  Tvenning<span className="text-primary">-Tech</span>
                </span>
              </Link>
            </div>

            <div className="w-1/3 flex justify-end items-center gap-3">
              <CommandMenu items={commands} />
              <ThemeSwitcher/>
            </div>
          </div>
        </nav>

        <main>
        <ErrorBoundary>
        <TransitionRoutes>
          <Route path="/" element={<Home />} />
          <Route path="/om-meg" element={<OmMeg />} />
          <Route path="/emner" element={<Emner />} />
          <Route path="/karakterer" element={<Karakterer />} />
          <Route path="/emner/prg1000" element={<PRG1000 />}/>
          <Route path="/emner/dat1000" element={<DAT1000 />}/>
          <Route path="/emner/web1100" element={<WEB1100 />}/>
          <Route path="/emner/inf1000" element={<INF1000 />}/>
          <Route path="/emner/pro1000" element={<PRO1000/>}/>
          <Route path="/emner/sys1000" element={<SYS1000 />}/>
          <Route path="/emner/prg1100" element={<PRG1100 />}/>
          <Route path="/emner/orl1000" element={<ORL1000 />}/>
          <Route path="/emner/app2000" element={<APP2000 />}/>
          <Route path="/emner/dat2000" element={<DAT2000 />}/>
          <Route path="/emner/obj2000" element={<OBJ2000 />}/>
          <Route path="/emner/obj2100" element={<OBJ2100 />}/>
          <Route path="/emner/esb1000" element={<ESB1000 />}/>
          <Route path="/emner/met1020" element={<MET1020 />}/>
          <Route path="/emner/ai3000r" element={<AI3000R />} />
          <Route path="/emner/sik2000" element={<SIK2000 />} />
          <Route path="/emner/bid3000" element={<BID3000 />} />
          <Route path="/emner/mob3000" element={<MOB3000 />} />
          <Route path="/emner/sel3000r" element={<SEL3000R />} />
          <Route path="/emner/int3002" element={<INT3002 />} />
          <Route path="/emner/sss3000r" element={<SSS3000R />} />
          <Route path="/emner/inf2020" element={<INF2020 />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/defang" element={<Defang />} />
          <Route path="/projects/boligpriser" element={<Boligpriser />} />
          <Route path="/projects/sjaa" element={<Sjaa />} />
          <Route path="/personvern" element={<Personvern />} />
          <Route path="/contact" element={<Navigate to="/om-meg" replace />} />
          <Route path="/about" element={<Navigate to="/om-meg" replace />} />
          <Route path="*" element={<NotFound />} />
        </TransitionRoutes>
        </ErrorBoundary>
        </main>

        <footer className="border-t border-divider mt-8 py-6 px-4">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-default-500">
            <span>© {new Date().getFullYear()} Kristian Martin Tvenning</span>
            <Link to="/personvern" className="hit-slop hover:text-foreground underline">Personvern</Link>
          </div>
        </footer>

      </div>
  );
}

function App() {
  return (
      <ThemeProvider>
        <HeroUIProvider>
          <Router>
            <MathJaxContext config={{ tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']] } }}>
              <MotionConfig reducedMotion="user">
                <AppContent />
              </MotionConfig>
            </MathJaxContext>
          </Router>
        </HeroUIProvider>
      </ThemeProvider>
  );
}

export default App;
