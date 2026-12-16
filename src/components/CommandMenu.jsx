import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, ModalContent } from '@heroui/react';
import { useBackToClose } from '../hooks/useOverlay';

const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
const kbd = 'rounded border border-default-300 px-1.5 py-0.5 text-xs font-sans text-default-500';

// Hurtigmeny: Ctrl+K (⌘K på Mac) og skriv hvor du vil.
function CommandMenu({ items }) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const listRef = useRef(null);
    const navigate = useNavigate();

    const close = () => setOpen(false);
    const show = () => { setQuery(''); setActive(0); setOpen(true); };
    useBackToClose(open, close);

    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setQuery('');
                setActive(0);
                setOpen((o) => !o);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const needle = query.trim().toLowerCase();
    const matches = items.filter((item) => item.label.toLowerCase().includes(needle));

    useEffect(() => {
        listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }, [active, open]);

    const go = (item) => {
        if (!item) return;
        close();
        if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer');
        else navigate(item.path);
    };

    const onKeyDown = (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const step = e.key === 'ArrowDown' ? 1 : -1;
            if (matches.length) setActive((i) => (i + step + matches.length) % matches.length);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            go(matches[active]);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={show}
                aria-label="Søk på siden"
                aria-keyshortcuts="Control+K Meta+K"
                className="hit-slop flex items-center gap-2 rounded-full bg-content2 p-2 text-foreground hover:bg-content3"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                <kbd className={`${kbd} hidden md:inline`}>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
            </button>

            <Modal isOpen={open} onOpenChange={setOpen} placement="top" hideCloseButton classNames={{ wrapper: 'z-[9999]', backdrop: 'z-[9998]' }}>
                <ModalContent className="bg-content1 text-foreground">
                    <input
                        autoFocus
                        value={query}
                        onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                        onKeyDown={onKeyDown}
                        placeholder="Hvor vil du?"
                        role="combobox"
                        aria-label="Søk etter side eller emne"
                        aria-expanded="true"
                        aria-controls="command-list"
                        aria-activedescendant={matches[active] ? `command-${active}` : undefined}
                        className="w-full border-b border-divider bg-transparent p-4 text-base outline-none"
                    />
                    <ul ref={listRef} id="command-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                        {matches.map((item, i) => (
                            <li
                                key={item.label}
                                id={`command-${i}`}
                                role="option"
                                aria-selected={i === active}
                                onPointerMove={() => setActive(i)}
                                onClick={() => go(item)}
                                className={`cursor-pointer rounded-lg px-3 py-2 ${i === active ? 'bg-primary text-primary-foreground' : ''}`}
                            >
                                {item.label}
                            </li>
                        ))}
                        {!matches.length && <li className="px-3 py-2 text-default-500">Ingen treff på søket.</li>}
                    </ul>
                    <div className="hidden md:flex gap-4 border-t border-divider px-4 py-2 text-xs text-default-500">
                        <span><kbd className={kbd}>↑</kbd> <kbd className={kbd}>↓</kbd> for å velge</span>
                        <span><kbd className={kbd}>Enter</kbd> for å åpne</span>
                        <span><kbd className={kbd}>Esc</kbd> for å lukke</span>
                    </div>
                </ModalContent>
            </Modal>
        </>
    );
}

export default CommandMenu;
