import Image from "next/image";
import { Container } from "@/components/ui";

export interface FeaturedLogoItem {
  name: string;
  src?: string;
  variant?: string;
}

export interface FeaturedOnStripProps {
  headingPrefix: string;
  headingHighlight: string;
  logos: FeaturedLogoItem[];
}

function PublicationWordmark({ item }: { item: FeaturedLogoItem }) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.name}
        width={150}
        height={44}
        className="max-h-10 w-auto object-contain"
      />
    );
  }

  switch (item.variant) {
    case "aajtak":
      return (
        <span className="inline-block -skew-x-6 rounded bg-red-600 px-3 py-1 font-heading text-base font-extrabold text-white">
          {item.name}
        </span>
      );
    case "ddnews":
      return (
        <span className="inline-block rounded bg-red-600 px-3 py-1 font-heading text-sm font-black tracking-wide text-white">
          {item.name}
        </span>
      );
    case "apn":
      return (
        <span className="font-heading text-2xl font-black tracking-tight">
          <span className="text-brand-accent">A</span>
          <span className="text-brand-navy">PN</span>
        </span>
      );
    case "ani":
      return (
        <div className="text-center leading-none text-brand-navy">
          <span className="block font-heading text-xl font-black tracking-tight">
            ANI
          </span>
          <span className="block text-[9px] font-bold tracking-widest">
            NEWS INDIA
          </span>
        </div>
      );
    case "forbes":
      return (
        <span className="font-serif text-xl font-bold tracking-tight text-brand-navy">
          Forbes <span className="text-[10px] font-sans uppercase">India</span>
        </span>
      );
    case "cnbc":
      return (
        <span className="font-heading text-base font-black tracking-tight text-brand-navy">
          CNBC <span className="text-brand-primary">TV18</span>
        </span>
      );
    case "fe":
      return (
        <span className="font-heading text-xs font-extrabold tracking-wide text-brand-primary">
          FINANCIAL EXPRESS
        </span>
      );
    case "cinetalkers":
      return (
        <span className="font-heading text-xs font-black tracking-tight text-red-600">
          CINE <span className="text-brand-navy">TALKERS</span>
        </span>
      );
    case "femina":
      return (
        <span className="font-serif text-lg font-bold tracking-widest text-pink-600">
          FEMINA
        </span>
      );
    case "asianet":
      return (
        <span className="font-heading text-base font-extrabold text-indigo-800">
          Asianet
        </span>
      );
    case "bw":
      return (
        <span className="font-heading text-xs font-extrabold tracking-tight text-sky-600">
          <span className="text-red-600">BW</span> BUSINESSWORLD
        </span>
      );
    case "et":
      return (
        <div className="flex flex-col items-center">
          <span className="rounded bg-red-600 px-1.5 py-0.5 font-serif text-xs font-bold text-white">
            ET
          </span>
          <span className="mt-0.5 font-serif text-[10px] font-semibold text-brand-navy">
            THE ECONOMIC TIMES
          </span>
        </div>
      );
    case "dh":
      return (
        <div className="flex flex-col items-center text-sky-700">
          <span className="font-serif text-xl font-black leading-none">DH</span>
          <span className="text-[8px] font-bold tracking-wider">
            DECCAN HERALD
          </span>
        </div>
      );
    case "bollywood":
      return (
        <span className="rounded bg-red-600 px-2 py-1 font-heading text-xs font-black text-white">
          BOLLYWOOD TADKA
        </span>
      );
    case "careerindia":
      return (
        <span className="bg-sky-600 px-2.5 py-1 font-heading text-xs font-extrabold tracking-wide text-white">
          CAREERINDIA
        </span>
      );
    case "healthcareradius":
      return (
        <span className="border border-sky-800 px-2 py-0.5 font-heading text-[11px] font-extrabold tracking-tight text-sky-900">
          HEALTHCARERADIUS
        </span>
      );
    case "yourstory":
      return (
        <span className="font-heading text-lg font-black tracking-tight text-brand-accent">
          YOURSTORY
        </span>
      );
    case "indiatoday":
      return (
        <span className="font-heading text-sm font-extrabold tracking-wide text-red-500">
          INDIA TODAY
        </span>
      );
    case "deccanchronicle":
      return (
        <span className="font-serif text-base font-bold text-brand-navy">
          Deccan Chronicle
        </span>
      );
    default:
      return (
        <span className="font-heading text-sm font-bold text-brand-navy">
          {item.name}
        </span>
      );
  }
}

export function FeaturedOnStrip({
  headingPrefix,
  headingHighlight,
  logos,
}: FeaturedOnStripProps) {
  const isGridMode = logos.length > 6;

  if (isGridMode) {
    return (
      <section className="border-b border-border-subtle bg-background py-14 lg:py-16">
        <Container>
          <h2 className="text-center font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
            {headingPrefix} {headingHighlight}
          </h2>

          <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex h-14 w-full items-center justify-center px-2 text-center"
              >
                <PublicationWordmark item={logo} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-border-subtle bg-surface-slate py-10">
      <Container>
        <div className="mx-auto flex max-w-5xl items-center gap-5">
          <span className="h-[2px] flex-1 bg-brand-accent" />
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight sm:text-xl">
            <span className="text-brand-accent">&#9733;</span>
            <span className="text-brand-accent">{headingPrefix}</span>
            <span className="text-brand-navy">{headingHighlight}</span>
            <span className="text-brand-accent">&#9733;</span>
          </h2>
          <span className="h-[2px] flex-1 bg-brand-accent" />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center justify-center">
              <PublicationWordmark item={logo} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
