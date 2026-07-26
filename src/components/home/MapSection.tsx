import { Container } from "@/components/ui/Primitives";
import { site } from "@/data/site";

export function MapSection() {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    site.mapEmbedQuery
  )}&z=13&output=embed`;

  return (
    <section>
      <Container className="pb-16 sm:pb-24">
        <div className="overflow-hidden rounded-xl2 border border-ink/10 dark:border-paper/10">
          <iframe
            title="Luxmo Hub location map"
            src={src}
            width="100%"
            height="380"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
