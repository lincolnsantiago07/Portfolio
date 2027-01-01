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
      if (!res.ok) throw new Error(result?.message || "Failed to send message");

      setFormDetails(formInitialDetails);
      setStatus({ success: true, message: "Message sent successfully" });
    } catch (err) {
      setStatus({
        success: false,
        message: err?.name === "AbortError"
          ? "Request timed out. Please try again."
          : (err?.message || "Something went wrong. Please try again.")
      });
    } finally {
      setButtonText("Send");
    }
  };

  return (
    <section className={styles.contact} id="connect" aria-labelledby="contact-heading">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} lg={6} className={styles.imageCol}>
            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={styles.image}
              src={contactImg}
              alt="Illustration of a developer working on a laptop"
              width={785}
              height={589}
              loading="lazy"
              decoding="async"
            />
          </Col>

          <Col xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={styles.formCard}
            >
              <h2 id="contact-heading" className={styles.title}>
                Get In <span className={styles.serifItalic}>Touch</span>
              </h2>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label htmlFor="contact-first-name" className="visually-hidden">First name</label>
                    <LuUser className={styles.icon} aria-hidden="true" />
                    <input
                      id="contact-first-name"
                      className={styles.control}
                      type="text"
                      value={formDetails.firstName}
                      placeholder="First Name"
                      autoComplete="given-name"
                      onChange={(e) => onFormUpdate("firstName", e.target.value)}
                      required
                      maxLength={60}
                      pattern="[A-Za-zÀ-ÿ' -]{1,60}"
                      disabled={isSending}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-last-name" className="visually-hidden">Last name</label>
                    <LuUser className={styles.icon} aria-hidden="true" />
                    <input
                      id="contact-last-name"
                      className={styles.control}
                      type="text"
                      value={formDetails.lastName}
                      placeholder="Last Name"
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
                    <label htmlFor="contact-email" className="visually-hidden">Email address</label>
                    <LuMail className={styles.icon} aria-hidden="true" />
                    <input
                      id="contact-email"
                      className={styles.control}
                      type="email"
                      value={formDetails.email}
                      placeholder="Email Address"
                      autoComplete="email"
                      onChange={(e) => onFormUpdate("email", e.target.value)}
                      required
                      maxLength={254}
                      inputMode="email"
                      disabled={isSending}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-phone" className="visually-hidden">Phone number (optional)</label>
                    <LuPhone className={styles.icon} aria-hidden="true" />
                    <input
                      id="contact-phone"
                      className={styles.control}
                      type="tel"
                      value={formDetails.phone}
                      placeholder="Phone No."
                      autoComplete="tel"
                      onChange={(e) => onFormUpdate("phone", e.target.value)}
                      maxLength={40}
                      inputMode="tel"
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-subject" className="visually-hidden">Subject (optional)</label>
                  <LuMessageSquare className={styles.icon} aria-hidden="true" />
                  <input
                    id="contact-subject"
                    className={styles.control}
                    type="text"
                    value={formDetails.subject}
                    placeholder="Subject"
                    onChange={(e) => onFormUpdate("subject", e.target.value)}
                    maxLength={140}
                    disabled={isSending}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className="visually-hidden">Message</label>
                  <LuMessageSquare className={`${styles.icon} ${styles.textareaIcon}`} aria-hidden="true" />
                  <textarea
                    id="contact-message"
                    className={`${styles.control} ${styles.textarea}`}
                    rows={5}
                    value={formDetails.message}
                    placeholder="Message"
                    onChange={(e) => onFormUpdate("message", e.target.value)}
                    required
                    maxLength={4000}
                    disabled={isSending}
                  />
                </div>

                {/* honeypot anti-spam */}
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
                      <LuSend className={styles.btnIcon} aria-hidden="true" />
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
                    {status.success
                      ? <LuCircleCheck aria-hidden="true" />
                      : <LuCircleAlert aria-hidden="true" />}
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
