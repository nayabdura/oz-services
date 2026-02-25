"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Michael T.",
        service: "Engine Repair",
        text: "Oz Services saved me from a massive dealership bill. They explained everything clearly, showed me the worn parts, and had me back on the road the next day. Highly recommend their transparency.",
    },
    {
        name: "Sarah L.",
        service: "Brake Service",
        text: "I called them because my brakes were squeaking. They got me in the same day, gave me a flat-rate quote before doing any work, and the final bill matched the quote perfectly. Great service!",
    },
    {
        name: "James R.",
        service: "AC System Recharge",
        text: "My AC died right in the middle of summer. The team at Oz Services diagnosed the leak quickly, fixed it, and didn't try to upsell me on a whole new system. Honest and reliable mechanics.",
    },
    {
        name: "David C.",
        service: "Transmission Rebuild",
        text: "I had a complicated transmission issue that two other shops couldn't figure out. Oz Services definitively diagnosed it within an hour. The car is running smoother than it has in years.",
    },
    {
        name: "Emily W.",
        service: "General Maintenance",
        text: "I've been bringing my SUV here for 3 years. They are always respectful of my time, the shop is incredibly clean, and the staff treats you like family. A true five-star operation.",
    }
];

export default function TestimonialSlider() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationId: number;
        let scrollPos = 0;

        const scroll = () => {
            if (!isHovered) {
                scrollPos += 0.5; // Smooth, slow speed
                if (scrollPos >= scrollContainer.scrollWidth / 2) {
                    scrollPos = 0;
                }
                scrollContainer.scrollLeft = scrollPos;
            }
            animationId = requestAnimationFrame(scroll);
        };

        animationId = requestAnimationFrame(scroll);

        return () => cancelAnimationFrame(animationId);
    }, [isHovered]);

    return (
        <section className="section-gray" style={{ padding: "6rem 0", overflow: "hidden" }}>
            <div className="container-wide">
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <div className="section-label">
                        <Star size={14} fill="currentColor" /> Client Reviews
                    </div>
                    <h2 className="section-heading">
                        What Our <span className="blue-text">Customers Say</span>
                    </h2>
                    <p style={{ color: "var(--text-sec)", fontSize: "1.1rem", maxWidth: 650, margin: "1rem auto 0" }}>
                        Real reviews from Orlando drivers who trust us with their vehicles.
                    </p>
                </div>
            </div>

            {/* Infinite Scroll Container */}
            <div
                style={{ width: "100%", overflow: "hidden", position: "relative" }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Gradient Edges */}
                <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "100px", background: "linear-gradient(to right, var(--bg-alt), transparent)", zIndex: 10, pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "100px", background: "linear-gradient(to left, var(--bg-alt), transparent)", zIndex: 10, pointerEvents: "none" }} />

                <div
                    ref={scrollRef}
                    style={{
                        display: "flex",
                        gap: "2rem",
                        padding: "1rem 2rem",
                        width: "max-content",
                        overflowX: "hidden"
                    }}
                >
                    {/* Render list twice to create infinite scroll effect */}
                    {[...testimonials, ...testimonials].map((testimonial, i) => (
                        <div key={i} className="card" style={{ width: "350px", padding: "2rem", flexShrink: 0, transition: "transform 0.3s ease, box-shadow 0.3s ease" }}>
                            <div style={{ display: "flex", gap: "2px", color: "#F59E0B", marginBottom: "1rem" }}>
                                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                            </div>
                            <p style={{ color: "var(--text-sec)", lineHeight: 1.7, fontSize: "0.95rem", marginBottom: "1.5rem", fontStyle: "italic" }}>
                                "{testimonial.text}"
                            </p>
                            <div>
                                <div style={{ fontWeight: 700, color: "var(--text)", fontSize: "0.95rem" }}>
                                    {testimonial.name}
                                </div>
                                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                                    Service: {testimonial.service}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
