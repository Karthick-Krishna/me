export interface GalleryImageMeta {
  id: string;
  filename: string;
  path: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  caption: string;
  category:
    | "Official Founder Portrait"
    | "Executive Office Portrait"
    | "CEO Studio Portrait"
    | "Founder at Work";
}

export const FOUNDER_IMAGES: GalleryImageMeta[] = [
  {
    id: "founder-official",
    filename: "karthick-krishna-ms-founder.jpg",
    path: "/images/karthick-krishna-ms-founder.jpg",
    width: 864,
    height: 1152,
    title: "Karthick Krishna M. S. — Official Portrait",
    alt: "Official corporate headshot of Karthick Krishna M. S., Founder and CEO of Heliozeal Corporations Private Limited",
    caption:
      "Official executive portrait of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
    category: "Official Founder Portrait",
  },
  {
    id: "professional-profile",
    filename: "karthick-krishna-professional-profile.jpg",
    path: "/images/karthick-krishna-professional-profile.jpg",
    width: 864,
    height: 1152,
    title: "Karthick Krishna M. S. — Office Portrait",
    alt: "Executive indoor office portrait of Karthick Krishna M. S. in white collared attire",
    caption:
      "Office portrait of Karthick Krishna M. S. representing leadership at Heliozeal Corporations Private Limited.",
    category: "Executive Office Portrait",
  },
  {
    id: "heliozeal-ceo",
    filename: "karthick-krishna-heliozeal-ceo.jpg",
    path: "/images/karthick-krishna-heliozeal-ceo.jpg",
    width: 864,
    height: 1152,
    title: "Karthick Krishna M. S. — CEO Portrait",
    alt: "Studio blazer portrait of Karthick Krishna M. S., Chief Executive Officer of Heliozeal Corporations Private Limited",
    caption:
      "Studio executive portrait of Karthick Krishna M. S., CEO of Heliozeal Corporations Private Limited.",
    category: "CEO Studio Portrait",
  },
  {
    id: "founder-at-work",
    filename: "karthick-krishna-founder-at-work.jpg",
    path: "/images/karthick-krishna-founder-at-work.jpg",
    width: 864,
    height: 1152,
    title: "Karthick Krishna M. S. — Workspace Portrait",
    alt: "Modern workplace portrait of Karthick Krishna M. S., Founder of Heliozeal Corporations Private Limited",
    caption:
      "Workplace portrait of Karthick Krishna M. S. overseeing corporate and technology initiatives.",
    category: "Founder at Work",
  },
];
