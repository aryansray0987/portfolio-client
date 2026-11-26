export default function Spinner({ fullscreen = false, label }) {
  const spinner = (
    <div className="flex flex-col items-center gap-3 text-sm text-zinc-500">
      <span className="size-6 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden />
      {label && <span>{label}</span>}
      <span className="sr-only">Loading</span>
    </div>
  );
  if (!fullscreen) return spinner;
  return <div className="flex min-h-screen items-center justify-center bg-bg">{spinner}</div>;
}
