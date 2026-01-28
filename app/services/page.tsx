import styles from "./services.module.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { ServicesAccordion } from "@/components/services-accordion";

export default function ServicesPage() {
    return (
        <div className={styles.main}>
            <Header />

            {/* Vanguard Hero: Split Layout */}
            <div className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>Nuestros Servicios</h1>
                    <p className={styles.subtitle}>
                        Soluciones jurídicas de precisión para un entorno complejo.
                        Desde operaciones corporativas hasta la protección patrimonial, garantizamos rigor y transparencia.
                    </p>
                </div>

                <div className={styles.heroImageContainer}>
                    <Image
                        src="/services-hero-new.png"
                        alt="Detalle Arquitectónico y Legal"
                        fill
                        className={styles.heroImage}
                        priority
                    />
                </div>
            </div>

            {/* Accordion Section */}
            <div className={`container ${styles.content}`}>
                <ServicesAccordion />
            </div>

            <Footer />
        </div>
    );
}
