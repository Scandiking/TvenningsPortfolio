import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const spring = { stiffness: 220, damping: 15, mass: 0.4 };

// Knappen lener seg mot musepekeren, og teksten litt lenger enn knappen.
function Magnetic({ children }) {
    const reduceMotion = useReducedMotion();
    const x = useSpring(useMotionValue(0), spring);
    const y = useSpring(useMotionValue(0), spring);
    const labelX = useTransform(x, (v) => v * 0.5);
    const labelY = useTransform(y, (v) => v * 0.5);

    const move = (e) => {
        if (reduceMotion || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    // Ytterste element står i ro, så treffområdet ikke flytter seg under pekeren.
    return (
        <span className="inline-block" onPointerMove={move} onPointerLeave={reset}>
            <motion.span className="inline-block" style={{ x, y }}>
                {React.cloneElement(children, {
                    children: (
                        <motion.span className="inline-block" style={{ x: labelX, y: labelY }}>
                            {children.props.children}
                        </motion.span>
                    ),
                })}
            </motion.span>
        </span>
    );
}

export default Magnetic;
