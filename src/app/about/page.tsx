import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "About | Yassyn Nizeyimana",
  description:
    "Yassyn Nizeyimana is a beauty and fashion photographer based in Germany, working in portraits, fashion editorial and commercial photography.",
};

const paragraphs = [
  "Specialising in beauty and fashion photography, Yassyn is an experienced photographer in portraits, fashion editorial and commercial photography based in Germany. As fashion is a form of self-expression and autonomy at a particular period and place in a specific context, of clothing, footwear, lifestyle and accessories, that is what motivated him to jump into this career in 2013.",
  "In 2012 he was the person who was always in front of the camera, but step by step he started realising that it was not his path. As humans we always fight to be in the place that makes us feel cozy!",
  "Yassyn struggled to get his first camera, as is normal for everyone who is starting a new business or a new career, but that didn't discourage him from pursuing his dream.",
  "He believed that nothing is hard even if things are hard on the other side. That belief accompanied him until he got his first flight ticket, a breakthrough in his life and proof that nothing is hard as long as there is passion and a dream.",
  "Now he is working on different projects in his fashion career and in portraits, scaling his work onto the global map, and is currently working in the western world.",
];

export default function About() {
  return (
    <div className="min-h-dvh bg-black">
      <Header active="About" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-2/3 w-full overflow-hidden">
          <Image
            src="/about-photos/about-01.webp"
            alt="Portrait of photographer Yassyn Nizeyimana"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
            Photographer
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl uppercase leading-tight tracking-[0.06em] text-white sm:text-4xl">
            Yassyn Nizeyimana
          </h1>
          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-white/80">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-block self-start border border-white/50 px-10 py-4 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition-colors hover:border-white hover:text-white"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
