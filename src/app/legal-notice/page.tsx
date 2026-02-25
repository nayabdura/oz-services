import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Legal Notice | Oz Services Group",
    description: "Legal Notice for Oz Services Group. Terms and conditions for using our website and services.",
    robots: { index: false, follow: false },
};

export default function LegalNoticePage() {
    return (
        <div style={{ paddingTop: "120px", paddingBottom: "5rem", minHeight: "100vh" }}>
            <div className="container-narrow">
                <div className="breadcrumb" style={{ marginBottom: "2rem" }}>
                    <Link href="/">Home</Link>
                    <span className="breadcrumb-sep">/</span>
                    <span style={{ color: "#f97316" }}>Legal Notice</span>
                </div>
                <h1 style={{ color: "#f1f5f9", fontSize: "2rem", fontWeight: 800, marginBottom: "2rem" }}>
                    Legal Notice
                </h1>
                <div style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.95rem" }}>
                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem" }}>Company Information</h2>
                    <p style={{ marginBottom: "1rem" }}>
                        <strong style={{ color: "#f1f5f9" }}>Oz Services Group</strong><br />
                        Orlando, FL 32801<br />
                        Phone: (407) 793-8143<br />
                        Email: info@ozservices.org
                    </p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>Disclaimer</h2>
                    <p style={{ marginBottom: "1rem" }}>The information provided on this website is for general informational purposes only. While we strive to keep the information up to date and correct, we make no representations or warranties of any kind about the completeness, accuracy, reliability, or availability of the information.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>Service Terms</h2>
                    <p style={{ marginBottom: "1rem" }}>All automotive services are subject to a written estimate provided before work begins. Prices may vary based on vehicle condition, parts availability, and the scope of work required. Oz Services Group reserves the right to revise estimates if additional issues are discovered during service.</p>

                    <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", marginBottom: "0.75rem", marginTop: "2rem" }}>Intellectual Property</h2>
                    <p>All content on this website, including text, graphics, and logos, is the property of Oz Services Group and is protected by applicable copyright laws.</p>
                </div>
            </div>
        </div>
    );
}
