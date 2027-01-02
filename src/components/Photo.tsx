import Image, { type ImageProps } from "next/image";
import { API_BASE_URL } from "@/lib/utils";
import type { Photo as PhotoType } from "@/types/photo";

// A craft, maker or product picture. Real pictures come from Cloudinary. Until one is ready the backend
// gives "/placeholders/...", a file on the backend itself, so its address goes in front.
export default function Photo({
  photo,
  alt,
  ...props
}: Omit<ImageProps, "src" | "alt"> & { photo?: PhotoType; alt: string }) {
  const url = photo?.url ?? "/placeholders/product.png";
  const isPlaceholder = url.startsWith("/");
  return <Image src={isPlaceholder ? `${API_BASE_URL}${url}` : url} alt={alt} unoptimized={isPlaceholder} {...props} />;
}

// false while there is only the "Photo coming soon" picture
export const isRealPhoto = (photo?: PhotoType) => !!photo && !photo.url.startsWith("/");
