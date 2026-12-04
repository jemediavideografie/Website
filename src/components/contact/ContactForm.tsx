"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";
type Step = 1 | 2 | 3;

type FieldErrors = Partial<
  Record<
    | "name"
    | "email"
    | "preferredContact"
    | "instagramHandle"
    | "projectType"
    | "weddingLocation"
    | "weddingDate"
    | "details"
    | "privacy",
    string
  >
>;

const PROJECT_TYPES = ["Hochzeit", "Social Media", "Sonstiges"] as const;
const TIMELINES = [
  "Zeitnah / bald",
  "In 1–3 Monaten",
  "Dieses Jahr / später",
  "Noch offen",
] as const;

const BOOKING_URL = "https://calendar.app.google/LuZ49Wk8MiqNLjQR9";
const WHATSAPP_PHONE = "491759084870";

function formatDate(value: string | undefined): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  return match ? `${match[3]}.${match[2]}.${match[1]}` : value ?? "";
}

function buildWhatsAppUrl(params: {
  name: string;
  projectType: string;
  timeline: string;
  weddingLocation: string;
  weddingDate: string;
  details: string;
}): string {
  const lines = [
    `Hallo, ich bin ${params.name} und habe gerade über eure Website angefragt.`,
    params.projectType ? `Projektart: ${params.projectType}` : "",
    params.weddingLocation ? `Ort: ${params.weddingLocation}` : "",
    params.weddingDate ? `Datum: ${formatDate(params.weddingDate)}` : "",
    !params.weddingDate && params.timeline ? `Zeitraum: ${params.timeline}` : "",
    params.details ? `Kurzinfo: ${params.details}` : "",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function validateClient(data: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.projectType) {
    errors.projectType = "Bitte eine Projektart wählen.";
  }

  if (data.projectType === "Hochzeit") {
    if (!data.weddingLocation || data.weddingLocation.trim().length < 2) {
      errors.weddingLocation = "Bitte den Ort der Hochzeit angeben.";
    }
    if (!data.weddingDate) {
      errors.weddingDate = "Bitte ein Hochzeitsdatum angeben.";
    }
  }

  if (!data.details || data.details.trim().length < 5) {
    errors.details = "Bitte schreib kurz ein paar Worte zu deinem Vorhaben (mind. 5 Zeichen).";
  }

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Bitte einen gültigen Namen angeben.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Bitte eine gültige E-Mail-Adresse angeben.";
  }

  if (!data.preferredContact) {
    errors.preferredContact = "Bitte einen bevorzugten Kontaktweg angeben.";
  }

  if (
    data.preferredContact === "Instagram" &&
    (!data.instagramHandle || data.instagramHandle.trim().length < 1)
  ) {
    errors.instagramHandle = "Bitte deinen Instagram-Namen angeben.";
  }

  if (data.privacy !== "on") {
    errors.privacy =
      "Bitte bestätige, dass du die Datenschutzerklärung zur Kenntnis genommen hast.";
  }

  return errors;
}

