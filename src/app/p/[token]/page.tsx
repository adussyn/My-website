import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getClientProject,
  type ClientProject,
  type ProjectStage,
} from "@/lib/clientProjects";

// Personal links must never show up in search engines.
export const metadata: Metadata = {
  title: "Persönliches Projektportal | Yassyn Nizeyimana",
  robots: { index: false, follow: false },
};

const CONTACT = {
  name: "Yassyn Nizeyimana",
  role: "Fotograf · Hannover",
  email: "adussyn@gmail.com",
  phoneDisplay: "+49 176 70060823",
  phoneIntl: "4917670060823",
  instagram: "yassynnizeyimana",
  web: "https://yassyn-photo.com",
};

const STEPS: { key: Exclude<ProjectStage, "cancelled">; label: string }[] = [
  { key: "offer", label: "Angebot" },
  { key: "booked", label: "Projekt" },
  { key: "delivered", label: "Abschluss" },
];

const display = "font-[family-name:var(--font-display)] uppercase";

const euro = (n: number) =>
  n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

export default async function ClientPortalPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const project = getClientProject(token);
  if (!project) notFound();

  return (
    <div className="min-h-dvh bg-black text-white">
      <TopBar />
      <StatusBanner project={project} />
      <StepNav stage={project.stage} />
      <Hero project={project} />

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card>
            <Eyebrow>Hallo {project.contactName}</Eyebrow>
            <p className="mt-3 text-[15px] font-light leading-relaxed text-white/85">
              {project.summary}
            </p>
          </Card>

          <Card>
            <Eyebrow>Projektdetails</Eyebrow>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <Detail
                label="Termin"
                value={[project.date, project.time].filter(Boolean).join(" · ")}
              />
              <Detail label="Ort" value={project.location} />
              <Detail label="Zeitfenster" value={project.duration} />
              <Detail label="Lieferung" value={project.deliveryTime} />
            </dl>
            {project.location && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(project.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex text-[12px] uppercase tracking-[0.18em] text-white underline decoration-red-500 decoration-2 underline-offset-[6px] hover:text-red-400"
              >
                Route öffnen ↗
              </a>
            )}
          </Card>

          <Card>
            <Eyebrow>Leistungen</Eyebrow>
            <ul className="mt-4 space-y-2.5">
              {project.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-[15px] font-light text-white/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red-500" />
                  {d}
                </li>
              ))}
            </ul>
            {project.usage && (
              <p className="mt-5 border-t border-white/10 pt-4 text-[13px] text-white/55">
                <span className="text-white">Nutzungsrechte: </span>
                {project.usage}
              </p>
            )}
          </Card>

          {project.stage === "booked" && project.briefing && (
            <Card>
              <Eyebrow>Briefing für den Shootingtag</Eyebrow>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] font-light text-white/85 marker:text-red-500">
                {project.briefing.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ol>
              {project.moodboardUrl && (
                <a
                  href={project.moodboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex border border-white/40 px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] hover:border-white hover:bg-white hover:text-black transition-colors"
                >
                  Moodboard ansehen ↗
                </a>
              )}
            </Card>
          )}

          {project.stage === "delivered" && (
            <Card>
              <Eyebrow>Eure Bilder sind fertig</Eyebrow>
              <p className="mt-3 text-[15px] font-light text-white/85">
                Vielen Dank für das Vertrauen! Hier findet ihr die finale Galerie zum Download.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.galleryUrl && (
                  <a
                    href={project.galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex bg-red-600 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-white hover:bg-red-500 transition-colors"
                  >
                    Galerie öffnen ↗
                  </a>
                )}
                {project.invoiceUrl && (
                  <a
                    href={project.invoiceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex border border-white/40 px-6 py-3 text-[12px] uppercase tracking-[0.18em] hover:border-white hover:bg-white hover:text-black transition-colors"
                  >
                    Rechnung ↗
                  </a>
                )}
              </div>
            </Card>
          )}
        </div>

        <aside className="space-y-6">
          <PriceCard project={project} />
          <ContactCard />
        </aside>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className={`${display} text-[13px] tracking-[0.2em] text-white/80`}>
            Yassyn Nizeyimana
          </span>
          <p>
            Persönlicher Projektzugang · {project.reference}
            <br />
            Dieser Link ist nur für euch bestimmt — bitte nicht öffentlich teilen.
          </p>
        </div>
      </footer>
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Yassyn Nizeyimana">
          <Image
            src="/yassyn-logo.png"
            alt=""
            width={200}
            height={200}
            priority
            className="h-12 w-auto"
          />
          <span className={`${display} hidden text-[13px] tracking-[0.22em] sm:block`}>
            Yassyn Nizeyimana
          </span>
        </Link>
        <span className="text-[11px] uppercase tracking-[0.16em] text-white/55">
          ✓ Persönlicher Zugang
        </span>
      </div>
    </header>
  );
}

