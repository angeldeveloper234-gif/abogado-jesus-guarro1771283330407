export function Footer() {
    return (
        <footer className="bg-[#0F1216] text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <h3 className="text-2xl font-display font-bold text-white tracking-widest uppercase mb-6">
                    ABOGADO <span className="text-primary italic">JESÚS GUARRO</span>
                </h3>
                
                <p className="text-zinc-500 font-sans font-light mb-10 max-w-md mx-auto">
                    Justicia y compromiso. Soluciones legales estratégicas en Guadalajara.
                </p>

                <div className="flex justify-center gap-8 mb-12">
                    <a href="#features" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Servicios</a>
                    <a href="#stats" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Experiencia</a>
                    <a href="#contact" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-primary transition-colors">Contacto</a>
                </div>

                <div className="pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-bold">
                    <p>© {new Date().getFullYear()} Abogado Jesús Guarro. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
