const variants = {
  light: "bg-white text-baggrund hover:bg-graa",
  dark: "bg-baggrund-lys-1 text-white hover:bg-graa hover:text-baggrund",
};

export default function Button({ label, type = "button", onClick, disabled = false, isDark = false, className = "" }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`rounded-full h-12 px-6 font-medium cursor-pointer transition-colors duration-300 ease-out disabled:opacity-50 disabled:pointer-events-none ${isDark ? variants.dark : variants.light} ${className}`}>
      {label}
    </button>
  );
}
