"use client";

import { FormEvent, useState } from "react";
import { ContactGlows } from "@/components/contact-glows";
import { displayFont, inter, interBody } from "@/lib/fonts";

const REQUEST_OPTIONS = [
  "Production Brief",
  "Studio Booking",
  "TVC / iTVC",
  "Social Content",
  "Other",
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=PPX6%2BJ4+Tan+Hung,+Ho+Chi+Minh,+Vietnam&z=15&output=embed";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactFormSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          request: formData.get("request"),
          message: formData.get("message"),
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Failed to send message.");
      }

      setSubmitState("success");
      form.reset();
    } catch (error) {
      setSubmitState("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to send message.");
    }
  }

  const isLoading = submitState === "loading";
  const isSuccess = submitState === "success";

  return (
    <section className="contact-form-section" aria-labelledby="contact-form-heading">
      <ContactGlows />

      <div className="contact-form-section__inner">
        <div className={`contact-form-section__form-wrap ${interBody.className}`}>
          <header className="contact-form-section__header">
            <h2
              id="contact-form-heading"
              className={`contact-form-section__title ${displayFont.className}`}
            >
              <span className="contact-form-section__title-accent">Contact Us</span>{" "}
              <span className="contact-form-section__title-rest">Today</span>
            </h2>
            <p className="contact-form-section__lead">
              Hệ thống 5 Studio (Cyclorama, Blackbox) và Hồ bơi chuyên dụng
              (Underwater/Splash)
            </p>
          </header>

          <form className="contact-form-section__form" onSubmit={handleSubmit}>
            <div className="contact-form-section__field">
              <label className="contact-form-section__label" htmlFor="contact-name">
                Full name*
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isLoading}
                autoComplete="name"
                placeholder="Họ tên của bạn!"
                className="contact-form-section__input"
              />
            </div>

            <div className="contact-form-section__row">
              <div className="contact-form-section__field">
                <label className="contact-form-section__label" htmlFor="contact-phone">
                  Phone number*
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  disabled={isLoading}
                  autoComplete="tel"
                  placeholder="+84 123 126 126"
                  className="contact-form-section__input"
                />
              </div>
              <div className="contact-form-section__field">
                <label className="contact-form-section__label" htmlFor="contact-email">
                  Email*
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={isLoading}
                  autoComplete="email"
                  placeholder="info@gmail.com"
                  className="contact-form-section__input"
                />
              </div>
            </div>

            <div className="contact-form-section__field">
              <label className="contact-form-section__label" htmlFor="contact-request">
                Yêu cầu*
              </label>
              <div className="contact-form-section__select-wrap">
                <select
                  id="contact-request"
                  name="request"
                  required
                  disabled={isLoading}
                  defaultValue={REQUEST_OPTIONS[0]}
                  className="contact-form-section__select"
                >
                  {REQUEST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon />
              </div>
            </div>

            <div className="contact-form-section__field contact-form-section__field--textarea">
              <label className="contact-form-section__label" htmlFor="contact-message">
                Note for us
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                disabled={isLoading}
                placeholder="Message"
                className="contact-form-section__textarea"
              />
            </div>

            {submitState === "error" ? (
              <div className="contact-form-section__notice contact-form-section__notice--error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            {isSuccess ? (
              <div className="contact-form-section__notice contact-form-section__notice--success" role="status">
                Thanks — your message has been sent. We&apos;ll get back to you soon.
              </div>
            ) : null}

            <button
              type="submit"
              className={`showreel-button contact-form-section__submit ${inter.className}`}
              disabled={isLoading}
            >
              <span className="showreel-button__label">
                {isLoading ? "Sending..." : isSuccess ? "Send Another" : "Send Us"}
              </span>
              <ArrowIcon />
            </button>
          </form>
        </div>

        <div className="contact-form-section__map-wrap">
          <iframe
            title="VAIB — PPX6+J4 Tan Hung, Ho Chi Minh, Vietnam"
            src={MAP_EMBED_URL}
            className="contact-form-section__map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className="contact-form-section__select-icon"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5L6 8L9.5 4.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="showreel-button__arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 10H15M15 10L10.5 5.5M15 10L10.5 14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
