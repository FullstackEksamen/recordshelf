export default function Input({ label, type = "text", name, id, isRequired = false, value, onChange }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-2 ml-5 uppercase text-(--font-farve-tekst-daempet)">
        {label}
      </label>
      <input type={type} name={name} id={id} required={isRequired} value={value} onChange={onChange} className="bg-(--input-field-color) rounded-full h-12" />
    </div>
  );
}
