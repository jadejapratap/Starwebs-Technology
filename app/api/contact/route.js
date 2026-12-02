import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(data.name || "").trim().slice(0, 100);
  const email = String(data.email || "").trim().slice(0, 150);
  const store = String(data.store || "").trim().slice(0, 200);
  const message = String(data.message || "").trim().slice(0, 3000);

  // Honeypot: bots fill this hidden field
  if (data.website) return Response.json({ ok: true });

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Please enter your name, a valid email and a message." }, { status: 400 });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return Response.json({ error: "Email is not configured on the server." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"Starwebs Website" <${GMAIL_USER}>`,
      to: CONTACT_TO || GMAIL_USER,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `New enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nStore: ${store || "-"}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Store:</b> ${esc(store || "-")}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    return Response.json({ error: "Could not send your message. Please try WhatsApp or email." }, { status: 500 });
  }
}
