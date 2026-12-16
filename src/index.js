import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './clickOrigin';
import App from './App';
import {HeroUIProvider} from "@heroui/system";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <HeroUIProvider>
            <App />
        </HeroUIProvider>
    </React.StrictMode>

);
