"use client";

import { useEffect, useRef } from "react";
import { MAX_PHOTOS, MAX_PHOTO_BYTES, PHOTO_TYPES } from "@/lib/photos";

export type PickedPhoto = { id: string; file: File; preview: string };

/** Lets the visitor choose up to 5 photos and shows thumbnails. Uploading happens on submit. */
export default function PhotoPicker({
  photos,
  onChange,
  onError,
  disabled,
}: {
  photos: PickedPhoto[];
  onChange: (photos: PickedPhoto[]) => void;
  onError: (message: string) => void;
  disabled?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(photos);
  latest.current = photos;

  // Free the thumbnail memory when the form goes away
  useEffect(() => () => latest.current.forEach((p) => URL.revokeObjectURL(p.preview)), []);

  function add(list: FileList | null) {
    if (!list) return;
    const next = [...photos];
    const problems: string[] = [];
    for (const file of Array.from(list)) {
      if (next.length >= MAX_PHOTOS) {
        problems.push(`You can add up to ${MAX_PHOTOS} photos.`);
        break;
      }
      if (!file.type.startsWith("image/") || (file.type && !PHOTO_TYPES.includes(file.type))) {
        problems.push(`${file.name} isn't a supported image.`);
        continue;
      }
      if (file.size > MAX_PHOTO_BYTES) {
        problems.push(`${file.name} is larger than 10 MB.`);
        continue;
      }
      next.push({ id: crypto.randomUUID(), file, preview: URL.createObjectURL(file) });
    }
    onError(problems.join(" "));
    onChange(next);
    if (input.current) input.current.value = "";
  }

  function remove(id: string) {
    const photo = photos.find((p) => p.id === id);
    if (photo) URL.revokeObjectURL(photo.preview);
    onChange(photos.filter((p) => p.id !== id));
    onError("");
  }

  return (
    <div>
      <p className="label">Photos (optional)</p>
      <p className="mt-1 text-sm text-slate-soft">Up to {MAX_PHOTOS} photos, 10 MB each. Pictures of the damage help the contractor understand the job.</p>

      <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {photos.map((p) => (
          <div key={p.id} className="relative aspect-square overflow-hidden rounded-md border border-charcoal/10 bg-sand">
            {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file on the visitor's device */}
            <img src={p.preview} alt={p.file.name} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => remove(p.id)}
              disabled={disabled}
              className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-charcoal/80 text-white hover:bg-charcoal disabled:opacity-50"
              aria-label={`Remove ${p.file.name}`}
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true"><path d="M5.3 4 10 8.7 14.7 4 16 5.3 11.3 10l4.7 4.7-1.3 1.3-4.7-4.7L5.3 16 4 14.7 8.7 10 4 5.3z" /></svg>
            </button>
          </div>
        ))}

        {photos.length < MAX_PHOTOS && (
          <label
            className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-brand-200 bg-brand-50 text-center text-xs font-semibold text-brand-700 hover:border-brand-500 ${disabled ? "pointer-events-none opacity-50" : ""}`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
            Add photo
            <input ref={input} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => add(e.target.files)} disabled={disabled} />
          </label>
        )}
      </div>
    </div>
  );
}
