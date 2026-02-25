import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, CheckCircle, ArrowRight, CalendarCheck, Wrench, ShieldAlert } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import CTABanner from "@/components/CTABanner";
import ServiceCard from "@/components/ServiceCard";
import {
    services,
    getServiceBySlug,
    getRelatedServices,
    getAllServiceSlugs,
} from "@/lib/services-data";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return {};

    return {
        title: service.metaTitle,
        description: service.metaDescription,
        keywords: service.keywords,
        alternates: { canonical: `https://www.ozservices.org/services/${slug}` },
        openGraph: {
            title: service.metaTitle,
            description: service.metaDescription,
            url: `https://www.ozservices.org/services/${slug}`,
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: service.metaTitle,
            description: service.metaDescription,
        },
    };
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) return notFound();

    const relatedServices = getRelatedServices(service.relatedServices);

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.name,
        description: service.fullDescription,
        provider: {
            "@type": "AutoRepair",
            name: "Oz Services Group",
            telephone: "+14077938143",
            url: "https://www.ozservices.org",
        },
        areaServed: {
            "@type": "City",
            name: "Orlando",
            sameAs: "https://en.wikipedia.org/wiki/Orlando,_Florida",
        },
        url: `https://www.ozservices.org/services/${slug}`,
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ozservices.org" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://www.ozservices.org/services" },
            { "@type": "ListItem", position: 3, name: service.name, item: `https://www.ozservices.org/services/${slug}` },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            {/* ── HERO ── */}
            <section style={{ paddingTop: "140px", paddingBottom: "5rem" }} className="section-gray">
                <div className="container-narrow">
                    {/* Breadcrumb */}
                    <div className="breadcrumb" style={{ marginBottom: "2rem" }}>
                        <Link href="/">Home</Link>
                        <span className="breadcrumb-sep">/</span>
                        <Link href="/services">Services</Link>
                        <span className="breadcrumb-sep">/</span>
                        <span className="accent-text" style={{ fontWeight: 600 }}>{service.name}</span>
                    </div>

                    <div style={{ display: "flex", alignItems: "flex-start", gap: "2rem", flexWrap: "wrap" }}>
                        <div style={{ flex: 1, minWidth: 250 }}>
                            <div className="section-label" style={{ display: "inline-flex", marginBottom: "0.75rem" }}>
                                <Wrench size={14} /> Expert Service
                            </div>
                            <h1 className="hero-title" style={{ marginBottom: "1.5rem" }}>
                                {service.heroKeyword}
                            </h1>
                            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 650, marginBottom: "2rem" }}>
                                {service.fullDescription}
                            </p>
                            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                                <a href="tel:4077938143" className="btn-primary">
                                    <Phone size={18} /> Call (407) 793-8143
                                </a>
                                <Link href="/contact#booking" className="btn-secondary">
                                    <CalendarCheck size={18} /> Book Now
                                </Link>
                            </div>
                        </div>

                        {/* LARGE ICON CARD */}
                        <div className="card fade-up" style={{ width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", border: "1px solid var(--border)" }}>
                            <div style={{ transform: "scale(2.5)", color: "var(--accent)" }}>
                                {service.icon}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ padding: "5rem 0" }} className="section-white">
                <div className="container-narrow">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem", alignItems: "start" }}>
                        <div>
                            <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "1.25rem" }}>
                                Signs You Need <span className="accent-text">{service.name}</span>
                            </h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                {service.signs.map((sign) => (
                                    <div key={sign} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                                        <CheckCircle size={16} style={{ color: "var(--accent)", flexShrink: 0, marginTop: 3 }} />
                                        <span style={{ color: "var(--text-sec)", fontSize: "0.95rem" }}>{sign}</span>
                                    </div>
                                ))}
                            </div>

                            <div
                                style={{
                                    marginTop: "2.5rem",
                                    padding: "1.5rem",
                                    background: "#FEF2F2",
                                    border: "1px solid #FECACA",
                                    borderRadius: 14,
                                }}
                            >
                                <p style={{ color: "#DC2626", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <ShieldAlert size={16} /> Don't Wait Until It's Too Late
                                </p>
                                <p style={{ color: "#7F1D1D", fontSize: "0.9rem", lineHeight: 1.7 }}>
                                    Ignoring these warning signs can lead to much more expensive repairs. Call us today for a free inspection estimate.
                                </p>
                                <a href="tel:4077938143" className="btn-primary" style={{ marginTop: "1rem", display: "inline-flex", fontSize: "0.85rem", padding: "0.75rem 1.5rem" }}>
                                    <Phone size={14} /> Free Estimate (407) 793-8143
                                </a>
                            </div>
                        </div>

                        {/* Process */}
                        <div>
                            <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "1.5rem" }}>
                                Our <span className="blue-text">Process</span>
                            </h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                                {service.process.map((step, i) => (
                                    <div key={i} className="process-step" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--blue-light)", color: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, flexShrink: 0 }}>
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.375rem" }}>
                                                {step.step}
                                            </h3>
                                            <p style={{ color: "var(--text-sec)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── BENEFITS ── */}
            <section style={{ padding: "5rem 0" }} className="section-gray">
                <div className="container-narrow">
                    <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                        <h2 className="section-heading">
                            Why Choose Oz Services for{" "}
                            <span className="accent-text">{service.name}</span>
                        </h2>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
                        {service.benefits.map((benefit) => (
                            <div
                                key={benefit}
                                className="card fade-up"
                                style={{
                                    display: "flex",
                                    gap: "1rem",
                                    alignItems: "flex-start",
                                    padding: "1.5rem",
                                }}
                            >
                                <CheckCircle size={20} className="accent-text" style={{ flexShrink: 0, marginTop: 2 }} />
                                <span style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: 600 }}>{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section style={{ padding: "5rem 0" }} className="section-white">
                <div className="container-narrow">
                    <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                        <h2 className="section-heading">
                            Frequently Asked <span className="blue-text">Questions</span>
                        </h2>
                    </div>
                    <FAQAccordion faqs={service.faqs} />
                </div>
            </section>

            {/* ── RELATED SERVICES ── */}
            {relatedServices.length > 0 && (
                <section style={{ padding: "5rem 0" }} className="section-gray">
                    <div className="container-narrow">
                        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                            <h2 className="section-heading">
                                Related <span className="accent-text">Services</span>
                            </h2>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
                            {relatedServices.map((s) => (
                                <ServiceCard key={s.slug} service={s} />
                            ))}
                        </div>
                        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                            <Link href="/services" className="btn-secondary" style={{ padding: "1rem 2rem", fontSize: "1rem" }}>
                                View All Services <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            <CTABanner title={`Need ${service.name} in Orlando?`} />
        </>
    );
}
