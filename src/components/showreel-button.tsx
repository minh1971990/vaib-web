import { inter } from "@/lib/fonts";

export function ShowreelButton() {
  return (
    <a
      href="#showreel"
      className="box-border flex h-12 w-[200px] shrink-0 flex-row items-center justify-center gap-[10px] rounded-[10px] p-[10px] no-underline shadow-[0_2px_5px_#00F0FF] [background:linear-gradient(87.45deg,#136067_0.44%,#10B4B0_100.47%)] hover:[background:linear-gradient(87.45deg,#136067_0.44%,#10B4B0_100.47%)] hover:shadow-[0_2px_5px_#00F0FF]"
    >
      <span
        className={`${inter.className} w-[117px] shrink-0 text-center text-[16px] leading-[19px] font-bold text-white capitalize`}
      >
        View Showreel
      </span>
      <svg
        className="size-5 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
