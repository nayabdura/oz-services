"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
    return (
        <>
            {/* WhatsApp */}
            <a
                href="https://wa.me/14077938143?text=Hi%2C%20I%27d%20like%20to%20book%20a%20service%20with%20Oz%20Services%20Group."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                style={{
                    position: "fixed",
                    bottom: "90px",
                    right: "1.5rem",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "#25d366",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 20px rgba(37,211,102,0.45)",
                    zIndex: 200,
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                    color: "white",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.12)";
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(37,211,102,0.6)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.45)";
                }}
            >
                <MessageCircle size={24} fill="white" strokeWidth={0} />
            </a>

            {/* Call Button */}
            <a
                href="tel:4077938143"
                aria-label="Call Oz Services Group"
                style={{
                    position: "fixed",
                    bottom: "1.5rem",
                    right: "1.5rem",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #f97316, #ea580c)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 20px rgba(249,115,22,0.45)",
                    zIndex: 200,
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                    color: "white",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.12)";
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(249,115,22,0.6)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(249,115,22,0.45)";
                }}
            >
                <Phone size={22} />
            </a>
        </>
    );
}
