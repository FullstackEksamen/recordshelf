export default function Pill({ label, active, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`cursor-pointer rounded-full px-4 py-2 text-sm ${active ? "bg-white text-baggrund" : "text-white hover:bg-white/10"}`}>
      {label}
    </button>
  );
}
