require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const nodemailer = require('nodemailer');
const validator = require('validator');

const app = express();

/* ------------------------ Segurança base ------------------------ */
app.disable('x-powered-by');

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(express.json({ limit: '32kb' }));
app.use(hpp());

/* ----------------------------- CORS ----------------------------- */
const ALLOWED = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean); // ex.: "https://lincolnsantiago07.github.io,http://localhost:3000"

const corsOptions = {
  origin(origin, cb) {
    if (!origin) return cb(null, true);                 // curl/healthcheck etc.
    if (ALLOWED.includes(origin)) return cb(null, true);
    return cb(null, false);                              // nega sem 500
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

/* --------------- Rate limit + Slow down na /contact -------------- */
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false
});
const speedLimiter = slowDown({
  windowMs: 60 * 1000,
  delayAfter: 3,
  delayMs: () => 250,
  validate: { delayMs: false }
});

/* --------------------- Utilidades de sanitização --------------------- */
function escapeHtml(s = '') {
  return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
// Texto puro (sem HTML): remove caracteres de controle e normaliza espaços.
function clean(s = '', max = 2000) {
  return String(s).replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}
// Mensagem: mantém quebras de linha, remove o resto dos caracteres de controle.
function cleanMessage(s = '', max = 4000) {
  return String(s)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

/* --------------------------- Envio de e-mail ---------------------------
   O plano gratuito do Render bloqueia saída SMTP nas portas 25/465/587.
   Por isso o envio usa primeiro uma API HTTPS (porta 443), se configurada:
     - RESEND_API_KEY  → Resend (https://resend.com)
     - BREVO_API_KEY   → Brevo  (https://brevo.com)
   Sem nenhuma das duas, cai no SMTP do Gmail (útil localmente).            */
const RESEND_API_KEY = (process.env.RESEND_API_KEY || '').trim();
const BREVO_API_KEY = (process.env.BREVO_API_KEY || '').trim();
const FROM_NAME = process.env.FROM_NAME || 'Portfolio – Lincoln';
const SMTP_USER = process.env.SMTP_USER || '';
const FROM_EMAIL = process.env.FROM_EMAIL || SMTP_USER;
const TO_EMAIL = process.env.TO_EMAIL || SMTP_USER;

const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: { user: SMTP_USER, pass: process.env.SMTP_PASS },
  pool: true,
  maxConnections: 1,
  maxMessages: 50,
  rateDelta: 60_000,
  rateLimit: 15,
  socketTimeout: 20_000,
  connectionTimeout: 10_000,
  greetingTimeout: 10_000
});

if (!RESEND_API_KEY && !BREVO_API_KEY) {
  transporter.verify()
    .then(() => console.log('[SMTP] OK'))
    .catch(e => console.error('[SMTP] Falha na verificação:', e.message));
}

async function sendViaResend({ replyTo, subject, text, html }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: [TO_EMAIL],
      reply_to: replyTo,
      subject,
      text,
      html
    })
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend ${res.status}: ${detail.slice(0, 300)}`);
  }
}

async function sendViaBrevo({ replyTo, subject, text, html }) {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': BREVO_API_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      sender: { name: FROM_NAME, email: FROM_EMAIL },
      to: [{ email: TO_EMAIL }],
      replyTo: { email: replyTo },
      subject,
      textContent: text,
      htmlContent: html
    })
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Brevo ${res.status}: ${detail.slice(0, 300)}`);
  }
}

function sendContactEmail({ replyTo, subject, text, html }) {
  if (RESEND_API_KEY) return sendViaResend({ replyTo, subject, text, html });
  if (BREVO_API_KEY) return sendViaBrevo({ replyTo, subject, text, html });
  return transporter.sendMail({
    from: `${FROM_NAME} <${FROM_EMAIL}>`,
    to: TO_EMAIL,
    replyTo,
    subject,
    text,
    html
  });
}

/* -------------------------- Healthchecks -------------------------- */
app.get('/', (_req, res) => res.type('text').send('OK'));
app.get('/ping', (_req, res) => res.json({ ok: true }));

/* ---------------------------- Endpoint ---------------------------- */
app.post('/contact', speedLimiter, limiter, async (req, res) => {
  try {
    const { firstName, lastName, email, phone, message, subject, hp } = req.body || {};
    if (hp) return res.json({ code: 200, message: 'OK' });

    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({ code: 400, message: 'Required fields missing.' });
    }
    if (!validator.isEmail(String(email))) {
      return res.status(400).json({ code: 400, message: 'Invalid e-mail.' });
    }
    const normalizedEmail = validator.normalizeEmail(String(email), { gmail_remove_dots: false });
    if (!normalizedEmail || !validator.isEmail(normalizedEmail)) {
      return res.status(400).json({ code: 400, message: 'Invalid e-mail .' });
    }

    const safe = {
      firstName: clean(firstName, 60),
      lastName:  clean(lastName, 60),
      email:     String(email).trim().replace(/[\r\n\u0000-\u001F\u007F]/g, '').slice(0, 254),
      phone:     clean(phone || '', 40),
      subject:   clean(subject || '', 140),
      message:   cleanMessage(message, 4000)
    };

    const subj = safe.subject || `Contato do Portfólio — ${safe.firstName} ${safe.lastName}`;
    const text =
`Nome: ${safe.firstName} ${safe.lastName}
E-mail: ${safe.email}
Telefone: ${safe.phone || '-'}
Assunto: ${subj}

${safe.message}`;

    const h = {
      firstName: escapeHtml(safe.firstName),
      lastName: escapeHtml(safe.lastName),
      email: escapeHtml(safe.email),
      phone: escapeHtml(safe.phone || '-'),
      subject: escapeHtml(subj),
      message: escapeHtml(safe.message).replace(/\n/g, '<br/>')
    };
    const html = `
      <div style="font-family: system-ui,-apple-system,Segoe UI,Roboto,sans-serif; line-height:1.45">
        <h2 style="margin:0 0 12px">Nova mensagem do portfólio</h2>
        <p><strong>Nome:</strong> ${h.firstName} ${h.lastName}</p>
        <p><strong>E-mail:</strong> ${h.email}</p>
        <p><strong>Telefone:</strong> ${h.phone}</p>
        <p><strong>Assunto:</strong> ${h.subject}</p>
        <hr style="border:none;border-top:1px solid #eee;margin:16px 0" />
        <div>${h.message}</div>
      </div>
    `;

    await sendContactEmail({ replyTo: safe.email, subject: subj, text, html });

    return res.json({ code: 200, message: 'Message sent successfully' });
  } catch (err) {
    console.error('[CONTACT] erro:', err);
    return res.status(500).json({ code: 500, message: 'Failed to send email' });
  }
});

/* --------------------------- Inicialização --------------------------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
