import { motion } from "framer-motion";
import { Scale, Users, Building2 } from "lucide-react";

const features = [
    {
        icon: Scale,
        title: "Derecho Civil",
        description: "Resolución de conflictos y protección de patrimonio con estrategias sólidas."
    },
    {
        icon: Users,
        title: "Derecho Familiar",
        description: "Divorcios, custodias y testamentos manejados con empatía y profesionalismo."
    },
    {
        icon: Building2,
        title: "Asesoría Corporativa",
        description: "Blindaje legal integral para su negocio en Guadalajara."
    }
];

export function Features() {
    return (
        <section className="py-24 bg-background text-white relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <p className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Nuestros Servicios
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display mb-6">
                        Áreas de <span className="text-primary italic">Práctica</span>
                    </h2>
                    <div className="w-24 h-[1px] bg-primary/30 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group flex flex-col p-10 bg-[#002D62]/10 backdrop-blur-sm rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-500 hover:bg-[#002D62]/20"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-500">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-display mb-4 text-white group-hover:text-primary transition-colors">{feature.title}</h3>
                            <p className="text-zinc-400 font-sans font-light leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
