import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Layout for the public website pages (the owner dashboard at /admin has its own).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
