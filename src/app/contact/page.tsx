import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

const DESCRIPTION =
  "Contact Praveen Manjunatha Patel for freelance React, Next.js, TypeScript, Tailwind CSS, Supabase, and Flutter web & mobile application development.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  openGraph: {
    title: "Contact — Praveen Manjunatha Patel",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact — Praveen Manjunatha Patel",
    description: DESCRIPTION,
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
