// Shared artwork for generated images (social share card and Apple touch icon).
// Mirrors the house logo in components/Header.tsx and the colors in app/globals.css.
import { site } from "@/lib/site";

export const colors = {
  brand50: "#eef5fc",
  brand100: "#d6e7f7",
  brand600: "#1f5fa8",
  brand700: "#184c88",
  brand900: "#0f2d52",
};

export function HouseLogo({ size, rounded = true }: { size: number; rounded?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx={rounded ? 7 : 0} fill={colors.brand600} />
      <path d="M6 17 16 8l10 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 15.5V24h12v-8.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

export const shareAlt = `${site.name}: ${site.tagline}`;
export const shareSize = { width: 1200, height: 630 };

export function ShareCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: `linear-gradient(135deg, ${colors.brand900} 0%, ${colors.brand700} 100%)`,
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ display: "flex", borderRadius: 22, border: "4px solid rgba(255,255,255,0.25)" }}>
          <HouseLogo size={96} />
        </div>
        <div style={{ fontSize: 52, fontWeight: 800 }}>{site.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>{site.tagline}</div>
        <div style={{ fontSize: 34, color: colors.brand100 }}>{`Free referrals to local roofing contractors in ${site.serviceArea}`}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: colors.brand100 }}>
        <div>{site.phone}</div>
        <div style={{ display: "flex", background: "#fff", color: colors.brand700, padding: "14px 28px", borderRadius: 10, fontWeight: 700 }}>Request Roofing Assistance</div>
      </div>
    </div>
  );
}
