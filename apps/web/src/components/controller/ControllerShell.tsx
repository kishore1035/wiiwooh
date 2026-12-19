import type { ReactNode } from "react";

type ControllerShellProps = {
  title: string;
  step: string;
  showTagline?: boolean;
  children: ReactNode;
};

export function ControllerShell({
  title,
  step,
  showTagline = false,
  children,
}: ControllerShellProps) {
  return (
    <div className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-bg p-2 sm:p-3">
      <div className="relative flex h-full max-h-[374px] w-full max-w-[828px] flex-col rounded-[24px] border border-[#232842] bg-[#0d1117] p-2.5 shadow-2xl sm:p-3">
        {/* Top Hardware Header */}
        <header className="mb-2 flex shrink-0 items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#6657ff] to-[#4b3beb] text-xs font-bold text-white shadow">
                W
              </span>
              <span className="text-sm font-bold tracking-tight text-ink">wiiwooh</span>
            </div>
            <span className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
              {title}
            </span>
            {showTagline && (
              <span className="hidden text-xs font-medium text-muted sm:inline">
                Swing<span className="text-[#14d9b5]">.</span> Tilt
                <span className="text-[#14d9b5]">.</span> Play
                <span className="text-[#14d9b5]">.</span>
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] font-bold tracking-widest text-muted">
            PLAYER LINK / {step}
          </span>
        </header>

        {/* Main Body with Left/Right Grip Rails */}
        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-recess py-3 sm:flex"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>

          <main className="flex min-h-0 flex-1 items-center rounded-[18px] border border-[#232842] bg-surface p-3 sm:p-4">
            {children}
          </main>

          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-recess py-3 sm:flex"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
