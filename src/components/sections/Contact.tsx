import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section className="py-24 bg-background text-white border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                            Contacto
                        </p>
                        <h2 className="text-4xl md:text-6xl font-display mb-8">
                            Hablemos de su <span className="text-primary italic">Caso</span>
                        </h2>
                        <p className="text-zinc-400 text-lg font-light mb-12 max-w-md">
                            Visítenos en nuestras oficinas en Analco o contáctenos directamente para una evaluación inicial.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#002D62]/30 flex items-center justify-center shrink-0 text-primary">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-2">Ubicación</h4>
                                    <p className="text-zinc-500 font-light leading-relaxed">
                                        C. Gante 579, Analco,<br />
                                        44460 Guadalajara, Jal., México
                                    </p>
                                    <a 
                                        href="https://www.google.com/maps/search/?api=1&query=C.+Gante+579,+Analco,+44460+Guadalajara,+Jal.,+México" 
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="text-primary text-xs uppercase tracking-widest font-bold mt-2 inline-flex items-center gap-2 hover:underline"
                                    >
                                        Ver en Mapa <ExternalLink size={12} />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#002D62]/30 flex items-center justify-center shrink-0 text-primary">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-2">Teléfono</h4>
                                    <p className="text-zinc-500 font-light">+52 33 2239 8156</p>
                                    <a href="tel:+523322398156" className="text-primary text-xs uppercase tracking-widest font-bold mt-2 inline-block hover:underline">
                                        Llamar Ahora
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[#002D62]/30 flex items-center justify-center shrink-0 text-primary">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h4 className="text-white font-display text-lg mb-2">Email</h4>
                                    <p className="text-zinc-500 font-light">contacto@abogadojesusguarro.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-[500px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
                    >
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.076353346624!2d-103.3455!3d20.6667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDQwJzAwLjEiTiAxMDPCsDIwJzQzLjgiVw!5e0!3m2!1ses!2smx!4v1620000000000!5m2!1ses!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy"
                            title="Mapa de Ubicación"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
