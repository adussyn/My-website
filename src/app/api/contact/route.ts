const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "Adussyn@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ?? "Website Inquiry <onboarding@resend.dev>";

const fields = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["weddingDate", "Wedding date"],
  ["venue", "Venue, city, state"],
  ["message", "Message"],
] as const;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not configured." }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const data: Record<string, string> = {};
  for (const [key] of fields) {
    const value = body[key];
    data[key] = typeof value === "string" ? value.trim().slice(0, 5000) : "";
  }

  // Wedding inquiries carry a venue; general messages carry free text.
  const isWedding = Boolean(data.venue || data.weddingDate);
  const complete = isWedding
    ? data.phone && data.venue
    : data.message;
  if (!data.firstName || !data.lastName || !complete) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const rows = fields
    .map(
      ([key, label]) =>
        `<p><strong>${label}:</strong><br>${escapeHtml(data[key] || "—").replace(/\n/g, "<br>")}</p>`
    )
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: data.email,
      subject: `${isWedding ? "Wedding inquiry" : "Website message"} from ${data.firstName} ${data.lastName}`.replace(/[\r\n]/g, " "),
      html: rows,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend error", res.status, await res.text());
    return Response.json({ error: "Could not send your message." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
