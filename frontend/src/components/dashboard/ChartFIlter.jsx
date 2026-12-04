const ChartFilter = ({
  value,
  onChange,
}) => {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
      border
      rounded-lg
      px-3
      py-2
      bg-white
      dark:bg-[#252B3B]
      dark:border-gray-700
      dark:text-white
      "
    >
      <option value="weekly">
        Weekly
      </option>

      <option value="monthly">
        Monthly
      </option>

      <option value="yearly">
        Yearly
      </option>
    </select>
  );
};

export default ChartFilter;