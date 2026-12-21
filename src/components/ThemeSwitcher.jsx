import React from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from '../context/ThemeProvider';

// Det nye temaet vokser fram som en sirkel fra knappen. Uten View Transitions,
// eller med redusert bevegelse, byttes temaet med en gang.
function revealTheme(button, dark, apply) {
    const root = document.documentElement;
    const unchanged = root.classList.contains('dark') === dark;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (unchanged || reduceMotion || !document.startViewTransition) return apply();

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    // Sirkelen animeres i CSS, så den klipper allerede i første bilde.
    root.style.setProperty('--reveal-x', `${x}px`);
    root.style.setProperty('--reveal-y', `${y}px`);
    root.style.setProperty('--reveal-r', `${radius}px`);
    root.classList.add('theme-reveal');
    const transition = document.startViewTransition(() => {
        root.classList.toggle('dark', dark);
        flushSync(apply);
    });
    transition.ready.catch(() => {});
    transition.finished.finally(() => root.classList.remove('theme-reveal'));
}

const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className="relative">
            <button
                className="hit-slop p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={(e) => {
                    // Roter gjennom temaene: light -> dark -> system -> light
                    const nextTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
                    const dark = nextTheme === 'system'
                        ? window.matchMedia('(prefers-color-scheme: dark)').matches
                        : nextTheme === 'dark';
                    revealTheme(e.currentTarget, dark, () => setTheme(nextTheme));
                }}
                aria-label="Bytt tema"
            >
                <span key={theme} className="theme-squash block">
                {/* Ikon for lyst tema */}
                {theme === 'light' && (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                    </svg>
                )}

                {/* Ikon for mørkt tema */}
                {theme === 'dark' && (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                    </svg>
                )}

                {/* Ikon for systemtema */}
                {theme === 'system' && (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
                    </svg>
                )}
                </span>
            </button>
        </div>
    );
};

export default ThemeSwitcher;
