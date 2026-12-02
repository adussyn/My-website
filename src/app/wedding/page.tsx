"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import { socials } from "@/components/socials";

function Field({
  label,
  name,
  type = "text",
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.15em] text-white/80">
        {label}{" "}
        {required && (
          <span className="normal-case tracking-normal text-white/40">
            (required)
          </span>
        )}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-md border border-white/40 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
      />
    </label>
  );
}

const galleryPhotos = [
  "wedding-rings-box",
  "wedding-couple-field-walk",
  "wedding-dress-back-detail",
  "wedding-couple-window-portrait",
  "wedding-aisle-path",
  "wedding-rings-abstract",
  "wedding-couple-portrait-outdoor",
  "wedding-bride-robe-laugh",
  "wedding-champagne-reception",
  "wedding-bride-blue-dress",
  "wedding-couple-kiss-forest",
  "wedding-couple-balloon-silhouette",
  "wedding-party-group",
  "wedding-bride-hallway",
  "wedding-groom-lifting-bride",
  "wedding-bouquet-detail",
  "wedding-rings-golden-light",
  "wedding-groom-carry-bride-field",
  "wedding-makeup-artist-candid",
  "wedding-couple-holding-hands",
  "wedding-dress-beaded-detail",
  "wedding-couple-night-portrait",
  "wedding-aisle-bride-walking",
];

const couples = [
  { names: "Kyra + Fabian", photo: "wedding-couple-window-portrait" },
  { names: "Ayman + Umaima", photo: "wedding-ayman-umaima" },
  { names: "Nasra + Egide", photo: "wedding-couple-field-walk" },
  { names: "Jolie + Simon", photo: "wedding-jolie-simon" },
  { names: "Laura + Romano", photo: "wedding-laura-romano" },
];

export default function Wedding() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.error ?? "Something went wrong.");
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email Adussyn@gmail.com directly."
      );
      setStatus("error");
    }
  }

  return (
    <div className="min-h-dvh bg-black">
      <Header />

      {/* Hero */}
      <div className="relative h-[92vh] w-full overflow-hidden">
        <Image
          src="/wedding-photos/wedding-hero-aerial.jpg"
          alt="Aerial view of bride and groom lying together on a pier"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start px-6 pb-8 text-left sm:px-16 sm:pb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
            Weddings
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-2xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
            Your Wedding, Told As It Truly Felt
          </h1>
          <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-white/70 sm:text-xs">
            Germany &middot; Worldwide
          </p>
        </div>
      </div>

      {/* We stand for */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <Image
          src="/wedding-photos/wedding-stands-for.jpg"
          alt="Bride and groom laughing, running together across a park"
          fill
          sizes="100vw"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center justify-center px-6 sm:justify-end sm:px-16">
          <div className="max-w-md text-center sm:text-left">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 sm:text-xs">
              We Stand For
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-3xl uppercase leading-tight tracking-[0.04em] text-white sm:text-4xl">
              Every Moment, Beautifully Remembered
            </h2>
            <a
              href="#contact"
              className="mt-8 inline-block border border-white/70 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white hover:text-black sm:text-xs"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
          Philosophy
        </p>
        <p className="mt-6 font-[family-name:var(--font-display)] text-xl leading-relaxed text-white/90 sm:text-2xl">
          My approach is rooted in authenticity. I believe that when you are
          asked to pose, you lose the magic of the moment and the essence of
          who you truly are.
        </p>
      </div>

      {/* Masonry gallery */}
      <div className="columns-1 gap-3 px-3 pb-20 sm:columns-2 sm:gap-4 sm:px-4 lg:columns-3 xl:columns-4">
        {galleryPhotos.map((photo) => (
          <div
            key={photo}
            className="mb-3 break-inside-avoid overflow-hidden sm:mb-4"
          >
            <Image
              src={`/wedding-photos/${photo}.jpg`}
              alt=""
              width={800}
              height={1200}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-auto w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Secure your date CTA */}
      <div className="border-t border-white/10 bg-neutral-900 py-16 text-center">
        <a
          href="#contact"
          className="inline-block border border-white/50 px-10 py-4 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-white hover:text-white"
        >
          Secure Your Date
        </a>
      </div>

      {/* Real couples */}
      <div className="border-t border-white/10 px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {couples.map((couple) => (
            <div key={couple.names} className="text-center">
              <div className="relative aspect-3/4 overflow-hidden">
                <Image
                  src={`/wedding-photos/${couple.photo}.jpg`}
                  alt={couple.names}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover grayscale"
                />
              </div>
              <p className="mt-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.1em] text-white">
                {couple.names}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/wedding-photos/wedding-bouquet-detail.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative grid grid-cols-1 gap-16 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-8 lg:px-16">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-sm uppercase tracking-[0.2em] text-white">
              Name
            </h3>
            {/* Honeypot: hidden from people, filled in by bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First Name" name="firstName" />
              <Field label="Last Name" name="lastName" />
            </div>
            <Field label="Email" name="email" type="email" />
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Wedding Date" name="weddingDate" type="date" />
            <Field label="Wedding Venue, City, State" name="venue" />
            <label className="block">
              <span className="text-xs uppercase tracking-[0.15em] text-white/80">
                Leave a message
              </span>
              <textarea
                name="message"
                rows={5}
                className="mt-2 w-full rounded-md border border-white/40 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-full border border-white px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && (
                <span className="text-white">
                  Thank you! Your message was sent. I&apos;ll be in touch soon.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-400">{errorMessage}</span>
              )}
            </p>
          </form>

          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.15em] text-white sm:text-4xl">
              Contact Us
            </h2>
            <a
              href="mailto:Adussyn@gmail.com"
              className="mt-5 text-sm text-white/70 transition-colors hover:text-white"
            >
              Adussyn@gmail.com
            </a>
            <div className="mt-10 flex items-center gap-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
