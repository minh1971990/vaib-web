export function ScrollIndicator() {
  return (
    <div
      className="absolute bottom-[61px] left-1/2 z-[1] flex h-[150px] w-[150px] -translate-x-1/2 flex-row items-center justify-center gap-[10px] py-[15px]"
      aria-hidden="true"
    >
      <div className="relative flex size-[120px] items-center justify-center">
        <svg
          className="animate-spin-slow absolute size-full"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <defs>
            <path
              id="scroll-circle"
              d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            />
          </defs>
          <text fill="white" fontSize="11" fontWeight="500" letterSpacing="3">
            <textPath href="#scroll-circle" startOffset="0%">
              SCROLL · SCROLL · SCROLL · SCROLL ·
            </textPath>
          </text>
        </svg>
        <svg
          className="animate-scroll-bounce relative h-10 w-5 text-white"
          viewBox="0 0 16 34"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            d="M8 2v24M3 21l5 5 5-5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
