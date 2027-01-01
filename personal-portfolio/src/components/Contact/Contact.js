import { useState, useMemo, useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Parallax } from "../Parallax/Parallax";
import { Reveal } from "../Reveal/Reveal";
import styles from "./Contact.module.css";

// O servidor gratuito (Render) hiberna: o primeiro acesso pode levar ~50s.
const REQUEST_TIMEOUT_MS = 65000;
const SLOW_HINT_MS = 2500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_IDS = {
  firstName: "contact-first-name",
  lastName: "contact-last-name",
  email: "contact-email",
  message: "contact-message",
};

function validateContact(values) {
  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!firstName) return { field: "firstName", message: "Please enter your first name." };
  if (!lastName) return { field: "lastName", message: "Please enter your last name." };
  if (!email) return { field: "email", message: "Please enter your e-mail address." };
  if (!EMAIL_PATTERN.test(email)) {
    return { field: "email", message: "Please enter a valid e-mail address (e.g. you@example.com)." };
  }
  if (!message) return { field: "message", message: "Please write a short message." };
  return null;
}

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
  const [slow, setSlow] = useState(false);
  const formRef = useRef(null);
  const lastPingRef = useRef(0);
  const isSending = buttonText !== "Send message";

  const API_URL = useMemo(
    () =>
      (
        process.env.REACT_APP_API_URL?.trim() ||
        (window.location.hostname.endsWith("github.io")
          ? "https://portfolio-jwuj.onrender.com"
          : "http://localhost:5000")
      ).replace(/\/+$/, ""),
    []
  );

  // Acorda o servidor antes do envio (ping leve; ignora falhas).
  const wakeServer = () => {
    const now = Date.now();
    if (now - lastPingRef.current < 20000) return;
    lastPingRef.current = now;
    fetch(`${API_URL}/ping`, { cache: "no-store" }).catch(() => {});
  };

  useEffect(() => {
    const timer = window.setTimeout(wakeServer, 1200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [API_URL]);

  const onFormUpdate = (key, value) => {
    setFormDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const invalid = validateContact(formDetails);
    if (invalid) {
      setStatus({ success: false, message: invalid.message });
      formRef.current?.querySelector(`#${FIELD_IDS[invalid.field]}`)?.focus();
      return;
    }

    setStatus({});
    setSlow(false);
    setButtonText("Sending...");
    wakeServer();

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const slowId = window.setTimeout(() => setSlow(true), SLOW_HINT_MS);

    try {
      const payload = Object.fromEntries(
        Object.entries(formDetails).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
      );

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

      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        const error = new Error(result?.message || "Failed to send message");
        error.status = res.status;
        throw error;
      }

      setFormDetails(formInitialDetails);
      setStatus({ success: true, message: "Message sent successfully." });
    } catch (err) {
      const isTimeout = err?.name === "AbortError";
      const isNetwork = err instanceof TypeError;
      let message;
      if (isTimeout) {
        message =
          "The mail server took too long to respond. It may be waking up — please try again in a moment.";
      } else if (isNetwork) {
        message = "Could not reach the mail server. Check your connection and try again.";
      } else if (err?.status >= 500) {
        message =
          "The mail server could not send your message right now. Please try again in a moment, or reach me on LinkedIn or GitHub.";
      } else {
        message = err?.message || "Something went wrong. Please try again.";
      }
      setStatus({ success: false, message });
    } finally {
      window.clearTimeout(timeoutId);
      window.clearTimeout(slowId);
      setSlow(false);
      setButtonText("Send message");
    }
  };

  return (
    <section className={styles.contact} id="connect" aria-labelledby="contact-heading">
      <Container>
        <div className={styles.layout}>
          <Parallax className={styles.infoCol} distance={18}>
          <Reveal className={styles.info} y={22}>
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
          </Reveal>
          </Parallax>

          <Parallax className={styles.formCol} distance={34}>
          <Reveal className={styles.formCard} y={26} amount={0.12} delay={0.1}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className={styles.form}
              noValidate
              aria-busy={isSending}
              onFocusCapture={wakeServer}
            >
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

              {isSending && slow && (
                <p className={styles.hint} role="status" aria-live="polite">
                  Still sending — the mail server may be waking up. This can take up to a minute.
                </p>
              )}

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
          </Reveal>
          </Parallax>
        </div>
      </Container>
    </section>
  );
};
