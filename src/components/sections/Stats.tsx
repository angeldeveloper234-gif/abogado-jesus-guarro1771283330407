import React from 'react';
import { motion } from 'framer-motion';

export function Stats() {
    const data = [
        { label: "Valoración", value: "5.0", suffix: "★" },
        { label: "Experiencia", value: "15", suffix: "+ Años" },
        { label: "Casos Éxito", value: "98", suffix: "%" }
    ];

    return (
        <section className="py-20 bg-[#002D62]/10 border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {data.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="text-center md:text-left border-l-2 border-primary/20 pl-8"
                        >
                            <p className="text-zinc-500 font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                                {item.label}
                            </p>
                            <div className="flex items-baseline">
                                <span className="text-6xl md:text-7xl font-display font-bold text-white tracking-tighter">
                                    {item.value}
                                </span>
                                <span className="text-4xl md:text-5xl font-display font-medium text-primary ml-2">
                                    {item.suffix}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
