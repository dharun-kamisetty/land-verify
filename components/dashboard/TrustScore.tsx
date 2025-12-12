"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TrustScoreProps {
    score: number;
}

export function TrustScore({ score }: TrustScoreProps) {
    const [displayScore, setDisplayScore] = useState(0);

    useEffect(() => {
        const controls = { value: 0 };
        // Simple counter animation using interval for numbers
        let start = 0;
        const end = score;
        const duration = 1500;
        const incrementTime = 30;
        const step = Math.ceil(end / (duration / incrementTime));

        const timer = setInterval(() => {
            start += step;
            if (start > end) start = end;
            setDisplayScore(start);
            if (start === end) clearInterval(timer);
        }, incrementTime);

        return () => clearInterval(timer);
    }, [score]);

    const getColor = (s: number) => {
        if (s >= 80) return "text-emerald-600 stroke-emerald-500";
        if (s >= 50) return "text-amber-500 stroke-amber-500";
        return "text-rose-500 stroke-rose-500";
    };

    const circumference = 2 * Math.PI * 45; // r=45
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center p-6">
            <div className="relative h-48 w-48">
                {/* Background Circle */}
                <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle
                        className="text-slate-100"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        r="45"
                        cx="50"
                        cy="50"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        className={cn("transition-all duration-1000", getColor(score).split(" ")[1])}
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="transparent"
                        r="45"
                        cx="50"
                        cy="50"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        style={{ strokeDasharray: circumference }}
                    />
                </svg>

                {/* Number */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={cn("text-5xl font-bold transition-colors", getColor(score).split(" ")[0])}>
                        {displayScore}
                    </span>
                    <span className="text-sm font-medium text-slate-400">TRUST SCORE</span>
                </div>
            </div>
        </div>
    );
}
