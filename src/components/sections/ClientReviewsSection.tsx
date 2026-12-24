import { Star } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { clientReviewsData } from "@/data/homepage";

const clientPhotoMap: Record<string, string> = {
  "Ellie Christie": "/images/rbs/ellie-christie.jpg",
  "Kyle Nelson": "/images/rbs/kyle-nelson-profile.jpg",
  "Sam Mehdi": "/images/rbs/sam-mehdi-profile.jpg",
  "Jaskaran Singh": "/images/rbs/jaskaran-singh.jpg",
};

export function ClientReviewsSection() {
  return (
    <section className="bg-white py-14 lg:py-16">
      <Container>
        <SectionHeading
          title={clientReviewsData.heading}
          subtitle={clientReviewsData.subtitle}
          align="center"
        />

        {/* Client Profiles Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clientReviewsData.profiles.map((profile) => {
            const photoSrc = clientPhotoMap[profile.name];
            return (
              <div
                key={profile.name}
                className="flex h-full flex-col items-center justify-center rounded-xl border border-border-subtle bg-[#f8f8f8] p-5 text-center shadow-card"
              >
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={profile.name}
                    className="mx-auto h-16 w-16 rounded-full border border-border-subtle object-cover"
                  />
                ) : (
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy font-heading text-base font-bold text-white">
                    {profile.name.slice(0, 2)}
                  </div>
                )}
                <h4 className="mt-3 font-heading text-sm font-bold text-brand-navy">
                  {profile.name}
                </h4>
                <p className="mt-0.5 text-xs text-text-subtle">
                  {profile.company}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5.0 Star Reviews */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {clientReviewsData.reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-[#f8f8f8] p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-heading text-lg font-extrabold text-brand-navy">
                    {review.rating}
                  </span>
                </div>
                <h4 className="mt-3 font-heading text-base font-bold text-brand-navy">
                  {review.headline}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {review.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
