"use client";

import { useState } from "react";
import { Send, User, Phone, Wrench, MessageSquare, CheckCircle } from "lucide-react";

export default function BookingForm() {
    const services = [
        "Diagnostics & Inspection",
        "Engine Repair & Rebuild",
        "Brake Services",
        "Oil Change & Lube",
        "AC & Heating",
        "Transmission Services",
        "Suspension & Steering",
        "Battery & Electrical"
    ];

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
        preferredDate: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate form submission
        await new Promise((r) => setTimeout(r, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div
                style={{
                    padding: "3rem",
                    background: "#F0FDF4", // Light green background
                    border: "1px solid #BBF7D0",
                    borderRadius: "16px",
                    textAlign: "center",
                }}
            >
                <CheckCircle size={56} style={{ color: "#16A34A", margin: "0 auto 1rem" }} />
                <h3 style={{ color: "#166534", fontWeight: 800, fontSize: "1.3rem", marginBottom: "0.75rem" }}>
                    Booking Request Received!
                </h3>
                <p style={{ color: "#15803D", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    Thank you, {formData.name}! We'll call you at {formData.phone} within the next hour to confirm your appointment. We look forward to serving you!
                </p>
                <a href="tel:4077938143" className="btn-primary" style={{ display: "inline-flex" }}>
                    <Phone size={16} /> Call Now: (407) 793-8143
                </a>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                background: "#fff",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "2rem",
            }}
        >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                    <label htmlFor="name" className="form-label" style={{ color: "var(--text)" }}>
                        <User size={13} style={{ display: "inline", marginRight: "0.35rem" }} />
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="John Smith"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="form-label" style={{ color: "var(--text)" }}>
                        <Phone size={13} style={{ display: "inline", marginRight: "0.35rem" }} />
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="(407) 555-1234"
                    />
                </div>
            </div>

            <div style={{ marginBottom: "1rem" }}>
                <label htmlFor="email" className="form-label" style={{ color: "var(--text)" }}>
                    Email Address
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@example.com"
                />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                    <label htmlFor="service" className="form-label" style={{ color: "var(--text)" }}>
                        <Wrench size={13} style={{ display: "inline", marginRight: "0.35rem" }} />
                        Service Needed *
                    </label>
                    <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="form-input"
                        style={{ cursor: "pointer", background: "#fff", color: "var(--text)" }}
                    >
                        <option value="">Select a service...</option>
                        {services.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                        <option value="other">Other / Not Sure</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="preferredDate" className="form-label" style={{ color: "var(--text)" }}>
                        Preferred Date
                    </label>
                    <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="form-input"
                        style={{ color: "var(--text)", background: "#fff" }}
                    />
                </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
                <label htmlFor="message" className="form-label" style={{ color: "var(--text)" }}>
                    <MessageSquare size={13} style={{ display: "inline", marginRight: "0.35rem" }} />
                    Describe Your Issue
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Tell us what's happening with your vehicle (sounds, warning lights, symptoms, etc.)..."
                    rows={4}
                    style={{ resize: "vertical" }}
                />
            </div>

            <button
                type="submit"
                className="btn-primary"
                disabled={loading}
                style={{ width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1, cursor: loading ? "wait" : "pointer", padding: "1rem" }}
            >
                {loading ? (
                    <>Sending Request...</>
                ) : (
                    <>
                        <Send size={16} /> Send Booking Request
                    </>
                )}
            </button>

            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", textAlign: "center", marginTop: "0.875rem" }}>
                We respect your privacy. Your information will never be shared or sold.
            </p>
        </form>
    );
}
