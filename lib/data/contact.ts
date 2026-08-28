export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: "instagram" | "whatsapp" | "mail";
}

export const contactLinks: ContactLink[] = [
  {
    label: "Instagram",
    value: "@ayan.labs",
    href: "https://instagram.com/ayan.labs",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    value: "+92 335 2723423",
    href: "https://wa.me/923352723423",
    icon: "whatsapp",
  },
  {
    label: "Email",
    value: "ayan.atif418@gmail.com",
    href: "mailto:ayan.atif418@gmail.com",
    icon: "mail",
  },
];
