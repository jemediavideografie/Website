const BOOKING_URL = "https://calendar.app.google/LuZ49Wk8MiqNLjQR9";

type ContactActionsProps = {
  className?: string;
  showBooking?: boolean;
};

export function ContactActions({
  className = "",
  showBooking = false,
}: ContactActionsProps) {
  return (
    <div className={`contact-actions ${className}`.trim()}>
      <a
        className="btn"
        href="https://wa.me/491759084870"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp Kontakt
      </a>
      {showBooking && (
        <a
          className="btn btn-ghost"
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
        >
          Kennlerngespräch buchen
        </a>
      )}
      <a
        className="btn btn-ghost"
        href="https://www.instagram.com/_je.media_/"
        target="_blank"
        rel="noreferrer"
      >
        Instagram
      </a>
      <a
        className="btn btn-ghost"
        href="https://www.tiktok.com/@_je.media_"
        target="_blank"
        rel="noreferrer"
      >
        TikTok
      </a>
      <a
        className="btn btn-ghost"
        href="mailto:Je.Media.videografie@gmail.com"
      >
        E-Mail schreiben
      </a>
    </div>
  );
}
