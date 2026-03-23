import { Hero, Gallery, Products, Roadmap, Stats, Features, Testimonials, CTA, Contact, FAQ } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { SEO } from "@/components/ui/SEO";
import { config } from "@/config";

export function Home() {
    const { branding, features } = config;

    return (
        <main className="relative selection:bg-[#E07B2A] selection:text-black">
            <SEO 
                description={`Especialistas en ${branding.trade}. Técnicos certificados en ${branding.trade}. ${branding.slogan}.`}
                keywords={`${branding.name}, reparación, mantenimiento, línea blanca, informática`}
            />
            <Hero />
            {features.showStats && <Stats />}
            <Features />
            {features.showGallery && <Gallery />}
            {features.showProducts && <Products />}
            <Roadmap />
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            {features.showFAQ && <FAQ />}

            {/* Features */}
            <CustomCursor />
        </main>
    );
}
