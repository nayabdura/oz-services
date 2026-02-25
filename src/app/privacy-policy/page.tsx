import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy | Oz Services Group",
    description: "Privacy Policy for Oz Services Group. Learn how we collect, use, and protect your personal information.",
    robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
    return (
        <div style={{ paddingTop: "120px", paddingBottom: "5rem", minHeight: "100vh" }}>
            <div className="container-narrow">
                <div className="breadcrumb" style={{ marginBottom: "2rem" }}>
                    <Link href="/">Home</Link>
                    <span className="breadcrumb-sep">/</span>
                    <span style={{ color: "#f97316" }}>Privacy Policy</span>
                </div>
                <h1 style={{ color: "#f1f5f9", fontSize: "2rem", fontWeight: 800, marginBottom: "2rem" }}>
                    Privacy Policy
                </h1>
                <div style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.95rem" }}>
                    <p style={{ marginBottom: "1.25rem" }}>Last updated: January 2025</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>1. Information We Collect</h2>
                    <p style={{ marginBottom: "1rem" }}>We collect information you provide directly to us, such as your name, phone number, email address, and vehicle information when you contact us or book a service.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>2. How We Use Your Information</h2>
                    <p style={{ marginBottom: "1rem" }}>We use the information we collect to schedule and confirm appointments, provide automotive services, communicate with you about your vehicle, and improve our services.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>3. Information Sharing</h2>
                    <p style={{ marginBottom: "1rem" }}>We do not sell, trade, or otherwise transfer your personally identifiable information to third parties. We may share information with trusted service providers who assist us in operating our business.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>4. Data Security</h2>
                    <p style={{ marginBottom: "1rem" }}>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>5. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:info@ozservices.org" style={{ color: "#f97316" }}>info@ozservices.org</a> or call <a href="tel:4077938143" style={{ color: "#f97316" }}>(407) 793-8143</a>.</p>
                </div>
            </div>
        </div>
    );
}
