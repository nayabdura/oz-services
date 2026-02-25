"use client";

import { Phone, CalendarCheck } from "lucide-react";

export default function StickyMobileCTA() {
    return (
        <div
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 150,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                borderTop: "1px solid rgba(249,115,22,0.3)",
            }}
            className="mobile-sticky-cta"
        >
            <a
                href="tel:4077938143"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    padding: "1rem",
                    background: "linear-gradient(135deg, #f97316, #ea580c)",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    fontFamily: "Inter, sans-serif",
                }}
            >
                <Phone size={16} /> Call Now
            </a>
            <a
                href="/contact#booking"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    padding: "1rem",
                    background: "#ffffff",
                    color: "var(--text)",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    fontFamily: "Inter, sans-serif",
                    borderLeft: "1px solid var(--border)",
                }}
            >
                <CalendarCheck size={16} /> Book Service
            </a>
            <style>{`
        .mobile-sticky-cta {
          display: none !important;
        }
        @media (max-width: 768px) {
          .mobile-sticky-cta {
            display: grid !important;
          }
        }
      `}</style>
        </div>
    );
}
