import {
    Navbar,
    Hero,
    Features,
    Stats,
    Testimonials,
    Contact,
    Footer
} from "@/components/sections";

import { LegalBotWidget } from "@/components/features/LegalBotWidget";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import { CustomCursor } from "@/components/features/CustomCursor";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { config } from "@/config";

export function Home() {
    return (
        <main className="bg-background text-foreground relative overflow-x-hidden">
            <div className="noise-bg" />
            
            <Navbar />
            
            <div id="hero">
                <Hero />
            </div>
            
            <div id="stats">
                <Stats />
            </div>
            
            <div id="features">
                <Features />
            </div>
            
            <div id="testimonials">
                <Testimonials />
            </div>
            
            <div id="contact">
                <Contact />
            </div>
            
            <Footer />

            {/* Mobile Protocol: Sticky Bar + Floating Chatbot */}
            <StickyCallBar />
            
            <LegalBotWidget
                webhookUrl={config.chatbot.webhookUrl}
                clientId={config.landingClientId}
            />

            <CustomCursor />
            
            <div className="fixed top-6 right-6 z-50 hidden md:block">
                <ThemeToggle />
            </div>
        </main>
    );
}
