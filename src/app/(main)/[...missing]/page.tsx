import { notFound } from "next/navigation";

// Every address that has no page yet comes here and shows not-found.tsx, with the header and footer.
export default function MissingPage() {
  notFound();
}
