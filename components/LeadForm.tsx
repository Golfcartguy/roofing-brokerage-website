"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { upload } from "@vercel/blob/client";
import PhotoPicker, { type PickedPhoto } from "@/components/PhotoPicker";
import { disclosure } from "@/lib/site";

const roofTypes = ["Asphalt shingle", "Metal", "Flat / low-slope", "Tile", "Not sure"];

export default function LeadForm({ defaultService = "" }: { defaultService?: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<PickedPhoto[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [progress, setProgress] = useState("");

  async function uploadPhotos() {
    const urls: string[] = [];
    for (const [i, p] of photos.entries()) {
      setProgress(`Uploading photo ${i + 1} of ${photos.length}…`);
      const safeName = p.file.name.replace(/[^\w.-]+/g, "-").slice(-80) || "photo.jpg";
      const blob = await upload(`lead-photos/${safeName}`, p.file, {
        access: "public",
        handleUploadUrl: "/api/upload",
        multipart: p.file.size > 5 * 1024 * 1024,
      });
      urls.push(blob.url);
    }
    setProgress("");
    return urls;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data: Record<string, unknown> = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      if (photos.length) {
        try {
          data.photos = await uploadPhotos();
        } catch {
          setProgress("");
          throw new Error("We couldn't upload your photos. Remove them and submit again, or call us and we'll get them another way.");
        }
      }
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please call us instead.");
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Honeypot: hidden from people, bots fill it in */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset>
        <legend className="font-display text-lg font-bold">1. Your contact info</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Full name *</label>
            <input id="name" name="name" required className="field" autoComplete="name" />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone *</label>
            <input id="phone" name="phone" type="tel" required className="field" autoComplete="tel" />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="field" autoComplete="email" />
          </div>
          <div>
            <label className="label" htmlFor="contactMethod">Best way to reach you</label>
            <select id="contactMethod" name="contactMethod" className="field" defaultValue="Phone call">
              <option>Phone call</option>
              <option>Text message</option>
              <option>Email</option>
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">2. The property</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="address">Street address</label>
            <input id="address" name="address" className="field" autoComplete="street-address" />
          </div>
          <div>
            <label className="label" htmlFor="zip">ZIP code *</label>
            <input id="zip" name="zip" required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} className="field" autoComplete="postal-code" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {["Residential", "Commercial"].map((t, i) => (
            <label key={t} className="flex cursor-pointer items-center gap-2 rounded-md border border-charcoal/15 px-4 py-2.5 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50">
              <input type="radio" name="propertyType" value={t} defaultChecked={i === 0} className="accent-brand-600" /> {t}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">3. The project</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="service">What do you need? *</label>
            <select id="service" name="service" required className="field" defaultValue={defaultService}>
              <option value="" disabled>Choose one</option>
              <option value="repair">Roof repair / leak</option>
              <option value="replacement">Full roof replacement</option>
              <option value="storm">Storm damage</option>
              <option value="inspection">Inspection</option>
              <option value="other">Something else</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="roofType">Roof type</label>
            <select id="roofType" name="roofType" className="field" defaultValue="Not sure">
              {roofTypes.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="roofSize">Approx. size (if known)</label>
            <input id="roofSize" name="roofSize" placeholder="e.g. 2,000 sq ft home" className="field" />
          </div>
          <div>
            <label className="label" htmlFor="timeline">Timeline</label>
            <select id="timeline" name="timeline" className="field" defaultValue="Within a month">
              <option>Emergency / active leak</option>
              <option>Within a month</option>
              <option>1–3 months</option>
              <option>Just planning</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="description">Describe the problem</label>
            <textarea id="description" name="description" rows={4} className="field" placeholder="Where is the damage? How old is the roof? Anything else we should know?" />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="sr-only">Photos</legend>
        <PhotoPicker photos={photos} onChange={setPhotos} onError={setPhotoError} disabled={status === "sending"} />
        {photoError && <p className="mt-2 text-sm text-red-700">{photoError}</p>}
      </fieldset>

      <p className="rounded-md bg-sand p-4 text-xs leading-relaxed text-slate-soft">{disclosure}</p>

      {status === "error" && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? progress || "Sending…" : "Submit My Request"}
      </button>
      <p className="text-xs text-slate-soft">
        By submitting, you agree to be contacted and to our{" "}
        <Link href="/privacy" className="font-semibold text-brand-600 underline">Privacy Policy</Link>.
      </p>
    </form>
  );
}
