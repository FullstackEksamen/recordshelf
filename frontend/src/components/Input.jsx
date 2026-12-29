export default function Input({ label, type = "text", name, id, isRequired = false, value, onChange, ...rest }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mt-4 mb-2 pl-2 text-[10px] tracking-wider uppercase text-graa">
        {label}
      </label>
      <input type={type} name={name} id={id} required={isRequired} value={value} onChange={onChange} {...rest} className="bg-baggrund-lys-1 rounded-full h-12 px-4" />
    </div>
  );
}
