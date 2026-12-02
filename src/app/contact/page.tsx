import type { Metadata } from "next";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact | Yassyn Nizeyimana",
  description:
    "Get in touch with Yassyn Nizeyimana for fashion, editorial, event, sport and real estate photography.",
};

export default function Contact() {
  return (
    <div className="min-h-dvh bg-black">
      <Header active="Contact" />

      <div className="px-6 pb-4 pt-16 text-center sm:pt-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          Get in touch
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
          Let&apos;s do something amazing
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70">
          Need photography in Germany or beyond? Tell me about your project
          and I&apos;ll get back to you.
        </p>
      </div>

      <div className="mt-12">
        <ContactSection image="/photos/photo-05.webp" />
      </div>
    </div>
  );
}
