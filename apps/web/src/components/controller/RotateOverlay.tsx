export type RotateOverlayProps = {
  forceShow?: boolean;
};

export function RotateOverlay({ forceShow = false }: RotateOverlayProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex-col items-center justify-center bg-[#0a0d14] p-6 text-center ${
        forceShow ? "flex" : "hidden portrait:flex"
      }`}
    >
      <div className="mb-6 flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#6657ff] to-[#4b3beb] text-xs font-bold text-white">
          W
        </span>
        <span className="text-sm font-bold tracking-tight text-ink">wiiwooh</span>
      </div>

      <div className="flex w-full max-w-[300px] flex-col items-center gap-4 rounded-3xl border border-[#232842] bg-surface p-6 shadow-2xl">
        {/* Portrait -> Landscape Illustration */}
        <svg viewBox="0 0 120 90" className="h-24 w-32" fill="none" aria-hidden="true">
          <rect
            x="10"
            y="14"
            width="28"
            height="48"
            rx="6"
            stroke="#2b3352"
            strokeWidth="3"
            fill="#121624"
          />
          <path
            d="M46 18 C64 12, 78 20, 82 34"
            stroke="#14d9b5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M75 30 L82 36 L87 28"
            stroke="#14d9b5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="52"
            y="42"
            width="58"
            height="34"
            rx="7"
            stroke="#f2f4f8"
            strokeWidth="3"
            fill="#161b2b"
          />
          <circle cx="98" cy="59" r="5" fill="#14d9b5" />
          <rect x="60" y="57" width="8" height="4" rx="2" fill="#f2f4f8" />
        </svg>

        <h2 className="text-2xl font-bold leading-tight tracking-tight text-white uppercase">
          Rotate Your Phone
        </h2>
        <p className="text-sm text-muted">Hold sideways like a controller</p>
      </div>
    </div>
  );
}
