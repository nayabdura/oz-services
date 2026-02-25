import { ShieldCheck, CalendarCheck, Clock, CheckCircle2, Star, Wrench, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";
import CTABanner from "@/components/CTABanner";

export default function AboutPage() {
    return (
        <main>
            {/* HERO */}
            <section className="section-gray" style={{ paddingTop: "120px", paddingBottom: "4rem" }}>
                <div className="container-wide">
                    <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
                        <div className="section-label">
                            <ShieldCheck size={14} /> Our Story
                        </div>
                        <h1 className="hero-title" style={{ marginBottom: "1.5rem" }}>
                            About <span className="accent-text">Oz Services Group</span>
                        </h1>
                        <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7 }}>
                            We are a team of certified mechanics dedicated to providing Orlando drivers with transparent, high-quality, and reliable auto repair services.
                        </p>
                    </div>
                </div>
            </section>

            {/* MECHANICS IMAGE BLOCK */}
            <section className="section-white" style={{ padding: "6rem 0" }}>
                <div className="container-wide">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>

                        <div className="img-rounded fade-up" style={{ minHeight: 400, position: "relative" }}>
                            <Image
                                src="/about-mechanics.jpg"
                                alt="Professional mechanics working on car engine in clean workshop"
                                fill
                                style={{ objectFit: "cover" }}
                            />
                        </div>

                        <div className="fade-up" style={{ animationDelay: "0.2s" }}>
                            <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
                                Driven by <span className="blue-text">Excellence</span>
                            </h2>
                            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                                Founded with a simple mission — to take the stress and guesswork out of auto repair. We understand that finding a trustworthy mechanic can be difficult. That's why we've built our entire business model around transparency and customer care.
                            </p>
                            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                                Our state-of-the-art facility is equipped with the latest diagnostic tools, allowing our ASE-certified technicians to accurately identify and fix problems on all makes and models.
                            </p>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                {["ASE Certified", "Flat-Rate Pricing", "OEM Quality Parts", "Warranty on Repairs"].map(item => (
                                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text)", fontWeight: 600 }}>
                                        <CheckCircle2 size={16} className="accent-text" /> {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CORE VALUES */}
            <section className="section-gray" style={{ padding: "6rem 0" }}>
                <div className="container-wide">
                    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                        <div className="section-label">
                            <Wrench size={14} /> Our Philosophy
                        </div>
                        <h2 className="section-heading">Our <span className="accent-text">Core Values</span></h2>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
                        {[
                            {
                                icon: <ShieldCheck size={28} />,
                                title: "Honesty & Transparency",
                                desc: "No hidden fees, no unnecessary up-sells. We explain exactly what your car needs and why."
                            },
                            {
                                icon: <Wrench size={28} />,
                                title: "Quality Workmanship",
                                desc: "We never cut corners. Our repairs are done right the first time using high-quality parts."
                            },
                            {
                                icon: <Clock size={28} />,
                                title: "Respect for Your Time",
                                desc: "We strive to return your vehicle as quickly as possible without sacrificing quality."
                            }
                        ].map((v, i) => (
                            <div key={v.title} className="card fade-up" style={{ padding: "2.5rem", animationDelay: `${i * 0.1}s` }}>
                                <div style={{ width: 60, height: 60, borderRadius: "16px", background: "var(--accent-light)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem" }}>
                                    {v.icon}
                                </div>
                                <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: "1.25rem", marginBottom: "1rem" }}>
                                    {v.title}
                                </h3>
                                <p style={{ color: "var(--text-sec)", lineHeight: 1.7 }}>
                                    {v.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner />
        </main>
    );
}
