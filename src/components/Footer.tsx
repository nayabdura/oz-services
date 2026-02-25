import Link from "next/link";
import { Wrench, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container-wide" style={{ padding: "4rem 1.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "3rem" }}>

                    {/* Column 1: Brand */}
                    <div>
                        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none", marginBottom: "1.5rem" }}>
                            <div style={{
                                width: 36, height: 36, borderRadius: 8,
                                background: "var(--accent)", color: "#fff",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                flexShrink: 0
                            }}>
                                <Wrench size={18} />
                            </div>
                            <div>
                                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#fff", lineHeight: 1.1 }}>
                                    Oz Services
                                </div>
                                <div style={{ fontSize: "0.65rem", color: "#9CA3AF", fontWeight: 500, letterSpacing: "0.06em" }}>
                                    GROUP
                                </div>
                            </div>
                        </Link>
                        <p style={{ lineHeight: 1.7, fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                            Professional auto repair and maintenance in Orlando, FL. Flat-rate pricing, certified mechanics, and guaranteed satisfaction.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <div className="footer-heading">Quick Links</div>
                        <nav>
                            <Link href="/" className="footer-link">Home</Link>
                            <Link href="/about" className="footer-link">About Us</Link>
                            <Link href="/services" className="footer-link">All Services</Link>
                            <Link href="/contact" className="footer-link">Contact & Booking</Link>
                        </nav>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <div className="footer-heading">Contact Us</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <a href="tel:4077938143" className="footer-link" style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                                <Phone size={16} /> (407) 793-8143
                            </a>
                            <a href="mailto:info@ozservices.org" className="footer-link" style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                                <Mail size={16} /> info@ozservices.org
                            </a>
                            <div style={{ display: "flex", gap: "0.625rem", color: "#9CA3AF", fontSize: "0.875rem" }}>
                                <MapPin size={16} style={{ flexShrink: 0, marginTop: "0.25rem" }} />
                                <div>
                                    123 Mechanic Way, <br />
                                    Orlando, FL 32801
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: Hours */}
                    <div>
                        <div className="footer-heading">Business Hours</div>
                        <div style={{ fontSize: "0.875rem", display: "flex", flexDirection: "column", gap: "0.5rem", color: "#9CA3AF" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                                <span>Mon - Fri:</span> <span>8:00 AM - 6:00 PM</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                                <span>Saturday:</span> <span>9:00 AM - 3:00 PM</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <span>Sunday:</span> <span>Closed</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="container-wide">
                <div className="footer-bottom" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                    <div>
                        &copy; {new Date().getFullYear()} Oz Services Group. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
