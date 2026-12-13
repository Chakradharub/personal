import { useEffect, useState } from "react";

// 1. Import your certificate images here (paths are relative to this file), e.g.
// import awsCert from "../images/aws-cert.png";

interface Certification {
    id: string;
    title: string;
    issuer: string;
    image?: string; // imported image; if missing, a placeholder box is shown
}

// 2. Edit these 5 certifications (set `image: yourImportedImage`)
const certifications: Certification[] = [
    {
        id: "cert-1",
        title: "Azure AI-900",
        issuer: "Microsoft",
    },
    {
        id: "cert-2",
        title: "Certified System Administrator",
        issuer: "ServiceNow",
    },
    {
        id: "cert-3",
        title: "Introduction to programming using Python",
        issuer: "Microsoft",
    },
    {
        id: "cert-4",
        title: "Java IoT Developer",
        issuer: "Oracle",
    },
];

const AUTO_SCROLL_MS = 5000; // 5 seconds

function Certifications() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const total = certifications.length;

    const goNext = () => setIndex((i) => (i + 1) % total);
    const goPrev = () => setIndex((i) => (i - 1 + total) % total);

    // Auto-advance every 5 seconds. The timer restarts whenever the slide
    // changes (including manual clicks) and stops while the mouse is over it.
    useEffect(() => {
        if (paused) return;

        const timer = setTimeout(() => {
            setIndex((i) => (i + 1) % total);
        }, AUTO_SCROLL_MS);

        return () => clearTimeout(timer);
    }, [index, paused, total]);

    return (
        <section className="certifications-section">
            <div className="section-heading">
                <h1>Certifications</h1>
            </div>

            <div
                className="cert-carousel"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <button
                    type="button"
                    className="cert-arrow"
                    onClick={goPrev}
                    aria-label="Previous certification"
                >
                    ‹
                </button>

                <div className="cert-viewport">
                    <div
                        className="cert-track"
                        style={{ transform: `translateX(-${index * 100}%)` }}
                    >
                        {certifications.map((cert) => (
                            <div className="cert-slide" key={cert.id}>
                                <div className="cert-card">
                                    <div className="cert-image-area">
                                        {cert.image ? (
                                            <img
                                                src={cert.image}
                                                alt={cert.title}
                                                draggable={false}
                                            />
                                        ) : (
                                            <span className="cert-image-placeholder">Image</span>
                                        )}
                                    </div>

                                    <h3 className="cert-title">{cert.title}</h3>
                                    <p className="cert-issuer">{cert.issuer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    className="cert-arrow"
                    onClick={goNext}
                    aria-label="Next certification"
                >
                    ›
                </button>
            </div>

            {/* Dots */}
            <div className="cert-dots">
                {certifications.map((cert, i) => (
                    <button
                        type="button"
                        key={cert.id}
                        className={`cert-dot ${i === index ? "active" : ""}`}
                        onClick={() => setIndex(i)}
                        aria-label={`Go to certification ${i + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}

export default Certifications;