export function ContactForm() {
  const [step, setStep] = useState<Step>(1);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const [projectType, setProjectType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [weddingLocation, setWeddingLocation] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [foundThrough, setFoundThrough] = useState("");
  const [details, setDetails] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredContact, setPreferredContact] = useState("");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    projectType: string;
    timeline: string;
    weddingLocation: string;
    weddingDate: string;
    details: string;
  } | null>(null);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formStartedAt] = useState(() => Date.now());

  const showBookingInStep2 = projectType === "Hochzeit" && Boolean(weddingDate);

  function handleSelectProjectType(selected: string) {
    setProjectType(selected);
    setFieldErrors((prev) => ({ ...prev, projectType: undefined }));
    setMessage("");
    setStep(2);
  }

  function handleStep2Next() {
    const errors: FieldErrors = {};

    if (!projectType) {
      errors.projectType = "Bitte eine Projektart wählen.";
    }

    if (projectType === "Hochzeit") {
      if (!weddingLocation.trim() || weddingLocation.trim().length < 2) {
        errors.weddingLocation = "Bitte den Ort der Hochzeit angeben.";
      }
      if (!weddingDate) {
        errors.weddingDate = "Bitte ein Hochzeitsdatum angeben.";
      }
    }

    if (!details.trim() || details.trim().length < 5) {
      errors.details = "Bitte schreib kurz ein paar Worte zu deinem Vorhaben (mind. 5 Zeichen).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors((prev) => ({ ...prev, ...errors }));
      return;
    }

    setFieldErrors({});
    setMessage("");
    setStep(3);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const raw = Object.fromEntries(
      Array.from(formData.entries()).map(([k, v]) => [k, String(v)])
    );

    const data: Record<string, string> = {
      ...raw,
      projectType,
      timeline,
      weddingLocation,
      weddingDate,
      foundThrough,
      details,
      name,
      email,
      phone,
      preferredContact,
      instagramHandle,
      privacy: privacyAccepted ? "on" : "",
    };

    const errors = validateClient(data);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.projectType) {
        setStep(1);
      } else if (errors.weddingLocation || errors.weddingDate || errors.details) {
        setStep(2);
      } else {
        setStep(3);
      }
      return;
    }

    setFieldErrors({});
    setSubmitState("loading");

    if (Date.now() - formStartedAt < 3000) {
      setSubmitState("error");
      setMessage("Bitte versuche es erneut.");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDetails = details.trim();
    const cleanLocation = weddingLocation.trim();

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "",
      subject: `Neue Anfrage (${projectType || "Sonstiges"}) von ${cleanName}`,
      name: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      "Bevorzugter Kontaktweg": preferredContact,
      "Instagram-Name": preferredContact === "Instagram" ? instagramHandle.trim() : "",
      "Projektart": projectType,
      "Zeitraum": timeline || "Keine Angabe",
      "Ort Hochzeit": projectType === "Hochzeit" ? cleanLocation : "",
      "Datum Hochzeit": projectType === "Hochzeit" ? formatDate(weddingDate) : "",
      "Wie gefunden": foundThrough || "",
      message: cleanDetails,
      botcheck: raw.website ?? "",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? "Die Nachricht konnte nicht gesendet werden.");
      }

      setSubmittedSummary({
        name: cleanName,
        email: cleanEmail,
        projectType,
        timeline,
        weddingLocation: projectType === "Hochzeit" ? cleanLocation : "",
        weddingDate: projectType === "Hochzeit" ? weddingDate : "",
        details: cleanDetails,
      });

      setSubmitState("success");
      setMessage("Danke! Deine Anfrage ist bei mir angekommen.");
      form.reset();
      setStep(1);
      setProjectType("");
      setTimeline("");
      setWeddingLocation("");
      setWeddingDate("");
      setFoundThrough("");
      setDetails("");
      setName("");
      setEmail("");
      setPhone("");
      setPreferredContact("");
      setInstagramHandle("");
      setPrivacyAccepted(false);
    } catch (error) {
      setSubmitState("error");
      setMessage(error instanceof Error ? error.message : "Es ist ein Fehler aufgetreten.");
    }
  }

  return (
    <form className="contact-form space-top" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="formStartedAt" value={String(formStartedAt)} />

      {submitState === "success" && submittedSummary ? (
        <div>
          <p role="alert" aria-live="assertive" className="form-message success">
            {message} Du kannst dir jetzt direkt einen Termin für ein unverbindliches
            Kennlerngespräch sichern oder mir auf WhatsApp schreiben.
          </p>

          <div className="contact-actions" style={{ marginTop: "1.25rem" }}>
            {submittedSummary.projectType === "Hochzeit" && (
              <a
                className="btn"
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
              >
                Kennlerngespräch buchen
              </a>
            )}
            <a
              className="btn btn-ghost"
              href={buildWhatsAppUrl(submittedSummary)}
              target="_blank"
              rel="noreferrer"
            >
              Direkt auf WhatsApp senden
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setSubmitState("idle");
                setSubmittedSummary(null);
                setMessage("");
                setStep(1);
              }}
            >
              Neue Anfrage starten
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="muted" style={{ marginTop: 0 }}>
            <strong>Schritt {step} von 3</strong>
          </p>

          {step === 1 && (
            <div>
              <p style={{ marginTop: 0, fontWeight: 700 }}>
                Wobei darf ich dich unterstützen? *
              </p>
              <div className="contact-actions">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={projectType === type ? "btn" : "btn btn-ghost"}
                    onClick={() => handleSelectProjectType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {fieldErrors.projectType && (
                <span className="field-error">{fieldErrors.projectType}</span>
              )}
            </div>
          )}

          {step === 2 && (
            <div>
              {projectType === "Hochzeit" ? (
                <div className="form-grid">
                  <label>
                    Wo heiratet ihr? *
                    <input
                      name="weddingLocation"
                      type="text"
                      maxLength={150}
                      placeholder="Ort / Location"
                      value={weddingLocation}
                      onChange={(e) => setWeddingLocation(e.target.value)}
                      aria-describedby={
                        fieldErrors.weddingLocation ? "err-weddingLocation" : undefined
                      }
                      aria-invalid={!!fieldErrors.weddingLocation}
                    />
                    {fieldErrors.weddingLocation && (
                      <span id="err-weddingLocation" className="field-error">
                        {fieldErrors.weddingLocation}
                      </span>
                    )}
                  </label>

                  <label>
                    Datum *
                    <input
                      name="weddingDate"
                      type="date"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      aria-describedby={fieldErrors.weddingDate ? "err-weddingDate" : undefined}
                      aria-invalid={!!fieldErrors.weddingDate}
                    />
                    {fieldErrors.weddingDate && (
                      <span id="err-weddingDate" className="field-error">
                        {fieldErrors.weddingDate}
                      </span>
                    )}
                  </label>
                </div>
              ) : (
                <div style={{ marginBottom: "1rem" }}>
                  <p style={{ marginTop: 0, fontWeight: 600 }}>
                    Grober Zeitrahmen
                  </p>
                  <div className="contact-actions">
                    {TIMELINES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={timeline === item ? "btn" : "btn btn-ghost"}
                        onClick={() => setTimeline(timeline === item ? "" : item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {showBookingInStep2 && (
                <div
                  className="card"
                  style={{
                    marginTop: "1rem",
                    padding: "1rem 1.25rem",
                    borderRadius: "14px",
                  }}
                >
                  <p style={{ margin: "0 0 0.35rem 0", fontWeight: 700 }}>
                    Lieber direkt kurz sprechen?
                  </p>
                  <p className="muted" style={{ margin: "0 0 0.65rem 0", fontSize: "0.95rem" }}>
                    Du kannst dir direkt einen Termin für ein unverbindliches Kennlerngespräch
                    aussuchen – oder unten ganz normal deine Nachricht schicken.
                  </p>
                  {(weddingLocation.trim() || weddingDate) && (
                    <p className="muted" style={{ margin: "0 0 0.85rem 0", fontSize: "0.9rem" }}>
                      Deine Angaben bisher:{" "}
                      {[
                        weddingLocation.trim() ? `Ort: ${weddingLocation.trim()}` : "",
                        weddingDate ? `Datum: ${formatDate(weddingDate)}` : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                  <a
                    className="btn"
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Direkt Kennlerngespräch buchen
                  </a>
                </div>
              )}

              <label style={{ marginTop: "1rem" }}>
                Nachricht &amp; Wünsche *
                <textarea
                  name="details"
                  minLength={5}
                  maxLength={3000}
                  rows={5}
                  placeholder="Erzähl kurz von deinem Vorhaben, Termin und Wünschen ..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  aria-describedby={fieldErrors.details ? "err-details" : undefined}
                  aria-invalid={!!fieldErrors.details}
                />
                {fieldErrors.details && (
                  <span id="err-details" className="field-error">
                    {fieldErrors.details}
                  </span>
                )}
              </label>

              <label style={{ marginTop: "1rem" }}>
                Wie habt ihr mich gefunden? (optional)
                <select
                  name="foundThrough"
                  value={foundThrough}
                  onChange={(event) => setFoundThrough(event.target.value)}
                >
                  <option value="">Bitte wählen</option>
                  <option value="Google">Google</option>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Empfehlung">Empfehlung</option>
                  <option value="Hochzeitsmesse">Hochzeitsmesse</option>
                  <option value="Sonstiges">Sonstiges</option>
                </select>
              </label>

              <div className="contact-actions" style={{ marginTop: "1.25rem" }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setStep(1)}
                >
                  Zurück
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={handleStep2Next}
                >
                  Weiter
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="form-grid">
                <label>
                  Name *
                  <input
                    name="name"
                    type="text"
                    maxLength={100}
                    placeholder="Max Mustermann"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby={fieldErrors.name ? "err-name" : undefined}
                    aria-invalid={!!fieldErrors.name}
                  />
                  {fieldErrors.name && (
                    <span id="err-name" className="field-error">
                      {fieldErrors.name}
                    </span>
                  )}
                </label>

                <label>
                  E-Mail *
                  <input
                    name="email"
                    type="email"
                    maxLength={254}
                    placeholder="name@beispiel.de"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby={fieldErrors.email ? "err-email" : undefined}
                    aria-invalid={!!fieldErrors.email}
                  />
                  {fieldErrors.email && (
                    <span id="err-email" className="field-error">
                      {fieldErrors.email}
                    </span>
                  )}
                </label>

                <label>
                  Telefon (optional)
                  <input
                    name="phone"
                    type="tel"
                    maxLength={25}
                    placeholder="+49 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>

                <label>
                  Bevorzugter Kontaktweg *
                  <select
                    name="preferredContact"
                    value={preferredContact}
                    onChange={(event) => setPreferredContact(event.target.value)}
                    aria-describedby={
                      fieldErrors.preferredContact ? "err-preferredContact" : undefined
                    }
                    aria-invalid={!!fieldErrors.preferredContact}
                  >
                    <option value="" disabled>
                      Bitte wählen
                    </option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Instagram">Instagram</option>
                    <option value="E-Mail">E-Mail</option>
                  </select>
                  {fieldErrors.preferredContact && (
                    <span id="err-preferredContact" className="field-error">
                      {fieldErrors.preferredContact}
                    </span>
                  )}
                </label>

                {preferredContact === "Instagram" && (
                  <label>
                    Instagram-Name *
                    <input
                      name="instagramHandle"
                      type="text"
                      placeholder="@dein_name"
                      value={instagramHandle}
                      onChange={(event) => setInstagramHandle(event.target.value)}
                      aria-describedby={
                        fieldErrors.instagramHandle ? "err-instagramHandle" : undefined
                      }
                      aria-invalid={!!fieldErrors.instagramHandle}
                    />
                    {fieldErrors.instagramHandle && (
                      <span id="err-instagramHandle" className="field-error">
                        {fieldErrors.instagramHandle}
                      </span>
                    )}
                  </label>
                )}
              </div>

              <label className="honeypot" style={{ marginTop: "1rem" }}>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>

              <div className="privacy-check" style={{ marginTop: "1rem" }}>
                <label>
                  <input
                    name="privacy"
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    aria-describedby={fieldErrors.privacy ? "err-privacy" : undefined}
                    aria-invalid={!!fieldErrors.privacy}
                  />
                  <span>
                    Ich habe die{" "}
                    <Link href="/datenschutz" target="_blank">
                      Datenschutzerklärung
                    </Link>{" "}
                    zur Kenntnis genommen. *
                  </span>
                </label>
                {fieldErrors.privacy && (
                  <span id="err-privacy" className="field-error">
                    {fieldErrors.privacy}
                  </span>
                )}
              </div>

              <div className="contact-actions" style={{ marginTop: "1.25rem" }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setStep(2)}
                  disabled={submitState === "loading"}
                >
                  Zurück
                </button>
                <button className="btn" type="submit" disabled={submitState === "loading"}>
                  {submitState === "loading" ? "Wird gesendet ..." : "Nachricht senden"}
                </button>
              </div>
            </div>
          )}

          {message && (
            <p
              role="alert"
              aria-live="assertive"
              className={`form-message ${submitState === "success" ? "success" : "error"}`}
              style={{ marginTop: "1rem" }}
            >
              {message}
            </p>
          )}
        </>
      )}
    </form>
  );
}
