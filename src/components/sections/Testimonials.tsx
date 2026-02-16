import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        name: "Laura L",
        role: "Cliente Verificado",
        text: "Excelente servicio, muy profesional y atento. Resolvieron mi caso con total transparencia."
    },
    {
        name: "Jesus Guarro",
        role: "Cliente",
        text: "Atención personalizada y resultados efectivos. Altamente recomendado en Guadalajara."
    }
];

export function Testimonials() {
    return (
        <section className="py-24 bg-[#002D62]/5 text-white relative border-t border-white/5">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Testimonios
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display mb-6">
                        Voces de <span className="text-primary italic">Confianza</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-10 rounded-3xl bg-[#0F1216] border border-white/10 relative overflow-hidden group hover:border-primary/20 transition-all"
                        >
                            <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16 group-hover:text-primary/10 transition-colors" />
                            
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-primary text-primary" />
                                ))}
                            </div>

                            <p className="text-lg text-zinc-300 font-sans font-light italic mb-8 leading-relaxed">
                                "{item.text}"
                            </p>

                            <div>
                                <h4 className="font-display text-xl text-white">{item.name}</h4>
                                <p className="text-primary text-xs uppercase tracking-widest font-bold mt-1">{item.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