function StatusBanner({ project }: { project: ClientProject }) {
  const content: Record<ProjectStage, { title: string; text: string; dot: string }> = {
    offer: {
      title: "Euer persönliches Angebot ist da",
      text: project.validUntil
        ? `Schaut euch alles in Ruhe an. Das Angebot gilt bis ${project.validUntil}.`
        : "Schaut euch alles in Ruhe an und meldet euch bei Fragen jederzeit.",
      dot: "bg-red-500",
    },
    booked: {
      title: "Das Shooting ist gebucht",
      text: "Hier findet ihr alle Infos und das Briefing für den Tag.",
      dot: "bg-emerald-400",
    },
    delivered: {
      title: "Projekt abgeschlossen",
      text: "Eure finalen Bilder stehen zum Download bereit.",
      dot: "bg-emerald-400",
    },
    cancelled: {
      title: "Dieses Projekt wurde abgesagt",
      text:
        project.cancellationNote ??
        "Der Termin findet nicht statt. Ich freue mich auf die nächste Gelegenheit.",
      dot: "bg-white/40",
    },
  };
  const c = content[project.stage];
  return (
    <div className="border-b border-white/10 bg-white/[0.03]">
      <div className="mx-auto flex max-w-5xl gap-3 px-4 py-5 sm:px-6">
        <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${c.dot}`} />
        <div>
          <p className={`${display} text-[15px] tracking-[0.08em]`}>{c.title}</p>
          <p className="mt-1 text-[14px] font-light text-white/65">{c.text}</p>
        </div>
      </div>
    </div>
  );
}

function StepNav({ stage }: { stage: ProjectStage }) {
  const current = STEPS.findIndex((s) => s.key === stage);
  return (
    <nav className="border-b border-white/10">
      <ol className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-4 py-3 text-[11px] uppercase tracking-[0.16em] sm:px-6">
        {STEPS.map((s, i) => {
          const active = i === current;
          const done = current > i;
          return (
            <li
              key={s.key}
              className={`whitespace-nowrap px-3 py-1.5 ${
                active
                  ? "bg-white text-black"
                  : done
                    ? "text-red-400"
                    : "text-white/35"
              }`}
            >
              {done ? "✓" : `${i + 1}.`} {s.label}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Hero({ project }: { project: ClientProject }) {
  return (
    <section className="relative overflow-hidden">
      {project.heroImage && (
        <Image
          src={project.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
      <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-20 sm:px-6 sm:pt-28">
        <span className="text-[11px] uppercase tracking-[0.22em] text-red-400">
          {project.category} · {project.clientName}
        </span>
        <h1 className={`${display} mt-4 max-w-3xl text-3xl leading-tight tracking-[0.04em] sm:text-5xl`}>
          {project.title}
        </h1>
        {project.location && (
          <p className="mt-4 font-light text-white/65">{project.location}</p>
        )}
      </div>
    </section>
  );
}

function PriceCard({ project }: { project: ClientProject }) {
  const net = project.lineItems.reduce((sum, i) => sum + i.amount, 0);
  const vat = project.vatRate ? net * project.vatRate : 0;
  const total = net + vat;

  const acceptText = `Hallo Yassyn, wir nehmen das Angebot ${project.reference} („${project.title}“) gerne an.`;

  return (
    <Card>
      <Eyebrow>{project.stage === "offer" ? "Euer Angebot" : "Honorar"}</Eyebrow>
      <ul className="mt-4 space-y-3">
        {project.lineItems.map((item) => (
          <li key={item.label} className="flex justify-between gap-4 text-[14px]">
            <span>
              <span className="text-white">{item.label}</span>
              {item.detail && (
                <span className="block text-[12px] font-light text-white/50">{item.detail}</span>
              )}
            </span>
            <span className="tabular-nums">{euro(item.amount)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-1 border-t border-white/10 pt-4 text-[14px]">
        <Row label="Netto" value={euro(net)} />
        {project.vatRate ? (
          <Row label={`USt. ${Math.round(project.vatRate * 100)} %`} value={euro(vat)} />
        ) : null}
        <div className="flex justify-between pt-3 text-[18px]">
          <span className={`${display} tracking-[0.12em]`}>Gesamt</span>
          <span className="font-medium tabular-nums">{euro(total)}</span>
        </div>
        {!project.vatRate && project.vatNote && (
          <p className="pt-2 text-[11px] text-white/45">{project.vatNote}</p>
        )}
      </div>

      {project.stage === "offer" && (
        <div className="mt-6 space-y-2">
          <a
            href={`https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(acceptText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full justify-center bg-red-600 px-5 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-white hover:bg-red-500 transition-colors"
          >
            Angebot annehmen
          </a>
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Rückfrage ${project.reference}`)}`}
            className="flex w-full justify-center border border-white/40 px-5 py-3.5 text-[12px] uppercase tracking-[0.18em] hover:border-white hover:bg-white hover:text-black transition-colors"
          >
            Frage stellen
          </a>
        </div>
      )}
    </Card>
  );
}

function ContactCard() {
  const links = [
    { label: CONTACT.phoneDisplay, href: `tel:+${CONTACT.phoneIntl}` },
    { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: `@${CONTACT.instagram}`, href: `https://instagram.com/${CONTACT.instagram}` },
    { label: "yassyn-photo.com", href: CONTACT.web },
  ];
  return (
    <Card>
      <Eyebrow>Euer Fotograf</Eyebrow>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-500/60">
          <Image src="/yassyn-logo.png" alt="" width={200} height={200} className="h-9 w-auto" />
        </div>
        <div>
          <p className={`${display} text-[14px] tracking-[0.12em]`}>{CONTACT.name}</p>
          <p className="text-[12px] font-light text-white/50">{CONTACT.role}</p>
        </div>
      </div>
      <div className="mt-5 space-y-1.5 text-[14px] font-light">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="block text-white/80 hover:text-red-400"
          >
            {l.label}
          </a>
        ))}
      </div>
    </Card>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <section className="border border-white/10 bg-white/[0.03] p-6">{children}</section>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[11px] uppercase tracking-[0.2em] text-white/45">{children}</h2>;
}

function Detail({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.2em] text-white/45">{label}</dt>
      <dd className="mt-1 text-[15px] text-white">{value}</dd>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between font-light text-white/55">
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
