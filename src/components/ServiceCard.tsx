import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services-data";

interface ServiceCardProps {
    service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
    return (
        <Link href={`/services/${service.slug}`} className="service-card">
            <div className="service-card-body">
                <div className="service-card-icon">
                    {service.icon}
                </div>
                <div style={{ flex: 1 }}>
                    <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                        {service.name}
                    </h3>
                    <p style={{ color: "var(--text-sec)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                        {service.shortDescription}
                    </p>
                </div>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.375rem",
                        color: "var(--accent)",
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        marginTop: "1.25rem"
                    }}
                >
                    Learn More <ArrowRight size={14} />
                </div>
            </div>
        </Link>
    );
}
