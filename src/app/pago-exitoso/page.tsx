"use client";

import Link from "next/link";

export default function PagoExitosoPage() {
    return (
        <>
            <nav className="navbar navbar-scrolled">
                <div className="navbar-inner">
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <span
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontWeight: 800,
                                fontSize: "1.3rem",
                                color: "#0f172a",
                            }}
                        >
                            DOCTOR <span className="gradient-text">FOAM</span>
                        </span>
                    </Link>
                    <Link href="/" style={{ color: "#475569", textDecoration: "none", fontSize: "0.9rem", fontFamily: "var(--font-heading)", fontWeight: 600 }}>
                        ← Inicio
                    </Link>
                </div>
            </nav>

            <main
                style={{
                    paddingTop: "6rem",
                    minHeight: "80vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <section className="section-padding" style={{ width: "100%" }}>
                    <div className="container" style={{ maxWidth: "680px", textAlign: "center" }}>
                        <div className="glass-card" style={{ padding: "3rem 2rem" }}>
                            <div
                                style={{
                                    width: "84px",
                                    height: "84px",
                                    borderRadius: "50%",
                                    background: "rgba(22, 163, 74, 0.12)",
                                    border: "2px solid #22c55e",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 1.5rem",
                                    fontSize: "2.4rem",
                                }}
                            >
                                💬
                            </div>

                            <span className="section-label">Atención Directa y Personalizada</span>
                            <h1 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)", marginBottom: "1rem", color: "#0f172a" }}>
                                Agenda y Atención por{" "}
                                <span className="gradient-text">WhatsApp</span>
                            </h1>

                            <p style={{ color: "#475569", fontSize: "1.02rem", lineHeight: 1.7, maxWidth: "520px", margin: "0 auto 2rem" }}>
                                Todas nuestras cotizaciones, compras de paquetes y confirmaciones de citas a domicilio en CDMX y EdoMex se coordinan directamente por WhatsApp con un asesor de Doctor Foam.
                            </p>

                            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", alignItems: "center" }}>
                                <a
                                    href="https://wa.me/525610846022?text=Hola%20Doctor%20Foam%2C%20quiero%20cotizar%20y%20agendar%20un%20servicio%20a%20domicilio"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-cta-location="fallback_whatsapp_primary"
                                    className="btn-premium"
                                    style={{
                                        display: "inline-flex",
                                        width: "100%",
                                        maxWidth: "340px",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        fontSize: "1rem",
                                        padding: "0.95rem 1.75rem",
                                        background: "linear-gradient(135deg, #16a34a, #15803d)",
                                    }}
                                >
                                    💬 Contactar por WhatsApp
                                </a>

                                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", width: "100%" }}>
                                    <Link href="/reservar" className="btn-outline" style={{ minWidth: "160px", justifyContent: "center" }}>
                                        📅 Ir al Cotizador
                                    </Link>
                                    <Link href="/" className="btn-outline" style={{ minWidth: "160px", justifyContent: "center" }}>
                                        Volver al Inicio
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div className="footer-bottom" style={{ borderTop: "none", marginTop: 0 }}>
                    <p>&copy; {new Date().getFullYear()} Doctor Foam México. Todos los derechos reservados.</p>
                    <p style={{ marginTop: "0.5rem" }}>
                        <Link href="/" style={{ color: "#64748b", textDecoration: "underline" }}>Inicio</Link>{" · "}
                        <Link href="/lavado-recurrente-autos-domicilio" style={{ color: "#64748b", textDecoration: "underline" }}>Lavado Recurrente</Link>{" · "}
                        <Link href="/lavado-profundo-vehiculos-cdmx" style={{ color: "#64748b", textDecoration: "underline" }}>Lavado Profundo</Link>{" · "}
                        <Link href="/membresia-doctor-foam" style={{ color: "#64748b", textDecoration: "underline" }}>Membresía</Link>{" · "}
                        <a href="/brochure-doctor-foam.pdf" download="Brochure-Corporativo-Doctor-Foam-2026.pdf" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontWeight: 700, textDecoration: "underline" }}>📄 Descargar Brochure PDF</a>
                    </p>
                </div>
            </footer>
        </>
    );
}
