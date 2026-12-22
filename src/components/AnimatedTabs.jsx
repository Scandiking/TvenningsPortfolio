import React, { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Tabs, Tab } from '@heroui/tabs';
import { motion } from 'framer-motion';

/**
 * Drop-in replacement for <div className="flex w-full flex-col"><Tabs>...</Tabs></div>.
 * Animates tab content on page load and on every tab switch.
 * Every tab but the last gets a "Neste" button under its content.
 * The last one links back to the list of projects or courses.
 *
 * Usage: same as HeroUI Tabs, pass <Tab key="foo" title="Bar">content</Tab> as children.
 * All extra props are forwarded to the underlying <Tabs> component.
 */
const BUTTON = 'mt-4 w-full sm:w-auto sm:self-end px-4 py-3 rounded-lg border border-default-300 text-foreground text-sm font-medium hover:bg-content2 active:scale-[0.98] transition';

function AnimatedTabs({ children, defaultSelectedKey, ...tabsProps }) {
    const tabs = React.Children.toArray(children);

    // React prefixes keys with ".$" in Children.toArray — strip it to get the real key string
    const getKey = (child) => String(child.key).replace(/^\.\$/, '');

    const firstKey = tabs.length > 0 ? getKey(tabs[0]) : '';
    const [selected, setSelected] = useState(defaultSelectedKey ?? firstKey);

    const wrapperRef = useRef(null);

    // Måler valgt fane og flytter pillen (tegnet i index.css) dit.
    useLayoutEffect(() => {
        const list = wrapperRef.current?.querySelector('[role="tablist"]');
        if (!list) return undefined;
        const move = () => {
            const tab = list.querySelector('[role="tab"][aria-selected="true"]');
            if (!tab) return;
            const previous = parseFloat(list.style.getPropertyValue('--pill-left'));
            if (!Number.isNaN(previous) && previous !== tab.offsetLeft) {
                list.dataset.dir = tab.offsetLeft > previous ? 'right' : 'left';
            }
            list.style.setProperty('--pill-left', `${tab.offsetLeft}px`);
            list.style.setProperty('--pill-right', `${tab.offsetLeft + tab.offsetWidth}px`);
        };
        move();
        const observer = new ResizeObserver(move);
        list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));
        return () => observer.disconnect();
    }, [selected]);

    const activeIndex = tabs.findIndex((tab) => getKey(tab) === String(selected));
    const activeTab = tabs[activeIndex];
    const nextTab = tabs[activeIndex + 1];

    // Bytter til neste del og ruller opp til fanelinjen, så man leser videre derfra.
    const { pathname } = useLocation();
    const back = pathname.startsWith('/projects/')
        ? { to: '/projects', label: 'Tilbake til prosjekter' }
        : { to: '/emner', label: 'Tilbake til emner' };

    const goToNext = () => {
        flushSync(() => setSelected(getKey(nextTab)));
        const wrapper = wrapperRef.current;
        wrapper.scrollIntoView({ behavior: 'instant', block: 'start' });
        const list = wrapper.querySelector('[role="tablist"]');
        const tab = list?.querySelector('[role="tab"][aria-selected="true"]');
        if (!tab) return;
        // På smale skjermer kan valgt fane ligge utenfor fanelinjen.
        list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
        tab.focus({ preventScroll: true });
    };

    return (
        <div ref={wrapperRef} className="flex w-full flex-col scroll-mt-[5.5rem]">
            <Tabs
                {...tabsProps}
                classNames={{ tabList: 'pill-tabs', cursor: 'hidden' }}
                selectedKey={selected}
                onSelectionChange={(key) => setSelected(String(key))}
            >
                {tabs.map((tab) => (
                    <Tab key={getKey(tab)} title={tab.props.title} />
                ))}
            </Tabs>
                <motion.div
                    key={selected}
                    className="mt-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                    {activeTab?.props?.children}
                </motion.div>
                {nextTab ? (
                    <button type="button" onClick={goToNext} className={BUTTON}>
                        Neste: {nextTab.props.title}
                    </button>
                ) : (
                    <Link to={back.to} state={{ top: true }} className={`${BUTTON} text-center`}>
                        {back.label}
                    </Link>
                )}
        </div>
    );
}

export default AnimatedTabs;
