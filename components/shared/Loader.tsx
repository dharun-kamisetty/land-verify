"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function VerificationLoader() {
    const messages = [
        "Connecting to Land Registry Database...",
        "Verifying Survey Number...",
        "Scanning High Court Records...",
        "Checking Encumbrances...",
        "Calculating Trust Score...",
    ];

    const [currentMessage, setCurrentMessage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentMessage((prev) => (prev + 1) % messages.length);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center space-y-6 py-12">
            <div className="relative h-20 w-20">
                <motion.div
                    className="absolute inset-0 rounded-full border-t-2 border-emerald-500"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute inset-2 rounded-full border-t-2 border-blue-500 opacity-70"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-400">
                    AI
                </span>
            </div>

            <motion.p
                key={currentMessage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-lg font-medium text-slate-600"
            >
                {messages[currentMessage]}
            </motion.p>
        </div>
    );
}
