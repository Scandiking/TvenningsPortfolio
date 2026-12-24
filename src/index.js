import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './clickOrigin';
import App from './App';
import {HeroUIProvider} from "@heroui/system";

// Oppfriskning skal åpne siden øverst, ikke der man var. Settes tilbake etter lasting,
// så tilbake og frem i nettleseren fortsatt husker posisjonen.
window.addEventListener('beforeunload', () => { window.history.scrollRestoration = 'manual'; });
window.addEventListener('load', () => setTimeout(() => { window.history.scrollRestoration = 'auto'; }));

const root =ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <HeroUIProvider>
            <App />
        </HeroUIProvider>
    </React.StrictMode>

);
