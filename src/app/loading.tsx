import { Cross } from "lucide-react";

export default function Loading() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#f8fafc] px-4">
      {/* Slim Top Route Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-slate-200/70">
        <div className="h-full w-1/2 animate-[marquee_1.1s_ease-in-out_infinite] bg-[#0b71c7]" />
      </div>

      {/* Centered Branded Logo Preloader */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="animate-pulse-ring absolute inset-0 rounded-full bg-sky-100/70" />
          <div className="absolute inset-1 animate-spin rounded-full border-2 border-slate-200/80 border-t-[#0b71c7]" />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b71c7] to-[#06213e] text-white shadow-lg shadow-sky-900/15">
            <Cross className="h-7 w-7" />
          </div>
        </div>

        <p className="mt-4 text-lg font-extrabold tracking-tight text-slate-900">
          AuraCare
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Multispeciality Hospital
        </p>

        <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7] [animation-delay:-0.25s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7] [animation-delay:-0.12s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7]" />
        </div>
      </div>
    </div>
  );
}
