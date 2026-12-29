import { ChevronDown } from "lucide-react";

export default function Select({ label, id, children, ...rest }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mt-4 mb-2 pl-2 text-[10px] tracking-wider uppercase text-graa">
        {label}
      </label>
      <div className="relative">
        <select id={id} {...rest} className="h-12 w-full cursor-pointer appearance-none rounded-full bg-baggrund-lys-1 pl-4 pr-10">
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" />
      </div>
    </div>
  );
}
