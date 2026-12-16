// type="button" (default): a normal CTA button that runs onClick.
// type="submit" / "reset": a form button that submits or resets its <form>.
// isDark: dark button with white text; otherwise white button with dark text. Hover swaps them.
const variants = {
  light: "bg-(--btn-color-light) text-(--btn-color-dark) hover:bg-(--btn-color-dark) hover:text-(--btn-color-light)",
  dark: "bg-(--btn-color-dark) text-(--btn-color-light) hover:bg-(--btn-color-light) hover:text-(--btn-color-dark)",
};

export default function Button({ label, type = "button", onClick, disabled = false, isDark = false, className = "" }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`rounded-full h-[48px] px-6 uppercase cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none ${isDark ? variants.dark : variants.light} ${className}`}>
      {label}
    </button>
  );
}
