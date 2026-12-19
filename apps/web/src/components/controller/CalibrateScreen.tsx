import { ControllerShell } from "./ControllerShell";

export type CalibrateStatus = "waiting" | "success";

export type CalibrateScreenProps = {
  status: CalibrateStatus;
  onCalibrate: () => void;
  onContinue?: () => void;
};

export function CalibrateScreen({
  status,
  onCalibrate,
  onContinue,
}: CalibrateScreenProps) {
  const isSuccess = status === "success";

  return (
    <ControllerShell title="LEVEL CALIBRATION" step="03">
      <div className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-6">
        {/* Left Level Viewfinder */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#232842] bg-recess p-4">
          <span className="self-start font-mono text-[11px] font-bold tracking-widest text-muted uppercase">
            Level Viewfinder
          </span>

          <div className="relative flex h-20 w-full max-w-[260px] items-center justify-center rounded-full border border-[#232842] bg-[#0a0d14] px-6">
            {/* Horizontal track + ticks */}
            <div className="relative flex w-full items-center justify-between">
              <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[#2d3654]" />
              {Array.from({ length: 7 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`relative z-10 w-0.5 ${
                    idx === 3 ? "h-7 bg-white" : "h-3.5 bg-[#3e4a70]"
                  }`}
                />
              ))}
            </div>

            {/* Bubble */}
            <span
              className={`absolute size-9 rounded-full transition-transform duration-300 ${
                isSuccess
                  ? "translate-x-0 bg-[#14d9b5] shadow-[0_0_20px_rgba(20,217,181,0.55)]"
                  : "-translate-x-6 bg-[#14d9b5]/90 shadow-[0_0_14px_rgba(20,217,181,0.35)]"
              }`}
            />
          </div>

          <span className="font-mono text-xs font-bold tracking-widest text-[#14d9b5] uppercase">
            {isSuccess ? "Level Locked" : "Center the Bubble"}
          </span>
        </div>

        {/* Right Status & Action */}
        <div className="flex flex-col items-start gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-lg border bg-recess px-3 py-1 font-mono text-[11px] font-bold tracking-wider ${
              isSuccess
                ? "border-[#14d9b5]/40 text-[#14d9b5]"
                : "border-[#232842] text-ink"
            }`}
          >
            <span
              className={`size-2 rounded-full ${
                isSuccess ? "bg-[#14d9b5]" : "bg-[#f59e0b]"
              }`}
            />
            {isSuccess ? "CALIBRATED" : "NOT CALIBRATED"}
          </span>

          <h2 className="text-xl font-bold leading-tight tracking-tight text-white uppercase sm:text-2xl">
            {isSuccess ? "CONTROLLER READY" : "HOLD PHONE LEVEL AT TV"}
          </h2>

          <p className="text-sm text-muted">
            {isSuccess
              ? "Your neutral aim point is locked in. You're ready for the lobby."
              : "Center the bubble, then tap Calibrate."}
          </p>

          <button
            type="button"
            onClick={isSuccess ? (onContinue ?? onCalibrate) : onCalibrate}
            className="mt-1 min-h-12 w-full rounded-xl bg-gradient-to-b from-[#6657ff] to-[#4b3beb] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase shadow-lg transition-opacity hover:opacity-95"
          >
            {isSuccess ? "Continue" : "Calibrate"}
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
