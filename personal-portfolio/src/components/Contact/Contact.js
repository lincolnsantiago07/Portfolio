import { useState, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../../assets/img/contact-img.svg";
import { motion } from "framer-motion";
import {
  LuUser, LuMail, LuPhone, LuMessageSquare, LuSend,
  LuCircleCheck, LuCircleAlert
} from "react-icons/lu";
import styles from "./Contact.module.css";

export const Contact = () => {
  const formInitialDetails = useMemo(() => ({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    hp: "" // honeypot
  }), []);

  const [formDetails, setFormDetails] = useState(formInitialDetails);
  const [buttonText, setButtonText] = useState("Send");
  const [status, setStatus] = useState({});
  const isSending = buttonText !== "Send";

  const API_URL =
    process.env.REACT_APP_API_URL
    ?? (window.location.hostname.endsWith("github.io")
      ? "https://portfolio-jwuj.onrender.com"
      : "http://localhost:5000");

  const onFormUpdate = (key, value) => {
    setFormDetails(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({});
    setButtonText("Sending...");

    try {
      const payload = Object.fromEntries(
        Object.entries(formDetails).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
      );

      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8", "Accept": "application/json" },
        credentials: "omit",
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(t);

      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result?.message || "Erro ao enviar");

      setFormDetails(formInitialDetails);
      setStatus({ success: true, message: "Message sent successfully" });
    } catch (err) {
      setStatus({
        success: false,
        message: err?.name === "AbortError" ? "Tempo esgotado. Tente novamente." : (err?.message || "Something went wrong.")
      });
    } finally {
      setButtonText("Send");
    }
  };

  return (
    <section className={styles.contact} id="connect">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6}>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={styles.image}
              src={contactImg}
              alt="Illustration of a designer working on a laptop"
            />
          </Col>

          <Col xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={styles.formCard}
            >
              <h2 className={styles.title}>
                Get In <span className={styles.serifItalic}>Touch</span>
              </h2>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <LuUser className={styles.icon} />
                    <input
                      className={styles.control}
                      type="text"
                      value={formDetails.firstName}
                      placeholder="First Name"
                      aria-label="First name"
                      autoComplete="given-name"
                      onChange={(e) => onFormUpdate("firstName", e.target.value)}
                      required
                      maxLength={60}
                      pattern="[A-Za-zÀ-ÿ' -]{1,60}"
                      disabled={isSending}
                    />
                  </div>

                  <div className={styles.field}>
                    <LuUser className={styles.icon} />
                    <input
                      className={styles.control}
                      type="text"
                      value={formDetails.lastName}
                      placeholder="Last Name"
                      aria-label="Last name"
                      autoComplete="family-name"
                      onChange={(e) => onFormUpdate("lastName", e.target.value)}
                      required
                      maxLength={60}
                      pattern="[A-Za-zÀ-ÿ' -]{1,60}"
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <LuMail className={styles.icon} />
                    <input
                      className={styles.control}
                      type="email"
                      value={formDetails.email}
                      placeholder="Email Address"
                      aria-label="Email address"
                      autoComplete="email"
                      onChange={(e) => onFormUpdate("email", e.target.value)}
                      required
                      maxLength={254}
                      inputMode="email"
                      disabled={isSending}
                    />
                  </div>

                  <div className={styles.field}>
                    <LuPhone className={styles.icon} />
                    <input
                      className={styles.control}
                      type="tel"
                      value={formDetails.phone}
                      placeholder="Phone No."
                      aria-label="Phone number"
                      autoComplete="tel"
                      onChange={(e) => onFormUpdate("phone", e.target.value)}
                      maxLength={40}
                      inputMode="tel"
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <LuMessageSquare className={styles.icon} />
                  <input
                    className={styles.control}
                    type="text"
                    value={formDetails.subject}
                    placeholder="Subject"
                    aria-label="Subject"
                    onChange={(e) => onFormUpdate("subject", e.target.value)}
                    maxLength={140}
                    disabled={isSending}
                  />
                </div>

                <div className={styles.field}>
                  <LuMessageSquare className={styles.icon} />
                  <textarea
                    className={`${styles.control} ${styles.textarea}`}
                    rows={6}
                    value={formDetails.message}
                    placeholder="Message"
                    aria-label="Message"
                    onChange={(e) => onFormUpdate("message", e.target.value)}
                    required
                    maxLength={4000}
                    disabled={isSending}
                  />
                </div>

                <input
                  type="text"
                  name="company"
                  value={formDetails.hp}
                  onChange={(e) => onFormUpdate("hp", e.target.value)}
                  style={{ position: "absolute", left: "-5000px" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <button className={styles.button} type="submit" disabled={isSending}>
                  {isSending ? (
                    <>
                      <span className={styles.spinner} aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <LuSend className={styles.btnIcon} />
                      Send
                    </>
                  )}
                </button>

                {status.message && (
                  <div
                    className={`${styles.alert} ${status.success ? styles.alertSuccess : styles.alertError}`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.success ? <LuCircleCheck /> : <LuCircleAlert />}
                    <span>{status.message}</span>
                  </div>
                )}
              </form>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
