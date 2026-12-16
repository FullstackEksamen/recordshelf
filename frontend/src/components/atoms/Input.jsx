export default function Input({ label, type = "text", name, id, isRequired = false }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-[8px] ml-[20px] uppercase text-(--font-farve-tekst-daempet)">
        {label}
      </label>
      <input type={type} name={name} id={id} required={isRequired} className="bg-(--input-field-color) rounded-full h-[48px]" />
    </div>
  );
}
