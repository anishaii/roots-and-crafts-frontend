import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

// Shared by every page that has the header and footer.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
