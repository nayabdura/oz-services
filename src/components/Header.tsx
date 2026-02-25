"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Phone, ChevronDown, Menu, X, Wrench, ChevronRight } from "lucide-react";
import { services } from "@/lib/services-data";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setServicesOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <header className={`site-header${scrolled ? " scrolled" : ""}`}>
            <div className="container-wide">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>

                    {/* Logo */}
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none" }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: 8,
                            background: "var(--accent)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            flexShrink: 0,
                        }}>
                            <Wrench size={18} color="#fff" />
                        </div>
                        <div>
                            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "1rem", color: "var(--text)", lineHeight: 1.1 }}>
                                Oz Services
                            </div>
                            <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.06em" }}>
                                GROUP
                            </div>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="desktop-nav">
                        {[
                            { href: "/", label: "Home" },
                            { href: "/about", label: "About" },
                        ].map((item) => (
                            <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>
                        ))}

                        {/* Services dropdown */}
                        <div ref={dropdownRef} style={{ position: "relative" }}>
                            <button
                                onClick={() => setServicesOpen(!servicesOpen)}
                                style={{
                                    display: "flex", alignItems: "center", gap: "0.3rem",
                                    background: "none", border: "none", cursor: "pointer",
                                    color: "var(--text-sec)", fontWeight: 500, fontSize: "0.9rem",
                                    transition: "color 0.2s",
                                    fontFamily: "'Inter', sans-serif",
                                }}
                                aria-expanded={servicesOpen}
                                aria-haspopup="true"
                            >
                                Services
                                <ChevronDown size={14} style={{ transition: "transform 0.2s", transform: servicesOpen ? "rotate(180deg)" : "none" }} />
                            </button>

                            {servicesOpen && (
                                <div className="dropdown-menu" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minWidth: 360, padding: "0.75rem" }}>
                                    {services.map((svc) => (
                                        <Link
                                            key={svc.slug}
                                            href={`/services/${svc.slug}`}
                                            className="dropdown-item"
                                            onClick={() => setServicesOpen(false)}
                                        >
                                            <span style={{ fontSize: "1rem", width: 20, textAlign: "center" }}>{svc.icon}</span>
                                            <span>{svc.name}</span>
                                        </Link>
                                    ))}
                                    <div style={{ gridColumn: "1/-1", padding: "0.5rem 0.875rem 0.25rem", borderTop: "1px solid var(--border)", marginTop: "0.25rem" }}>
                                        <Link
                                            href="/services"
                                            onClick={() => setServicesOpen(false)}
                                            style={{ color: "var(--accent)", fontSize: "0.8rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem" }}
                                        >
                                            View All Services <ChevronRight size={12} />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/contact" className="nav-link">Contact</Link>
                    </nav>

                    {/* CTA button */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <a
                            href="tel:4077938143"
                            className="btn-primary"
                            style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.875rem", padding: "0.625rem 1.25rem" }}
                        >
                            <Phone size={14} />
                            (407) 793-8143
                        </a>

                        {/* Hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            style={{
                                display: "none", background: "none", border: "1.5px solid var(--border)",
                                borderRadius: 8, width: 40, height: 40, alignItems: "center",
                                justifyContent: "center", cursor: "pointer", color: "var(--text)",
                            }}
                            className="mobile-menu-btn"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile overlay */}
            {mobileOpen && (
                <div style={{
                    position: "fixed", top: 68, left: 0, right: 0, bottom: 0,
                    background: "#fff", zIndex: 999, overflowY: "auto", padding: "1.5rem",
                }}>
                    <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {[
                            { href: "/", label: "Home" },
                            { href: "/about", label: "About" },
                            { href: "/services", label: "All Services" },
                            { href: "/contact", label: "Contact" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                style={{
                                    display: "block", padding: "0.875rem 1rem",
                                    borderRadius: "var(--radius)", color: "var(--text)",
                                    fontWeight: 600, fontSize: "1rem",
                                    borderBottom: "1px solid var(--border)",
                                }}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div style={{ marginTop: "0.25rem", paddingLeft: "0.5rem", marginBottom: "0.5rem" }}>
                            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.75rem 0.5rem 0.5rem" }}>
                                Services
                            </div>
                            {services.map((svc) => (
                                <Link
                                    key={svc.slug}
                                    href={`/services/${svc.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    style={{
                                        display: "flex", alignItems: "center", gap: "0.625rem",
                                        padding: "0.625rem 0.5rem", color: "var(--text-sec)",
                                        fontSize: "0.9rem", borderRadius: "var(--radius)", fontWeight: 500,
                                    }}
                                >
                                    <span>{svc.icon}</span> {svc.name}
                                </Link>
                            ))}
                        </div>

                        <a
                            href="tel:4077938143"
                            className="btn-primary"
                            style={{ justifyContent: "center", marginTop: "0.75rem", fontSize: "1rem", padding: "1rem" }}
                        >
                            <Phone size={16} /> Call (407) 793-8143
                        </a>
                    </nav>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </header>
    );
}
