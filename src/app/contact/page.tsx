import { ShieldCheck, MapPin, Clock, CalendarCheck, Phone, Mail } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import BookingForm from "@/components/BookingForm";

export default function ContactPage() {
    return (
        <main>
            {/* HERO */}
            <section className="section-gray" style={{ paddingTop: "120px", paddingBottom: "4rem" }}>
                <div className="container-wide">
                    <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
                        <div className="section-label">
                            <Phone size={14} /> Get in Touch
                        </div>
                        <h1 className="hero-title" style={{ marginBottom: "1.5rem" }}>
                            Contact <span className="accent-text">Oz Services</span>
                        </h1>
                        <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7 }}>
                            Ready to schedule a repair or need a free estimate? Call us or fill out the form below.
                        </p>
                    </div>
                </div>
            </section>

            {/* CONTACT & FORM */}
            <section className="section-white" style={{ padding: "6rem 0" }}>
                <div className="container-wide">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem" }}>

                        {/* LEFT: INFO */}
                        <div className="fade-up">
                            <h2 className="section-heading" style={{ marginBottom: "2rem" }}>We're Here to Help</h2>

                            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginBottom: "3rem" }}>

                                <div style={{ display: "flex", gap: "1.25rem" }}>
                                    <div style={{ width: 50, height: 50, borderRadius: "12px", background: "var(--accent-light)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>Location</div>
                                        <div style={{ color: "var(--text-sec)", lineHeight: 1.6 }}>123 Mechanic Way,<br />Orlando, FL 32801</div>
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "1.25rem" }}>
                                    <div style={{ width: 50, height: 50, borderRadius: "12px", background: "var(--blue-light)", color: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>Phone</div>
                                        <a href="tel:4077938143" style={{ color: "var(--text-sec)", fontWeight: 500 }}>(407) 793-8143</a>
                                        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>Call or Text</div>
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "1.25rem" }}>
                                    <div style={{ width: 50, height: 50, borderRadius: "12px", background: "#ECFDF5", color: "#059669", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>Hours</div>
                                        <div style={{ color: "var(--text-sec)", lineHeight: 1.6 }}>
                                            Mon-Fri: 8am - 6pm<br />
                                            Sat: 9am - 3pm
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: FORM */}
                        <div id="booking" className="card fade-up" style={{ padding: "3rem", animationDelay: "0.2s" }}>
                            <div style={{ marginBottom: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: "'Outfit', sans-serif", marginBottom: "0.5rem" }}>
                                    Book a Service
                                </h3>
                                <p style={{ color: "var(--text-sec)", fontSize: "0.95rem" }}>
                                    Fill out the form below and we'll confirm your appointment shortly.
                                </p>
                            </div>

                            <BookingForm />
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
