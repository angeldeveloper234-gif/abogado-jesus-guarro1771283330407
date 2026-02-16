import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-background">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
                    alt="Abogado Jesús Guarro"
                    className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1216] via-[#0F1216]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1216] via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-4 mb-10 overflow-hidden">
                            <div className="h-[1px] w-12 bg-primary"></div>
                            <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold whitespace-nowrap">
                                Abogado Jesús Guarro
                            </p>
                        </div>

                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-8">
                            Asesoría Legal <br />
                            <span className="gold-text-gradient italic">Integral</span> en Guadalajara
                        </h1>

                        <div className="max-w-2xl">
                            <TextReveal className="text-xl md:text-2xl text-zinc-400 font-sans font-light leading-relaxed mb-10">
                                Su Tranquilidad es Nuestra Prioridad. Soluciones legales estratégicas en el corazón de Analco. Ética, experiencia y resultados.
                            </TextReveal>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <Button
                            size="lg"
                            className="bg-primary hover:bg-[#C6A87C] text-black rounded-none px-12 py-8 text-sm tracking-widest uppercase font-bold shadow-[0_20px_40px_-15px_rgba(212,175,55,0.3)] group"
                            onClick={() => window.location.href = 'tel:+523322398156'}
                        >
                            Llamar Ahora
                            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </Button>
                        
                        <div className="flex items-center gap-3 text-zinc-500 font-sans text-sm tracking-wide px-4">
                            <MapPin size={16} className="text-primary" />
                            <span>Analco, Guadalajara, Jal.</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
