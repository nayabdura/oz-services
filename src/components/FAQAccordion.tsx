"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/lib/services-data";

interface FAQAccordionProps {
    faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {faqs.map((faq, idx) => (
                <div key={idx} className="faq-item">
                    <button
                        className="faq-trigger"
                        onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        aria-expanded={openIndex === idx}
                    >
                        <span style={{ color: openIndex === idx ? "#f97316" : "#f1f5f9", transition: "color 0.3s" }}>
                            {faq.question}
                        </span>
                        <ChevronDown
                            size={18}
                            style={{
                                color: "#f97316",
                                transition: "transform 0.3s ease",
                                transform: openIndex === idx ? "rotate(180deg)" : "rotate(0deg)",
                                flexShrink: 0,
                            }}
                        />
                    </button>
                    {openIndex === idx && (
                        <div className="faq-content">
                            {faq.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
