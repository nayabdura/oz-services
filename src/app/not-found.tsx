import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "2rem",
                paddingTop: "100px",
            }}
            className="grid-pattern"
        >
            <div style={{ textAlign: "center", maxWidth: 500 }}>
                <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🔧</div>
                <div
                    style={{
                        fontSize: "6rem",
                        fontWeight: 900,
                        fontFamily: "Outfit, sans-serif",
                        background: "linear-gradient(135deg, #f97316, #fb923c)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        lineHeight: 1,
                        marginBottom: "1rem",
                    }}
                >
                    404
                </div>
                <h1 style={{ color: "#f1f5f9", fontSize: "1.75rem", fontWeight: 800, marginBottom: "1rem" }}>
                    Page Not Found
                </h1>
                <p style={{ color: "#64748b", lineHeight: 1.7, marginBottom: "2rem" }}>
                    Hmm, looks like this page went for a drive and didn&apos;t come back. Let&apos;s get you back on the road.
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link href="/" className="btn-primary">
                        <Home size={16} /> Back to Home
                    </Link>
                    <Link href="/services" className="btn-secondary">
                        View Services
                    </Link>
                </div>
            </div>
        </div>
    );
}
