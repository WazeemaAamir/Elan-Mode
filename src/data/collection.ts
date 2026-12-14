import { photos } from "@/data/photos";
import { photoUrl } from "@/lib/images";

export interface Collection {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

export const collections: Collection[] = [
  {
    title: "Dresses",
    description: "Fluid silks and considered linens for day and evening.",
    href: "/shop?category=dresses",
    image: photoUrl(photos.collections.dresses, 1000),
    imageAlt: "Model wearing a fluid silk dress from the ÉLAN MODE dresses collection",
  },
  {
    title: "Outerwear",
    description: "Tailored coats and trenches built for long seasons.",
    href: "/shop?category=outerwear",
    image: photoUrl(photos.collections.outerwear, 1000),
    imageAlt: "Model wearing a tailored camel wool coat from the ÉLAN MODE outerwear collection",
  },
  {
    title: "Accessories",
    description: "Refined leather pieces that finish every look.",
    href: "/shop?category=accessories",
    image: photoUrl(photos.collections.accessories, 1000),
    imageAlt: "Close view of ÉLAN MODE leather accessories on a neutral background",
  },
];