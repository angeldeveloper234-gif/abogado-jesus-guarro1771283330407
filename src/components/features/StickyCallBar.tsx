import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- CONFIGURATION ---
const PHONE_NUMBER = "+523322398156";
const WHATSAPP_URL = "https://wa.me/523322398156";

export function StickyCallBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1216]/95 backdrop-blur-lg border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
            <Button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none shadow-lg shadow-green-900/20 font-bold uppercase tracking-wider text-xs"
                onClick={() => window.open(WHATSAPP_URL, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#D4AF37] hover:bg-[#C6A87C] text-black border-none shadow-lg shadow-yellow-900/20 font-bold uppercase tracking-wider text-xs"
                onClick={() => window.location.href = `tel:${PHONE_NUMBER}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}
