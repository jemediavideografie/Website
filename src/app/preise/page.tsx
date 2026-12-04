import type { Metadata } from "next";
import Link from "next/link";
import { PricingList, type Package, type Addon } from "@/components/pricing/PricingList";

export const metadata: Metadata = {
  title: "Preise & Pakete – Hochzeitsvideograf Espelkamp",
  description:
    "Hochzeitsvideo Pakete ab 650 €. Hochwertige Filme in 4K von JE Media aus Espelkamp für Hochzeiten in OWL & NRW.",
  alternates: { canonical: "https://www.jemedia-videografie.de/preise" },
  openGraph: {
    title: "Preise & Pakete – Hochzeitsvideograf Espelkamp | JE Media",
    description:
      "Hochzeitsvideo Pakete ab 650 €. Hochwertige Filme in 4K von JE Media aus Espelkamp für Hochzeiten in OWL & NRW.",
    url: "https://www.jemedia-videografie.de/preise",
  },
};

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Hochzeitsvideografie",
  provider: { "@id": "https://www.jemedia-videografie.de/#business" },
  areaServed: { "@type": "State", name: "Nordrhein-Westfalen" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hochzeitsvideo Pakete",
    itemListElement: [
      {
        "@type": "Offer",
        name: "First Look & Trauung",
        description: "First Look, Trauungszeremonie, 4 Stunden videografische Begleitung, hochwertige Videobearbeitung, 4K Download",
        price: "650",
        priceCurrency: "EUR",
        priceSpecification: { "@type": "UnitPriceSpecification", price: "650", priceCurrency: "EUR", unitText: "Grundpreis" },
      },
      {
        "@type": "Offer",
        name: "Trauung & Nachfeier",
        description: "Trauungszeremonie, Nachfeier, 8 Stunden videografische Begleitung, hochwertige Videobearbeitung, 4K Download",
        price: "800",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Get Ready, First Look & Trauung",
        description: "Getting Ready, First Look, Trauungszeremonie, bis zu 10 Stunden videografische Begleitung, hochwertige Videobearbeitung, 4K Download",
        price: "950",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "First Look, Trauung & Nachfeier",
        description: "First Look, Trauungszeremonie, Nachfeier, bis zu 12 Stunden videografische Begleitung hochwertige Videobearbeitung, 4K Download",
        price: "1100",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Ganztagesreportage",
        description: "Getting Ready, First Look, Trauungszeremonie, Nachfeier, bis zu 14 Stunden videografische Begleitung, hochwertige Videobearbeitung, 4K Download",
        price: "1400",
        priceCurrency: "EUR",
      },
    ],
  },
};

const packages: Package[] = [
  {
    id: "01",
    name: "First Look & Trauung",
    base: 650,
    includes: [
      "First Look",
      "Trauungszeremonie",
      "4 Stunden videografische Begleitung",
      "Jede weitere Stunde 120 € mehr",
      "Hochwertige Videobearbeitung",
      "Fertigstellung als 4K Download",
    ],
  },
  {
    id: "02",
    name: "Trauung & Nachfeier",
    base: 800,
    includes: [
      "Trauungszeremonie",
      "Nachfeier",
      "8 Stunden videografische Begleitung",
      "Jede weitere Stunde 110 € mehr",
      "Hochwertige Videobearbeitung",
      "Fertigstellung als 4K Download",
    ],
  },
  {
    id: "03",
    name: "Get Ready, First Look & Trauung",
    base: 950,
    includes: [
      "Getting Ready",
      "First Look",
      "Trauungszeremonie",
      "Bis zu 8 Stunden videografische Begleitung",
      "Jede weitere Stunde 95 € mehr",
      "Hochwertige Videobearbeitung",
      "Fertigstellung als 4K Download",
    ],
  },
  {
    id: "04",
    name: "First Look, Trauung & Nachfeier",
    base: 1100,
    includes: [
      "First Look",
      "Trauungszeremonie",
      "Nachfeier",
      "Bis zu 10 Stunden videografische Begleitung",
      "Jede weitere Stunde 90 € mehr",
      "Hochwertige Videobearbeitung",
      "Fertigstellung als 4K Download",
    ],
  },
  {
    id: "05",
    name: "Ganztagesreportage",
    base: 1400,
    includes: [
      "Getting Ready",
      "First Look",
      "Trauungszeremonie",
      "Nachfeier",
      "Bis zu 14 Stunden videografische Begleitung",
      "Jede weitere Stunde 75 € mehr",
      "Hochwertige Videobearbeitung",
      "Fertigstellung als 4K Download",
    ],
    special: {
      label: "Mit Fotograf & Fotobox",
      price: "Preis auf Anfrage",
      note: "Der oben genannte Preis gilt nur für Videografie · Stundensätze können bei längerer Begleitung anfallen · Fotobox inklusive",
    },
  },
];

const addons: Addon[] = [
  {
    name: "Videobuch (100 € bei Ganztagesreportage)",
    price: "ab 100 €",
    description:
      "Hochwertiges Videobuch mit integriertem Display & individueller Gestaltung – in der Ganztagesreportage für 100 €, bei weiteren Paketen leicht höher.",
  },
  { name: "Aufnahmen für Social Media", price: "auf Anfrage" },
  { name: "Drohnenaufnahmen", price: "auf Anfrage" },
  { name: "Events & Veranstaltungen", price: "auf Anfrage" },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.jemedia-videografie.de" },
    { "@type": "ListItem", position: 2, name: "Preise & Pakete", item: "https://www.jemedia-videografie.de/preise" },
  ],
};

export default function PreisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow-script">Hochzeitsvideografie</span>
          <h1>Preise & Pakete</h1>
          <p className="muted" style={{ maxWidth: "620px", margin: "0.5rem 0 1.5rem" }}>
            Hochzeitsfilme aus Espelkamp für Paare in OWL & NRW – alle Pakete inkl.
            hochwertiger Videobearbeitung und Übergabe in 4K.
          </p>

          <div
            className="pricing-badges"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.6rem",
              marginBottom: "1.5rem",
            }}
          >
            <span className="pricing-note" style={{ margin: 0 }}>
              ✓ Alle Pakete inkl. Videobearbeitung
            </span>
            <span className="pricing-note" style={{ margin: 0 }}>
              ✓ 75 km Anfahrt inkl. (Hin- &amp; Rückfahrt)
            </span>
            <span className="pricing-note" style={{ margin: 0 }}>
              ✓ Videobuch zubuchbar (Ganztagesreportage 100 €, sonst leicht höher)
            </span>
          </div>

          <PricingList packages={packages} addons={addons} />

          <div className="card" style={{ marginTop: "3rem", padding: "2.5rem", borderRadius: "20px" }}>
            <h2 style={{ marginBottom: "0.5rem" }}>Individuelles Angebot gewünscht?</h2>
            <p className="muted" style={{ marginBottom: "1.2rem" }}>
              Ich erstelle euch gerne ein maßgeschneidertes Angebot. Schreibt mir einfach.
            </p>
            <div className="contact-actions">
              <Link className="btn" href="/kontakt">
                Anfrage stellen
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/491759084870"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
