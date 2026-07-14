"use client";

import { FormEvent, useRef, useState } from "react";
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

const MAX_FILES = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ACCEPT =
  ".pdf,.jpg,.jpeg,.png,.webp,.gif,.doc,.docx,.ppt,.pptx,.zip,application/pdf,image/*";

type SubmitState = "idle" | "loading" | "success" | "error";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ContactFormSection() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function syncFilesFromInput(fileList: FileList | null) {
    const next = Array.from(fileList ?? []).slice(0, MAX_FILES);
    setSelectedFiles(next);
  }

  function removeFile(index: number) {
    const next = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(next);

    if (!fileInputRef.current) return;

    const transfer = new DataTransfer();
    next.forEach((file) => transfer.items.add(file));
    fileInputRef.current.files = transfer.files;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("loading");
    setErrorMessage("");

    const form = event.currentTarget;

    for (const file of selectedFiles) {
      if (file.size > MAX_FILE_BYTES) {
        setSubmitState("error");
        setErrorMessage(`"${file.name}" is too large. Max size is 5MB per file.`);
        return;
      }
    }

    const formData = new FormData(form);
    formData.delete("attachments");
    selectedFiles.forEach((file) => formData.append("attachments", file));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Failed to send message.");
      }

      setSubmitState("success");
      form.reset();
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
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

            <div className="contact-form-section__field">
              <span className="contact-form-section__label" id="contact-attachments-label">
                Attachments
              </span>
              <p className="contact-form-section__hint">
                Optional · up to {MAX_FILES} files · 5MB each · PDF, images, Word, PPT, ZIP
              </p>
              <div
                className={`contact-form-section__file${isLoading ? " contact-form-section__file--disabled" : ""}${
                  selectedFiles.length > 0 ? " contact-form-section__file--filled" : ""
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="contact-attachments"
                  name="attachments"
                  type="file"
                  multiple
                  accept={ACCEPT}
                  disabled={isLoading}
                  className="contact-form-section__file-input"
                  aria-labelledby="contact-attachments-label"
                  onChange={(event) => syncFilesFromInput(event.target.files)}
                />
                <div className="contact-form-section__file-content" aria-hidden="true">
                  <span className="contact-form-section__file-icon">
                    <PaperclipIcon />
                  </span>
                  <span className="contact-form-section__file-text">
                    {selectedFiles.length === 0
                      ? "Upload Files"
                      : `${selectedFiles.length} file${selectedFiles.length > 1 ? "s" : ""} selected`}
                  </span>
                </div>
              </div>

              {selectedFiles.length > 0 ? (
                <ul className="contact-form-section__file-list">
                  {selectedFiles.map((file, index) => (
                    <li key={`${file.name}-${file.size}-${index}`} className="contact-form-section__file-item">
                      <span className="contact-form-section__file-name" title={file.name}>
                        {file.name}
                        <span className="contact-form-section__file-size">
                          {" "}
                          ({formatBytes(file.size)})
                        </span>
                      </span>
                      <button
                        type="button"
                        className="contact-form-section__file-remove"
                        disabled={isLoading}
                        onClick={() => removeFile(index)}
                        aria-label={`Remove ${file.name}`}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {submitState === "error" ? (
              <div className="contact-form-section__notice contact-form-section__notice--error" role="alert">
                {errorMessage}
              </div>
            ) : null}

            {isSuccess ? (
              <div className="contact-form-section__notice contact-form-section__notice--success" role="status">
                Thank you for reaching out. We&apos;ve received your message and sent a confirmation to your email. Our team will get back to you shortly.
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

function PaperclipIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
        stroke="currentColor"
        strokeWidth="1.8"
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
