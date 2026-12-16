import React, { useLayoutEffect, useRef, useState } from 'react';
import { Tabs, Tab } from '@heroui/tabs';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Drop-in replacement for <div className="flex w-full flex-col"><Tabs>...</Tabs></div>.
 * Animates tab content on page load and on every tab switch.
 *
 * Usage: same as HeroUI Tabs, pass <Tab key="foo" title="Bar">content</Tab> as children.
 * All extra props are forwarded to the underlying <Tabs> component.
 */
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

    const activeTab = tabs.find((tab) => getKey(tab) === String(selected));

    return (
        <div ref={wrapperRef} className="flex w-full flex-col">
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
            <AnimatePresence mode="wait">
                <motion.div
                    key={selected}
                    className="mt-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                    {activeTab?.props?.children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

export default AnimatedTabs;
