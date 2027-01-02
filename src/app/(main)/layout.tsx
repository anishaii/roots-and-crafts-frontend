import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { loadFavouriteIds } from "@/lib/favourites";

// Shared by every page that has the header and footer.
export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const favouriteCount = (await loadFavouriteIds()).length;
  return (
    <>
      <Navbar favouriteCount={favouriteCount} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
