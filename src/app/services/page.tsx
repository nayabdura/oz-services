import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import { services } from "@/lib/services-data";
import ServiceCard from "@/components/ServiceCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Auto Repair Services in Orlando, FL | Oz Services Group",
    description: "Complete auto repair services in Orlando, FL. Engine repair, brakes, AC service, transmission repairs, and more. Certified mechanics with flat-rate pricing.",
    alternates: { canonical: "https://www.ozservices.org/services" }
};

export default function ServicesPage() {
    return (
        <main>
            {/* HERO */}
            <section className="section-gray" style={{ paddingTop: "120px", paddingBottom: "4rem" }}>
                <div className="container-wide">
                    <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
                        <div className="section-label">
                            <Wrench size={14} /> Full Service Auto Repair
                        </div>
                        <h1 className="hero-title" style={{ marginBottom: "1.5rem" }}>
                            Our <span className="accent-text">Services</span>
                        </h1>
                        <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7 }}>
                            From routine maintenance to complex engine rebuilds, our certified mechanics handle all aspects of auto repair for domestic and imported vehicles.
                        </p>
                    </div>
                </div>
            </section>

            {/* SERVICES GRID */}
            <section className="section-white" style={{ padding: "6rem 0" }}>
                <div className="container-wide">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
                        {services.map((service, i) => (
                            <div key={service.slug} className="fade-up" style={{ animationDelay: `${(i % 3) * 0.1}s` }}>
                                <ServiceCard service={service} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GUARANTEE */}
            <section className="section-gray" style={{ padding: "5rem 0" }}>
                <div className="container-narrow">
                    <div className="card fade-up" style={{ padding: "3rem", display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "center" }}>
                        <div>
                            <div style={{ display: "flex", gap: "0.5rem", color: "var(--accent)", marginBottom: "1rem" }}>
                                <ShieldCheck size={28} />
                            </div>
                            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, fontFamily: "'Outfit', sans-serif", marginBottom: "1rem" }}>
                                The Oz Services Guarantee
                            </h2>
                            <p style={{ color: "var(--text-sec)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                                We stand behind our work. All major repairs come with a standard 12-month / 12,000-mile warranty on parts and labor. If something isn't right, we'll fix it.
                            </p>
                            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                                {["ASE Certified Techs", "Quality Parts", "Transparent Pricing"].map(t => (
                                    <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text)", fontWeight: 600, fontSize: "0.875rem" }}>
                                        <CheckCircle2 size={16} className="accent-text" /> {t}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ display: "none" /* hide on small screens */ }} className="desktop-only">
                            {/* Place holder for a badge */}
                            <div style={{ width: 140, height: 140, borderRadius: "50%", background: "var(--accent-light)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "0.5rem" }}>
                                <span style={{ fontSize: "1.5rem", fontWeight: 900 }}>12mo</span>
                                <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Warranty</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
                @media (min-width: 768px) { .desktop-only { display: flex !important; } }
            `}</style>

            <CTABanner />
        </main>
    );
}
