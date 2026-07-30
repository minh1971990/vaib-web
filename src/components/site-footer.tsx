import Link from "next/link";
import { interBody } from "@/lib/fonts";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Link href="/" className="site-footer__logo" aria-label="VAIB home">
          <img
            src="/vaib-logo-temp.png"
            alt="VAIB"
            width={124}
            height={220}
            className="site-footer__logo-image"
          />
        </Link>

        <h3 className={`site-footer__heading ${interBody.className}`}>Head Office</h3>

        <div className="site-footer__contacts">
          <div className="site-footer__contact-row">
            <MapIcon />
            <span className={interBody.className}>37 Bế Văn Cấm, Ho Chi Minh City, Vietnam</span>
          </div>
          <div className="site-footer__contact-row">
            <PhoneIcon />
            <span className={interBody.className}>Hotline: +84 28 1234 5678</span>
          </div>
          <div className="site-footer__contact-row">
            <MailIcon />
            <span className={interBody.className}>duy.ho@vaib.vn</span>
          </div>
        </div>

        <p className={`site-footer__follow ${interBody.className}`}>Follow Us</p>
        <SocialLinks />
      </div>

      <div className={`site-footer__bar ${interBody.className}`}>
        <span>© Copyright 2026 Vaib.vn</span>
        <div className="site-footer__legal">
          <a href="#">Điều khoản &amp; Điều kiện</a>
          <span className="site-footer__divider" />
          <a href="#">Chính sách về Quyền riêng tư</a>
        </div>
      </div>
    </footer>
  );
}

function MapIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z"
        fill="#F0F0F0"
      />
      <circle cx="12" cy="10" r="2.5" fill="#050505" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5L15.5 13 20.5 14.5V18a2 2 0 0 1-2 2C9.6 20 4 14.4 4 7.5A2 2 0 0 1 6.5 4z"
        fill="#F0F0F0"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7l8 5 8-5v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z"
        fill="#F0F0F0"
      />
    </svg>
  );
}
