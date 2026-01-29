"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./hero.module.css";
import { Button } from "./ui/button";

export function Hero() {
    // Vanguard Easing: cubic-bezier(0.16, 1, 0.3, 1)
    const vanguardEase = [0.16, 1, 0.3, 1];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1, // Faster stagger
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1] as const
            }
        }
    };

    const imageVariants = {
        hidden: { x: 50, opacity: 0, scale: 1.05 },
        visible: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1] as const,
                delay: 0.2
            }
        }
    };

    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className={styles.label}>
                        <div className={styles.line}></div>
                        <span>Notaría 71 CDMX</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className={styles.title}>
                        CERTEZA<br />
                        JURÍDICA.
                    </motion.h1>

                    <motion.p variants={itemVariants} className={styles.subtitle}>
                        La vanguardia de la tradición notarial.
                        Precisión, transparencia y una nueva perspectiva del derecho en México.
                    </motion.p>

                    <motion.div variants={itemVariants} className={styles.actions}>
                        <Button className={styles.ctaPrimary}>INICIAR TRÁMITE</Button>
                    </motion.div>
                </motion.div>

                {/* Asymmetric Image Container */}
                <motion.div
                    className={styles.imageContainer}
                    initial="hidden"
                    animate="visible"
                    variants={imageVariants}
                >
                    <Image
                        src="/Not71fachada.webp"
                        alt="Arquitectura Vanguardista Notaría 71"
                        fill
                        className={styles.heroImage}
                        priority
                    />
                </motion.div>
            </div>
        </section>
    );
}
