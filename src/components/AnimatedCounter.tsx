"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
    target: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
}

export default function AnimatedCounter({ target, suffix = "", prefix = "", duration = 2000 }: CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasStarted) {
                    setHasStarted(true);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;
        const startTime = Date.now();
        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress === 1) {
                clearInterval(interval);
                setCount(target);
            }
        }, 16);
        return () => clearInterval(interval);
    }, [hasStarted, target, duration]);

    return (
        <span ref={ref} className="stat-number">
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}
