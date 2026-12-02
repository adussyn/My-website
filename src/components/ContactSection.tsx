"use client";

import { useState } from "react";
import Image from "next/image";
import SanityImage from "@/components/SanityImage";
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

export default function ContactSection({
  variant = "general",
  image,
}: {
  variant?: "wedding" | "general";
  image: string;
}) {
  const isWedding = variant === "wedding";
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
    <section id="contact" className="relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0">
        {image.startsWith("http") ? (
          <SanityImage src={image} alt="" fill sizes="100vw" className="object-cover" />
        ) : (
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative grid grid-cols-1 gap-16 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-8 lg:px-16">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="text-sm uppercase tracking-[0.2em] text-white">Name</h3>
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
          <Field label="Phone" name="phone" type="tel" required={isWedding} />
          {isWedding && (
            <>
              <Field label="Wedding Date" name="weddingDate" type="date" />
              <Field label="Wedding Venue, City, State" name="venue" />
            </>
          )}
          <label className="block">
            <span className="text-xs uppercase tracking-[0.15em] text-white/80">
              {isWedding ? "Leave a message" : "Your message"}
            </span>
            <textarea
              name="message"
              rows={5}
              required={!isWedding}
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
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
