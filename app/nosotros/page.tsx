import styles from "./nosotros.module.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";

const team = [
    {
        name: "Lic. Roberto Silva",
        role: "Derecho Corporativo",
        specialty: "Fusiones, Adquisiciones y Gobierno Corporativo",
        image: "/lawyer-1-polanco.png"
    },
    {
        name: "Lic. Elena V. Torres",
        role: "Derecho Inmobiliario",
        specialty: "Desarrollos, Fideicomisos y Regímenes de Propiedad",
        image: "/lawyer-2-polanco.png"
    },
    {
        name: "Lic. Marco Antonio Ruiz",
        role: "Litigio Fiscal y Administrativo",
        specialty: "Defensa Patrimonial y Estrategia Fiscal",
        image: "/lawyer-3-polanco.png"
    },
    {
        name: "Lic. Patricia M. Duran",
        role: "Sucesiones y Patrimonio",
        specialty: "Planeación Sucesoria y Protección de Activos",
        image: "/lawyer-4-polanco.png"
    }
];

export default function NosotrosPage() {
    return (
        <div className={styles.main}>
            <Header />

            <div className={styles.modelContainer}>

                {/* Intro Section with Notary Portrait/Statement */}
                <section className={styles.introSection}>
                    <div className={styles.textColumn}>
                        <h1 className={styles.title}>Nuestra Notaría</h1>

                        <h2 className={styles.sectionSubtitle}>TRADICIÓN, ÉTICA Y EXCELENCIA</h2>
                        <div className={styles.separator}></div>
                        <p>
                            En <strong>Notaría 71</strong>, entendemos que la certeza jurídica es el cimiento de su patrimonio.
                            Bajo la titularidad del <strong>Lic. Eduardo J. Muñoz Pinchetti</strong>, hemos conformado un equipo de abogados de élite,
                            comprometidos con la excelencia y la discreción.
                        </p>
                        <p>
                            Nuestro cuerpo jurídico combina la experiencia de décadas con una visión moderna del derecho notarial.
                            Cada miembro de nuestro equipo está altamente especializado en áreas clave: corporativo, inmobiliario y sucesiones,
                            garantizando una atención integral y personalizada.
                        </p>

                        <div className={styles.commitmentSection}>
                            <div className={styles.separator}></div>
                            <h3 className={styles.commitmentTitle}>Nuestro Compromiso</h3>
                            <ul className={styles.commitmentList}>
                                <li>Atención personalizada por abogados senior.</li>
                                <li>Rigor técnico en cada instrumento notarial.</li>
                                <li>Eficiencia y transparencia en la gestión.</li>
                            </ul>
                        </div>
                    </div>

                    <div className={styles.imageColumn}>
                        <div className={styles.mainImageWrapper}>
                            {/* Reusing the notary portrait or a new one if available. Using original for continuity of the specific person. */}
                            <Image
                                src="/notary-portrait-updated.jpg"
                                alt="Lic. Eduardo J. Muñoz Pinchetti"
                                fill
                                className={styles.mainImage}
                                priority
                            />
                        </div>
                    </div>
                </section>

                {/* Senior Team Section */}
                <section className={styles.teamSection}>
                    <h2 className={styles.teamHeading}>Abogados</h2>

                    <div className={styles.teamGrid}>
                        {team.map((member, index) => (
                            <div key={index} className={styles.memberCard}>
                                <div className={styles.memberImageWrapper}>
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className={styles.memberImage}
                                    />
                                </div>
                                <h3 className={styles.memberName}>{member.name}</h3>
                                <div className={styles.memberRole}>{member.role}</div>
                                <div className={styles.memberSpecialty}>{member.specialty}</div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            <Footer />
        </div>
    );
}
