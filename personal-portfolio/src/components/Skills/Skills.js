import { useRef } from "react";
import styles from "./Skills.module.css";
import { motion, useScroll, useTransform } from "framer-motion";

export const Skills = () => {
  const targetRef = useRef(null);

  // Track scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Transform scroll progress (0 to 1) into horizontal translation
  // Moves the cards container to the left as user scrolls down
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  // Optional: Fade in/out the title based on scroll
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  const skills = [
    { label: "Web Development", percent: 85 },
    { label: "Software Developer", percent: 60 },
    { label: "Data Analyst", percent: 90 },
    { label: "Data Automation", percent: 85 },
    { label: "DevOps", percent: 50 },
    { label: "Cybersecurity", percent: 15 },
  ];

  return (
    <section ref={targetRef} className={styles.scrollSection} id="skills">
      {/* Sticky container that stays in view while scrolling the 300vh section */}
      <div className={styles.stickyContainer}>
        <div className="container h-100">
          <div className="row h-100 align-items-center">

            {/* Left Column - Sticky Heading */}
            <div className="col-12 col-lg-4 mb-5 mb-lg-0">
              <motion.div style={{ opacity }} className={styles.leftContent}>
                <h2 className={styles.title}>
                  My <span className={styles.serifItalic}>Expertise</span>
                </h2>
                <p className={styles.description}>
                  I am constantly improving my programming skills. Over the years, I have built a diverse skill set spanning frontend, backend, data automation, and more. Here is a snapshot of my current proficiencies.
                </p>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator}>
                  <div className={styles.scrollMouse}></div>
                  <span>Scroll to explore</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Horizontal Scrolling Cards */}
            <div className={`col-12 col-lg-8 ${styles.overflowHidden}`}>
              <motion.div style={{ x }} className={styles.skillsListHorizontal}>
                {skills.map((skill, i) => (
                  <div key={i} className={styles.skillCardHorizontal}>
                    <div className={styles.skillHeader}>
                      <h5 className={styles.skillName}>{skill.label}</h5>
                      <span className={styles.skillPercent}>{skill.percent}%</span>
                    </div>
                    <div className={styles.skillBarBg}>
                      <motion.div
                        className={styles.skillBarFill}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percent}%` }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
