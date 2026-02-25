"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, ArrowRight, ShieldCheck, CheckCircle2, Wrench, CalendarCheck } from "lucide-react";
import Image from "next/image";

interface CTABannerProps {
    title?: string;
    subtitle?: string;
    showBook?: boolean;
}

export default function CTABanner({
    title = "Ready to Get Your Vehicle Fixed?",
    subtitle = "Call us today or book online. Fast, transparent service with flat-rate pricing.",
    showBook = true,
}: CTABannerProps) {
    return (
        <section style={{ padding: "5rem 0" }} className="section-gray">
            <div className="container-wide">
                <div
                    style={{
                        background: "#fff",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius-xl)",
                        padding: "4rem",
                        textAlign: "center",
                        position: "relative",
                        overflow: "hidden",
                        boxShadow: "var(--shadow-md)"
                    }}
                >
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div className="section-label" style={{ marginBottom: "1rem" }}>
                            <Wrench size={14} /> Get Started Today
                        </div>
                        <h2 className="section-heading" style={{ color: "var(--text)", marginBottom: "1rem" }}>
                            {title}
                        </h2>
                        <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", maxWidth: 600, margin: "0 auto 2.5rem" }}>
                            {subtitle}
                        </p>

                        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                            <a href="tel:4077938143" className="btn-primary" style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}>
                                <Phone size={18} /> Call (407) 793-8143
                            </a>
                            {showBook && (
                                <Link href="/contact#booking" className="btn-secondary" style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}>
                                    <CalendarCheck size={18} /> Book a Service
                                </Link>
                            )}
                            <Link href="/services" className="btn-secondary" style={{ fontSize: "1rem", padding: "1rem 2.5rem", border: "none", background: "var(--bg-alt)" }}>
                                View All Services <ArrowRight size={16} />
                            </Link>
                        </div>

                        {/* Trust signals */}
                        <div style={{ display: "flex", gap: "2rem", justifyContent: "center", marginTop: "2.5rem", flexWrap: "wrap" }}>
                            {[
                                "Flat-Rate Pricing",
                                "Senior Discounts",
                                "All Makes & Models",
                                "Same-Day Service",
                            ].map((item) => (
                                <span key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-sec)", fontSize: "0.875rem", fontWeight: 500 }}>
                                    <CheckCircle2 size={16} className="accent-text" /> {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
