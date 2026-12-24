import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";
import { clientsAndStatsData } from "@/data/homepage";

const clientLogos = [
  { name: "Airtel", src: "/images/rbs/airtel.png" },
  { name: "Acko", src: "/images/rbs/acko.png" },
  { name: "Bajaj Finserv", src: "/images/rbs/bajaj-finserv.png" },
  { name: "ICICI Lombard", src: "/images/rbs/icici-lombard-logo.png" },
  { name: "Tata Cliq", src: "/images/rbs/Tata-Cliq-logo.png" },
  { name: "Physics Wallah", src: "/images/rbs/physics-wallah.png" },
  { name: "NoBroker", src: "/images/rbs/nobroker.png" },
  { name: "NSE", src: "/images/rbs/nse.png" },
  { name: "Religare", src: "/images/rbs/religare.png" },
  { name: "Jaypee Hospital", src: "/images/rbs/jaypee_hospital.png" },
  { name: "WinZO", src: "/images/rbs/winzo.png" },
  { name: "MPL Sports", src: "/images/rbs/mpl-sports.png" },
];

const statIcons: Record<string, string> = {
  keywords: "/images/rbs/happy-clients.png",
  since: "/images/rbs/years-experience.png",
  sales: "/images/rbs/satisfied-customer.png",
  experts: "/images/rbs/certified-expert.png",
};

export function ClientsAndStatsSection() {
  return (
    <>
      {/* White Clients Section */}
      <section className="bg-[#f6f7f7] py-12">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <h2 className="font-heading text-2xl font-bold text-brand-navy">
              {clientsAndStatsData.clientsHeading}
            </h2>
            <Link
              href={clientsAndStatsData.clientsCtaHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover"
            >
              {clientsAndStatsData.clientsCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="flex h-16 items-center justify-center rounded-xl border border-border-subtle bg-white p-3 shadow-card"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Full-Width Deep Navy Stats Banner (#101834) */}
      <section className="bg-[#101834] py-16 text-white lg:py-20">
        <Container>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {clientsAndStatsData.stats.map((stat) => {
              const iconSrc = statIcons[stat.id];
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center text-center"
                >
                  {iconSrc && (
                    <img
                      src={iconSrc}
                      alt={stat.label}
                      className="mb-3 h-12 w-12 object-contain"
                    />
                  )}
                  <h2 className="font-heading text-3xl font-extrabold text-brand-accent sm:text-4xl">
                    {stat.value}
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-slate-200 sm:text-base">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
