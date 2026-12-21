import React, { useState } from 'react';
import { motion } from 'framer-motion';

function AnimatedPage({ children, className }) {
    // Ved bildeovergang må siden stå i ro fra start, ellers lander bildet feil.
    const [still] = useState(() => Boolean(document.documentElement.dataset.hero));

    return (
        <motion.div
            className={className}
            initial={still ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
}

export default AnimatedPage;
