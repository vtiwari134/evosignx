const InputField = ({
  type,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full border rounded-md p-4 outline-none focus:border-blue-500"
    />
  );
};

export default InputField;