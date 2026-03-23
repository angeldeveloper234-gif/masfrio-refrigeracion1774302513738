// ============================================================
// CONFIG.TS — Riviera Cool-Tech (HVAC & Refrigeration)
// ============================================================

export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    // ─── Identidad del Negocio ───────────────────────────────
    branding: {
        name: "Riviera Cool-Tech",
        slogan: "Ingeniería en Climatización y Refrigeración",
        logo: "COOL-TECH",
        trade: "HVAC & Refrigeration Services",
    },

    // ─── Servicios Externos ─────────────────────────────────
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // ─── Links Externos ─────────────────────────────────────
    bookingUrl: "#contact",
    paymentLink: "",
    googleMapsReviewUrl: "",

    // ─── Contenido Dinámico ─────────────────────────────────
    dynamicContent: {
        city: "Playa del Carmen",
        localAnchor: "Riviera Maya",
        stats: {
            projectsDone: 850,
            experienceYears: 12,
            happyClients: 600
        },
        specialization: {
            title: "Climatización",
            pain: "Fallas Críticas",
            ego: "Ingenieros Certificados",
            hook: "Diagnóstico Preciso"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico Técnico",
                desc: "Evaluación in-situ con herramientas de medición térmica y eléctrica para identificar la raíz del fallo."
            },
            {
                step: "02",
                title: "Estrategia de Solución",
                desc: "Propuesta técnica detallada con refacciones originales y plan de mantenimiento correctivo."
            },
            {
                step: "03",
                title: "Resolución y Garantía",
                desc: "Ejecución de la reparación bajo estándares industriales y entrega de garantía por escrito."
            }
        ],
        pricing: {
            basic: "Diagnóstico desde $500 MXN",
            comprehensive: "Cotización a medida",
            retainer: "Pólizas de Mantenimiento"
        }
    },

    // ─── Servicios Ofrecidos ────────────────────────────────
    services: [
        {
            id: "01",
            icon: "❄️",
            title: "Mantenimiento Preventivo",
            problem: "¿Tu equipo consume demasiada energía?",
            agitation: "La falta de limpieza reduce la eficiencia hasta un 40% y acorta la vida útil del compresor.",
            solve: "Limpieza profunda de serpentines, verificación de presiones y ajuste de componentes eléctricos.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "🔧",
            title: "Reparación de A/C",
            problem: "¿El aire no enfría o gotea?",
            agitation: "El calor en la Riviera Maya no perdona. Un equipo fallando afecta tu confort y productividad.",
            solve: "Diagnóstico y reparación de fugas, cambio de tarjetas y reemplazo de compresores.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "⚡",
            title: "Cargas Térmicas",
            problem: "¿Problemas de rendimiento?",
            agitation: "Una carga de gas incorrecta puede dañar irreversiblemente el sistema.",
            solve: "Carga de refrigerante con báscula de precisión y corrección de fugas en el sistema.",
            price: "pricing.comprehensive"
        },
        {
            id: "04",
            icon: "🏭",
            title: "Refrigeración Comercial",
            problem: "¿Cámaras frías fuera de rango?",
            agitation: "La pérdida de cadena de frío significa pérdidas económicas directas para tu negocio.",
            solve: "Atención prioritaria a restaurantes y hoteles. Mantenimiento a cuartos fríos y congeladores.",
            price: "pricing.retainer"
        }
    ],

    // ─── Testimoniales ──────────────────────────────────────
    testimonials: [
        {
            name: "Arq. Roberto Méndez",
            role: "Gerente de Mantenimiento Hotelero",
            text: "Riviera Cool-Tech ha sido nuestro aliado estratégico. Su respuesta en emergencias de cámaras frías es impecable.",
            tags: ["Industrial", "Rapidez"]
        },
        {
            name: "Lucía Fernández",
            role: "Propietaria Airbnb",
            text: "Mis huéspedes se quejaban del aire acondicionado. El equipo diagnosticó el problema real que otros no vieron.",
            tags: ["Residencial", "Honestidad"]
        },
        {
            name: "Carlos Dávila",
            role: "Restaurante El Puerto",
            text: "Profesionalismo puro. Llegaron a la hora acordada y repararon la vitrina refrigerada sin interrumpir el servicio.",
            tags: ["Comercial", "Eficacia"]
        }
    ],

    // ─── Datos del Contacto ─────────────────────────────────
    demoUser: {
        name: "Servicio Técnico",
        email: "contacto@rivieracooltech.com",
        whatsapp: "+529841783319"
    },

    // ─── Configuración de Secciones ─────────────────────────
    features: {
        showGallery: true,
        showProducts: false, // Inactive per blueprint
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },

    // ─── Galería ────────────────────────────────────────────
    gallery: [
        {
            title: "Mantenimiento Chiller",
            category: "Industrial",
            image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Instalación VRF",
            category: "Comercial",
            image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Reparación Minisplit",
            category: "Residencial",
            image: "https://images.unsplash.com/photo-1621905252507-b35239d33fd3?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Cuarto Frío",
            category: "Restaurante",
            image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop"
        }
    ],

    // ─── Productos (Inactivo pero requerido por TS) ─────────
    products: []
};
