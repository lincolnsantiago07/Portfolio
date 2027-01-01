import { useState, useMemo } from "react";
import { Container } from "react-bootstrap";
import { motion } from "framer-motion";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import styles from "./Contact.module.css";

export const Contact = () => {
  const formInitialDetails = useMemo(
    () => ({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      hp: "", // honeypot
    }),
    []
  );

  const [formDetails, setFormDetails] = useState(formInitialDetails);
  const [buttonText, setButtonText] = useState("Send message");
  const [status, setStatus] = useState({});
  const isSending = buttonText !== "Send message";

  const API_URL =
    process.env.REACT_APP_API_URL ??
    (window.location.hostname.endsWith("github.io")
      ? "https://portfolio-jwuj.onrender.com"
      : "http://localhost:5000");

  const onFormUpdate = (key, value) => {
    setFormDetails((prev) => ({ ...prev, [key]: value }));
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
        headers: {
          "Content-Type": "application/json;charset=utf-8",
          Accept: "application/json",
        },
        credentials: "omit",
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(t);

      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result?.message || "Failed to send message");

      setFormDetails(formInitialDetails);
      setStatus({ success: true, message: "Message sent successfully." });
    } catch (err) {
      const isTimeout = err?.name === "AbortError";
      const isNetwork = err instanceof TypeError;
      setStatus({
        success: false,
        message: isTimeout
          ? "Request timed out. Please try again."
          : isNetwork
            ? "Failed to send message. Check your connection or try again shortly."
            : err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setButtonText("Send message");
    }
  };

  return (
    <section className={styles.contact} id="connect" aria-labelledby="contact-heading">
      <Container>
        <div className={styles.layout}>
          <div className={styles.info}>
            <h2 id="contact-heading" className={styles.title}>
              Get in touch
            </h2>
            <p className={styles.lead}>
              Have a project in mind, a role to fill, or a question about something on this page?
              Send a message.
            </p>

            <div className={styles.sideLinks}>
              <a
                href="https://github.com/lincolnsantiago07"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sideLink}
              >
                <SiGithub aria-hidden="true" />
                GitHub
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/linkfwee"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sideLink}
              >
                <SiLinkedin aria-hidden="true" />
                LinkedIn
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
            </div>

            <p className={styles.aside}>
              Prefer social? Those two are the quickest way to find me.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={styles.formCard}
          >
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label htmlFor="contact-first-name" className={styles.label}>
                    First name
                  </label>
                  <div className={styles.inputWrap}>
                    <PixelIcon name="user" size={15} className={styles.inputIcon} />
                    <input
                      id="contact-first-name"
                      className={styles.control}
                      type="text"
                      value={formDetails.firstName}
                      placeholder="Jane"
                      autoComplete="given-name"
                      onChange={(e) => onFormUpdate("firstName", e.target.value)}
                      required
                      maxLength={60}
                      pattern="[A-Za-zÀ-ÿ' -]{1,60}"
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-last-name" className={styles.label}>
                    Last name
                  </label>
                  <div className={styles.inputWrap}>
                    <PixelIcon name="user" size={15} className={styles.inputIcon} />
                    <input
                      id="contact-last-name"
                      className={styles.control}
                      type="text"
                      value={formDetails.lastName}
                      placeholder="Doe"
                      autoComplete="family-name"
                      onChange={(e) => onFormUpdate("lastName", e.target.value)}
                      required
                      maxLength={60}
                      pattern="[A-Za-zÀ-ÿ' -]{1,60}"
                      disabled={isSending}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.row2}>
                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <div className={styles.inputWrap}>
                    <PixelIcon name="mail" size={15} className={styles.inputIcon} />
                    <input
                      id="contact-email"
                      className={styles.control}
                      type="email"
                      value={formDetails.email}
                      placeholder="you@example.com"
                      autoComplete="email"
                      onChange={(e) => onFormUpdate("email", e.target.value)}
                      required
                      maxLength={254}
                      inputMode="email"
                      disabled={isSending}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-phone" className={styles.label}>
                    Phone <span className={styles.optional}>(optional)</span>
                  </label>
                  <div className={styles.inputWrap}>
                    <PixelIcon name="phone" size={15} className={styles.inputIcon} />
                    <input
                      id="contact-phone"
                      className={styles.control}
                      type="tel"
                      value={formDetails.phone}
                      placeholder="+1 555 010 2030"
                      autoComplete="tel"
                      onChange={(e) => onFormUpdate("phone", e.target.value)}
                      maxLength={40}
                      inputMode="tel"
                      disabled={isSending}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject <span className={styles.optional}>(optional)</span>
                </label>
                <div className={styles.inputWrap}>
                  <PixelIcon name="message" size={15} className={styles.inputIcon} />
                  <input
                    id="contact-subject"
                    className={styles.control}
                    type="text"
                    value={formDetails.subject}
                    placeholder="Project inquiry"
                    onChange={(e) => onFormUpdate("subject", e.target.value)}
                    maxLength={140}
                    disabled={isSending}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <div className={styles.inputWrap}>
                  <PixelIcon
                    name="message"
                    size={15}
                    className={`${styles.inputIcon} ${styles.textareaIcon}`}
                  />
                  <textarea
                    id="contact-message"
                    className={`${styles.control} ${styles.textarea}`}
                    rows={5}
                    value={formDetails.message}
                    placeholder="Tell me a bit about it..."
                    onChange={(e) => onFormUpdate("message", e.target.value)}
                    required
                    maxLength={4000}
                    disabled={isSending}
                  />
                </div>
              </div>

              {/* honeypot anti-spam */}
              <input
                type="text"
                name="company"
                value={formDetails.hp}
                onChange={(e) => onFormUpdate("hp", e.target.value)}
                className={styles.honeypot}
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
                    Send message
                    <PixelIcon name="arrowRight" size={17} />
                  </>
                )}
              </button>

              {status.message && (
                <div
                  className={`${styles.alert} ${
                    status.success ? styles.alertSuccess : styles.alertError
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <PixelIcon name={status.success ? "check" : "alert"} size={16} />
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
