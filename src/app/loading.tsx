export default function Loading() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#f8fafc] px-4">
      {/* Slim Top Route Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-slate-200/70">
        <div className="h-full w-1/2 animate-[marquee_1.1s_ease-in-out_infinite] bg-[#0b71c7]" />
      </div>

      {/* Centered Branded Logo Preloader */}
      <div className="flex flex-col items-center">
        <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white px-6 py-4 shadow-lg shadow-sky-900/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/doclogo.png"
            alt="BookMyDoc India"
            className="h-12 w-auto max-w-[220px] object-contain sm:h-14"
          />
        </div>

        <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7] [animation-delay:-0.25s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7] [animation-delay:-0.12s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0b71c7]" />
        </div>
      </div>
    </div>
  );
}
