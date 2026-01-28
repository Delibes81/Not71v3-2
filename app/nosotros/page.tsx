import styles from "./nosotros.module.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Image from "next/image";

const team = [
    {
        name: "Lic. Roberto Silva",
        role: "Derecho Corporativo",
        specialty: "Fusiones, Adquisiciones y Gobierno Corporativo",
        image: "/lawyer-1.png"
    },
    {
        name: "Lic. Elena V. Torres",
        role: "Derecho Inmobiliario",
        specialty: "Desarrollos, Fideicomisos y Regímenes de Propiedad",
        image: "/lawyer-2.png"
    },
    {
        name: "Lic. Marco Antonio Ruiz",
        role: "Litigio Fiscal y Administrativo",
        specialty: "Defensa Patrimonial y Estrategia Fiscal",
        image: "/lawyer-3.png"
    },
    {
        name: "Lic. Patricia M. Duran",
        role: "Sucesiones y Patrimonio",
        specialty: "Planeación Sucesoria y Protección de Activos",
        image: "/lawyer-4.png"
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
                        <h1 className={styles.title}>Nuestra Firma</h1>
                        <p className={styles.subtitle}>Tradición. Ética. Rigor Jurídico.</p>

                        <div className={styles.textBlock}>
                            <p>
                                <span className={styles.highlight}>Notaría 71 CDMX</span> representa la evolución del derecho notarial en México.
                                Bajo la dirección del <strong>Lic. Eduardo J. Muñoz Pinchetti</strong>, nuestra firma trasciende
                                el concepto tradicional de notaría para establecerse como una institución de certeza jurídica integral.
                            </p>
                            <p>
                                Entendemos que cada firma, cada documento y cada protocolo resguarda el patrimonio y el legado de nuestros clientes.
                                Por ello, eliminamos la burocracia innecesaria y nos enfocamos en una ejecución pulcra, eficiente y estrictamente apegada a la legalidad.
                            </p>
                            <p>
                                Nuestro enfoque es quirúrgico: analizamos cada caso con profundidad técnica para ofrecer soluciones que previenen conflictos futuros
                                y blindan los intereses de quienes confían en nosotros.
                            </p>
                        </div>
                    </div>

                    <div className={styles.imageColumn}>
                        <div className={styles.mainImageWrapper}>
                            {/* Reusing the notary portrait or a new one if available. Using original for continuity of the specific person. */}
                            <Image
                                src="/notary-portrait.png"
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
