import React from "react";

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  ...props
}) => (
  <div className="mb-4 w-full">
    <label className="block text-secondary font-medium mb-1" htmlFor={name}>
      {label}
    </label>
    <input
      className="w-full px-4 py-2 rounded-lg bg-darkBg text-white border border-softViolet focus:outline-none focus:border-accent transition"
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
      autoComplete="off"
    />
  </div>
);

export default InputField;
