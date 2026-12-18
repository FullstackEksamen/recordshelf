export default function SkeletonRaekke() {
  return (
    <li className="animate-pulse flex items-center gap-4 p-2 pr-4">
      <div className="size-10 shrink-0 rounded-lg bg-white/5" />
      <div className="h-3 w-6 rounded-full bg-white/5" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 w-40 rounded-full bg-white/10" />
        <div className="h-3 w-24 rounded-full bg-white/5" />
      </div>
      <div className="h-3 w-10 rounded-full bg-white/5" />
    </li>
  );
}
