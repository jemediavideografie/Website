import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Anfrage stellen – Videograf Espelkamp (Hochzeiten & Social Media)",
  description:
    "Jetzt Anfrage stellen: JE Media aus Espelkamp begleitet Hochzeiten, Social Media und Projekte in OWL, Minden, Bielefeld und ganz NRW. Rückmeldung innerhalb von 24–48 Stunden.",
  alternates: { canonical: "https://www.jemedia-videografie.de/kontakt" },
  openGraph: {
    title: "Anfrage stellen – Videograf Espelkamp | JE Media",
    description:
      "Jetzt Anfrage stellen: JE Media aus Espelkamp begleitet Hochzeiten, Social Media und Projekte in OWL, Minden, Bielefeld und ganz NRW.",
    url: "https://www.jemedia-videografie.de/kontakt",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Startseite",
      item: "https://www.jemedia-videografie.de",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Kontakt & Anfrage",
      item: "https://www.jemedia-videografie.de/kontakt",
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="section">
        <div className="container narrow">
          <h1>Anfrage &amp; Kontakt – JE Media Espelkamp</h1>
          <p>
            Wähle im Formular einfach aus, wobei ich dich unterstützen darf, und gib deine
            Eckdaten an – bei Hochzeiten kannst du danach direkt ein Kennlerngespräch buchen.
            Alternativ erreichst du mich auch direkt per WhatsApp. Ich melde mich in der Regel
            innerhalb von 24–48 Stunden bei dir.
          </p>
          <ContactForm />
          <div className="contact-actions space-top">
            <a
              className="btn"
              href="https://wa.me/491759084870"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Kontakt
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
