type InquiryRecord = {
  full_name?: string | null;
  work_email?: string | null;
  organisation_event?: string | null;
  message?: string | null;
  source_page?: string | null;
  created_at?: string | null;
};

type WebhookPayload = {
  type?: string;
  table?: string;
  schema?: string;
  record?: InquiryRecord;
};

const RESEND_EMAIL_URL = "https://api.resend.com/emails";
const NOTIFICATION_RECIPIENT = "therealveev@gmail.com";
const DEFAULT_FROM_EMAIL = "Vivian Achebe <onboarding@resend.dev>";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const jsonHeaders = {
  "content-type": "application/json",
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: jsonHeaders,
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clean(value?: string | null) {
  return value?.trim() || "Not provided";
}

function isEmail(value?: string | null) {
  return value ? emailPattern.test(value.trim()) : false;
}

function formatCreatedAt(value?: string | null) {
  if (!value) {
    return "Not provided";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
}

function inquiryHtml(record: InquiryRecord) {
  const fields = [
    ["Full name", clean(record.full_name)],
    ["Work email", clean(record.work_email)],
    ["Organisation & event", clean(record.organisation_event)],
    ["Source page", clean(record.source_page)],
    ["Created at", formatCreatedAt(record.created_at)],
  ];

  const rows = fields
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding: 10px 14px; color: #6b5260; font-size: 13px; border-bottom: 1px solid #eadfd4;">${escapeHtml(label)}</td>
          <td style="padding: 10px 14px; color: #351c2b; font-size: 14px; border-bottom: 1px solid #eadfd4;">${escapeHtml(value)}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <div style="font-family: Inter, Arial, sans-serif; background: #f8f3ea; padding: 28px;">
      <div style="max-width: 640px; margin: 0 auto; background: #fffaf3; border: 1px solid #eadfd4; padding: 28px;">
        <p style="margin: 0 0 8px; color: #9c7d83; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;">New speaking inquiry</p>
        <h1 style="margin: 0 0 22px; color: #351c2b; font-family: Georgia, serif; font-size: 32px; font-weight: 400;">A new inquiry was submitted.</h1>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tbody>${rows}</tbody>
        </table>
        <div style="padding: 18px; background: #f3eadf; color: #351c2b; line-height: 1.65; white-space: pre-wrap;">${escapeHtml(clean(record.message))}</div>
      </div>
    </div>
  `;
}

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");

  if (!resendApiKey) {
    return jsonResponse({ error: "Missing RESEND_API_KEY secret" }, 500);
  }

  let payload: WebhookPayload;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload" }, 400);
  }

  if (
    payload.type !== "INSERT" ||
    payload.schema !== "public" ||
    payload.table !== "inquiries" ||
    !payload.record
  ) {
    return jsonResponse({ error: "Unexpected webhook payload" }, 400);
  }

  const record = payload.record;
  const from = Deno.env.get("RESEND_FROM_EMAIL") || DEFAULT_FROM_EMAIL;
  const subjectName = clean(record.full_name);
  const emailBody: Record<string, unknown> = {
    from,
    to: [NOTIFICATION_RECIPIENT],
    subject: `New inquiry from ${subjectName}`,
    html: inquiryHtml(record),
  };

  if (isEmail(record.work_email)) {
    emailBody.reply_to = record.work_email?.trim();
  }

  const resendResponse = await fetch(RESEND_EMAIL_URL, {
    method: "POST",
    headers: {
      authorization: `Bearer ${resendApiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(emailBody),
  });

  if (!resendResponse.ok) {
    const details = await resendResponse.text();
    return jsonResponse(
      {
        error: "Resend email delivery failed",
        details,
      },
      502,
    );
  }

  const result = await resendResponse.json();

  return jsonResponse({ ok: true, result });
});
