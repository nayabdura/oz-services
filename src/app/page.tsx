import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, CalendarCheck, MapPin, Star, ShieldCheck, Wrench, Users, CheckCircle2, Clock, Map, ChevronRight, ArrowRight } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import AnimatedCounter from "@/components/AnimatedCounter";
import ServiceCard from "@/components/ServiceCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Oz Services Group | Expert Auto Mechanics in Orlando, FL",
  description:
    "Professional auto repair and maintenance in Orlando, FL. Flat-rate pricing, certified mechanics, and guaranteed satisfaction. Engine, brakes, AC, and more.",
  alternates: { canonical: "https://www.ozservices.org" },
};

export default function HomePage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Oz Services Group | Expert Auto Mechanics in Orlando",
    url: "https://www.ozservices.org",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="container-wide">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
            <div style={{ padding: "4rem 0" }}>
              <div className="hero-badge">
                <Star size={14} fill="currentColor" /> 4.9-Star Rated • Orlando's #1 Auto Shop
              </div>
              <h1 className="hero-title" style={{ marginBottom: "1.5rem" }}>
                Professional <br />
                <span className="accent-text">Automobile Repair</span><br />
                Services in Orlando, FL
              </h1>
              <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "2rem", maxWidth: 540 }}>
                Oz Services Group — your trusted local mechanics with 15+ years of experience. Expert auto repair, flat-rate pricing, and guaranteed satisfaction for all makes and models.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a href="tel:4077938143" className="btn-primary" style={{ padding: "1rem 2rem", fontSize: "1rem" }}>
                  <Phone size={18} /> Call (407) 793-8143
                </a>
                <Link href="/contact#booking" className="btn-secondary" style={{ padding: "1rem 2rem", fontSize: "1rem" }}>
                  <CalendarCheck size={18} /> Book a Service
                </Link>
              </div>
              <div style={{ display: "flex", gap: "1.5rem", marginTop: "2rem", flexWrap: "wrap" }}>
                {["Flat-Rate Pricing", "Senior Discount", "All Makes & Models"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--text-sec)", fontWeight: 500 }}>
                    <CheckCircle2 size={16} className="accent-text" /> {t}
                  </div>
                ))}
              </div>
            </div>

            {/* WORKSHOP IMAGE (NEW) */}
            <div className="img-hero fade-up" style={{ alignSelf: "stretch", display: "flex" }}>
              <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 450, borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
                <Image
                  src="/hero-workshop.jpg"
                  alt="Professional auto mechanic working in clean Orlando workshop"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
                <div style={{ position: "absolute", bottom: "2rem", left: "-2rem", background: "#fff", padding: "1.5rem 2rem", borderRadius: "100px", boxShadow: "var(--shadow-lg)", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ width: 48, height: 48, background: "var(--blue-light)", color: "var(--blue)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>ASE Certified</div>
                    <div style={{ color: "var(--text-sec)", fontSize: "0.85rem" }}>Expert Mechanics</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-bar">
        <div className="container-wide">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
            <div className="stat-item fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="stat-num"><AnimatedCounter target={15} />+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
            <div className="stat-item fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="stat-num"><AnimatedCounter target={5000} />+</div>
              <div className="stat-label">Satisfied Customers</div>
            </div>
            <div className="stat-item fade-up" style={{ animationDelay: "0.3s" }}>
              <div className="stat-num"><AnimatedCounter target={10000} />+</div>
              <div className="stat-label">Vehicles Serviced</div>
            </div>
            <div className="stat-item fade-up" style={{ animationDelay: "0.4s" }}>
              <div className="stat-num"><AnimatedCounter target={4.9} duration={1} />★</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ padding: "6rem 0" }} className="section-gray">
        <div className="container-wide">
          <div style={{ textAlign: "center", marginBottom: "4rem", maxWidth: 700, margin: "0 auto 4rem" }}>
            <div className="section-label">
              <Wrench size={14} /> What We Fix
            </div>
            <h2 className="section-heading" style={{ marginBottom: "1rem" }}>
              Our Auto Repair <span className="accent-text">Services</span>
            </h2>
            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", lineHeight: 1.7 }}>
              From diagnostics to full rebuilds — we handle every aspect of your vehicle's repair and maintenance needs.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {services.slice(0, 8).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/services" className="btn-primary" style={{ padding: "1rem 2.5rem", fontSize: "1rem" }}>
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── NEW WORKSHOP GALLERY SECTION ── */}
      <section style={{ padding: "6rem 0" }} className="section-white">
        <div className="container-wide">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-label">
              <MapPin size={14} /> Inside Our Facility
            </div>
            <h2 className="section-heading" style={{ marginBottom: "1rem" }}>
              Our State-of-the-Art <span className="blue-text">Workshop</span>
            </h2>
            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", maxWidth: 650, margin: "0 auto" }}>
              We've invested in the latest diagnostic tools and equipment to ensure your vehicle is repaired accurately and efficiently.
            </p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item fade-up">
              <Image src="/gallery-shop.jpg" alt="Modern Orlando auto repair shop interior" fill sizes="(max-width: 768px) 100vw, 25vw" />
            </div>
            <div className="gallery-item fade-up" style={{ animationDelay: "0.1s" }}>
              <Image src="/gallery-diagnostics.jpg" alt="Mechanic using advanced OBD2 diagnostic scanner" fill sizes="(max-width: 768px) 100vw, 25vw" />
            </div>
            <div className="gallery-item fade-up" style={{ animationDelay: "0.2s" }}>
              <Image src="/gallery-engine.jpg" alt="Close up of mechanic performing engine repair" fill sizes="(max-width: 768px) 100vw, 25vw" />
            </div>
            <div className="gallery-item fade-up" style={{ animationDelay: "0.3s" }}>
              <Image src="/gallery-oil-change.jpg" alt="Professional oil change service in clean garage" fill sizes="(max-width: 768px) 100vw, 25vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: "6rem 0" }} className="section-gray">
        <div className="container-wide">
          <div style={{ textAlign: "center", marginBottom: "4rem", maxWidth: 700, margin: "0 auto 4rem" }}>
            <div className="section-label">
              <ShieldCheck size={14} /> Why Oz Services
            </div>
            <h2 className="section-heading" style={{ marginBottom: "1rem" }}>
              Why Choose <span className="accent-text">Oz Services Group</span>
            </h2>
            <p style={{ color: "var(--text-sec)", fontSize: "1.1rem" }}>
              We don't just fix cars — we build lasting relationships based on trust, expertise, and exceptional service.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
            {[
              { icon: <Star size={24} />, title: "15+ Years of Experience", desc: "Over 15 years serving Orlando drivers. We've seen every car problem and know how to fix it right the first time." },
              { icon: <ShieldCheck size={24} />, title: "Flat-Rate Transparent Pricing", desc: "No surprise charges. We give you a complete flat-rate estimate before any work begins. What we quote is what you pay." },
              { icon: <Wrench size={24} />, title: "Expert Certified Mechanics", desc: "Our team of certified mechanics uses the latest tools and technology to diagnose and repair all makes and models." },
              { icon: <CheckCircle2 size={24} />, title: "High-Quality Parts", desc: "We use only OEM or premium aftermarket parts to ensure your vehicle performs reliably long after we service it." },
              { icon: <Users size={24} />, title: "5000+ Satisfied Customers", desc: "Our reputation speaks for itself — over 5,000 satisfied customers who trust us with their vehicles year after year." },
              { icon: <Clock size={24} />, title: "Fast Turnaround", desc: "We respect your time. Most repairs are completed same-day or next-day with clear communication throughout." },
            ].map((feature, i) => (
              <div key={feature.title} className="card fade-up" style={{ padding: "2rem", animationDelay: `${i * 0.1}s` }}>
                <div style={{ width: 48, height: 48, borderRadius: "12px", background: "var(--accent-light)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                  {feature.icon}
                </div>
                <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.75rem" }}>
                  {feature.title}
                </h3>
                <p style={{ color: "var(--text-sec)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{ padding: "6rem 0" }} className="section-white">
        <div className="container-wide">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="section-label">
              <CheckCircle2 size={14} /> Simple Process
            </div>
            <h2 className="section-heading">How It <span className="blue-text">Works</span></h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem", position: "relative" }}>
            {[
              { step: "1", title: "Contact or Book Online", desc: "Call us at (407) 793-8143 or fill out our online booking form. We'll confirm your appointment within the hour." },
              { step: "2", title: "Drop Off Your Vehicle", desc: "Bring your vehicle to our Orlando shop. Our friendly team will greet you and take note of all your concerns." },
              { step: "3", title: "Diagnosis & Flat-Rate Quote", desc: "We perform a thorough inspection and provide a complete, transparent estimate — no hidden fees." },
              { step: "4", title: "Expert Repair & Pick Up", desc: "Once approved, our certified mechanics get to work. We notify you when it's ready and explain everything we did." },
            ].map((p, i) => (
              <div key={p.step} className="fade-up" style={{ textAlign: "center", animationDelay: `${i * 0.1}s` }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%", background: "var(--blue)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem", fontWeight: 800, margin: "0 auto 1.5rem",
                  boxShadow: "0 10px 25px rgba(10, 132, 255, 0.3)"
                }}>
                  {p.step}
                </div>
                <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.75rem" }}>
                  {p.title}
                </h3>
                <p style={{ color: "var(--text-sec)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/* ── CTA BANNER ── */}
      <CTABanner />

    </>
  );
}
