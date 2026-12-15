import { NextResponse } from "next/server";
import { MAX_PHOTOS, isBlobPhotoUrl } from "@/lib/photos";
import { createServiceClient } from "@/lib/supabase/admin";

// Receives the "Request Roofing Assistance" form.
// Phase 1: emails the lead to you via Resend (if keys are set) and logs it.
// Also saves it to the Supabase "leads" table when Supabase is set up (see README).

const FIELDS = [
  "name", "phone", "email", "contactMethod", "address", "zip",
  "propertyType", "service", "roofType", "roofSize", "timeline", "description",
] as const;

function clean(v: unknown, max = 2000) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bot trap: real people never fill this hidden field
  if (clean(body.company_website)) return NextResponse.json({ ok: true });

  const lead = Object.fromEntries(FIELDS.map((f) => [f, clean(body[f])])) as Record<(typeof FIELDS)[number], string>;

  if (!lead.name || !lead.phone || !/^\d{5}$/.test(lead.zip) || !lead.service) {
    return NextResponse.json({ error: "Please fill in your name, phone, ZIP code and what you need." }, { status: 400 });
  }

  // Optional photo links from Vercel Blob (uploaded by the browser before submitting)
  const photos = (Array.isArray(body.photos) ? body.photos : [])
    .filter((u): u is string => typeof u === "string" && isBlobPhotoUrl(u))
    .slice(0, MAX_PHOTOS);

  const receivedAt = new Date().toISOString();
  console.log("NEW LEAD", JSON.stringify({ ...lead, photos, receivedAt }));

  // Save to the owner dashboard database. If this fails, the email and log still have the lead.
  const db = createServiceClient();
  if (db) {
    const { error } = await db.from("leads").insert({
      name: lead.name,
      phone: lead.phone,
      email: lead.email || null,
      contact_method: lead.contactMethod || null,
      address: lead.address || null,
      zip: lead.zip,
      property_type: lead.propertyType || null,
      service: lead.service,
      roof_type: lead.roofType || null,
      roof_size: lead.roofSize || null,
      timeline: lead.timeline || null,
      description: lead.description || null,
      photos,
    });
    if (error) console.error("Supabase insert error", error.message);
  }

  const { RESEND_API_KEY, LEAD_NOTIFY_EMAIL, LEAD_FROM_EMAIL } = process.env;
  if (RESEND_API_KEY && LEAD_NOTIFY_EMAIL) {
    const rows = FIELDS.map((f) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6470">${f}</td><td style="padding:4px 0"><b>${escapeHtml(lead[f] || "—")}</b></td></tr>`).join("");
    const photoHtml = photos.length
      ? `<h3>Photos (${photos.length})</h3><ol>${photos.map((u, i) => `<li><a href="${escapeHtml(u)}">Photo ${i + 1}</a></li>`).join("")}</ol>`
      : "<p style=\"color:#5b6470\">No photos attached.</p>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: LEAD_FROM_EMAIL || "onboarding@resend.dev",
        to: LEAD_NOTIFY_EMAIL.split(",").map((s) => s.trim()),
        reply_to: lead.email || undefined,
        subject: `New roofing lead: ${lead.propertyType} ${lead.service} — ${lead.zip}`,
        html: `<h2>New roofing lead</h2><table>${rows}</table>${photoHtml}<p style="color:#5b6470">Received ${receivedAt}</p>`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      // Still tell the customer it worked; the lead is in the logs.
    }
  }

  return NextResponse.json({ ok: true });
}
