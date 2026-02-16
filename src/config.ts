export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "58646948-ada3-40d6-982a-5b1931b355cb",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=C.+Gante+579,+Analco,+44460+Guadalajara,+Jal.,+México",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        ui: {
            title: "Asistente Legal",
            subtitle: "Abogado Jesús Guarro",
            placeholder: "Describa su situación legal...",
            launcherLabel: "Ayuda Legal",
            footerText: "Asesoría Ética | Guadalajara",
            avatarUrl: "", // Default icon
            primaryColor: "bg-[#D4AF37] hover:bg-[#C6A87C]",
            gradient: "from-[#D4AF37] to-[#002D62]",
            accentColor: "bg-red-600",
            hookMessages: [
                '¿Necesitas ayuda legal?',
                'Consulta gratuita aquí',
                'Expertos en Derecho Civil y Familiar'
            ]
        },
        messages: {
            welcome: "Bienvenido al despacho del Abogado Jesús Guarro. ¿En qué asunto legal podemos asistirle hoy?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Por favor reintente.",
            fallback: "No he podido procesar eso. ¿Podría ser más específico?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Dynamic Content (Premium Architecture)
    dynamicContent: {
        city: "Guadalajara",
        localAnchor: "Analco",
        stats: {
            projectsCompleted: 98, // Using for Success Rate %
            experienceYears: 15,
            revenueImpact: "5.0" // Using for Rating
        },
        specialization: {
            title: "Integral",
            pain: "Tranquilidad",
            ego: "Defensa",
            hook: "Asesoría Legal"
        },
        roadmap: [],
        pricing: {}
    },

    // Expanded Testimonials
    testimonials: [
        {
            name: "Laura L",
            role: "Cliente Verificado",
            text: "Excelente servicio, muy profesional y atento. Resolvieron mi caso con total transparencia.",
            tags: ["Profesionalismo", "Transparencia"]
        },
        {
            name: "Jesus Guarro",
            role: "Cliente",
            text: "Atención personalizada y resultados efectivos. Altamente recomendado en Guadalajara.",
            tags: ["Efectividad", "Confianza"]
        }
    ],

    // Demo User Data
    demoUser: {
        name: "Visitante",
        email: "",
        whatsapp: ""
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};
