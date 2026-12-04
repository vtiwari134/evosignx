import { useState } from "react";
import { Save, Monitor, Moon, Sun } from "lucide-react";

const AppearanceSettings = () => {

  const [appearance, setAppearance] = useState({
    theme: "system",
    accentColor: "blue",
    sidebar: "expanded",
    borderRadius: "medium",
    fontSize: "medium",
    animation: true,
    compactMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAppearance({
      ...appearance,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleTheme = (theme) => {
    setAppearance({
      ...appearance,
      theme,
    });
  };

  const handleSave = () => {
    alert("Appearance API will be integrated later.");
  };

  return (

    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          Appearance Settings
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Customize the look and feel of the application.
        </p>

      </div>

      {/* Body */}

      <div className="p-8 space-y-10">

        {/* Theme */}

        <div>

          <h3 className="font-semibold text-lg dark:text-white mb-4">
            Theme
          </h3>

          <div className="grid md:grid-cols-3 gap-5">

            <ThemeCard
              icon={<Sun size={28} />}
              title="Light"
              active={appearance.theme === "light"}
              onClick={() => handleTheme("light")}
            />

            <ThemeCard
              icon={<Moon size={28} />}
              title="Dark"
              active={appearance.theme === "dark"}
              onClick={() => handleTheme("dark")}
            />

            <ThemeCard
              icon={<Monitor size={28} />}
              title="System"
              active={appearance.theme === "system"}
              onClick={() => handleTheme("system")}
            />

          </div>

        </div>

        {/* Accent Color */}

        <div>

          <h3 className="font-semibold text-lg dark:text-white mb-4">
            Accent Color
          </h3>

          <div className="flex gap-4">

            {[
              "blue",
              "green",
              "purple",
              "orange",
              "red",
            ].map((color) => (

              <button
                key={color}
                onClick={() =>
                  setAppearance({
                    ...appearance,
                    accentColor: color,
                  })
                }
                className={`
                  w-10
                  h-10
                  rounded-full
                  border-4
                  transition
                  ${
                    appearance.accentColor === color
                      ? "border-black dark:border-white"
                      : "border-transparent"
                  }
                  ${
                    color === "blue"
                      ? "bg-blue-600"
                      : color === "green"
                      ? "bg-green-600"
                      : color === "purple"
                      ? "bg-purple-600"
                      : color === "orange"
                      ? "bg-orange-500"
                      : "bg-red-600"
                  }
                `}
              />

            ))}

          </div>

        </div>

        {/* Layout */}

        <div className="grid md:grid-cols-2 gap-6">

          <Select
            label="Sidebar Style"
            name="sidebar"
            value={appearance.sidebar}
            onChange={handleChange}
            options={[
              "expanded",
              "compact",
            ]}
          />

          <Select
            label="Font Size"
            name="fontSize"
            value={appearance.fontSize}
            onChange={handleChange}
            options={[
              "small",
              "medium",
              "large",
            ]}
          />

          <Select
            label="Border Radius"
            name="borderRadius"
            value={appearance.borderRadius}
            onChange={handleChange}
            options={[
              "small",
              "medium",
              "large",
            ]}
          />

        </div>

        {/* Toggles */}

        <div className="space-y-4">

          <Toggle
            label="Enable Animations"
            name="animation"
            checked={appearance.animation}
            onChange={handleChange}
          />

          <Toggle
            label="Enable Compact Mode"
            name="compactMode"
            checked={appearance.compactMode}
            onChange={handleChange}
          />

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >

          <Save size={18} />

          Save Appearance

        </button>

      </div>

    </div>

  );

};

const ThemeCard = ({
  icon,
  title,
  active,
  onClick,
}) => (

  <button
    onClick={onClick}
    className={`
      p-8
      rounded-xl
      border-2
      transition
      ${
        active
          ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
          : "border-gray-300 dark:border-gray-700"
      }
    `}
  >

    <div className="flex flex-col items-center gap-4 dark:text-white">

      {icon}

      <span className="font-semibold">

        {title}

      </span>

    </div>

  </button>

);

const Select = ({
  label,
  options,
  ...props
}) => (

  <div>

    <label className="block mb-2 font-medium dark:text-white">
      {label}
    </label>

    <select
      {...props}
      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
    >

      {options.map((item) => (

        <option
          key={item}
          value={item}
        >

          {item}

        </option>

      ))}

    </select>

  </div>

);

const Toggle = ({
  label,
  ...props
}) => (

  <label className="flex items-center gap-3 cursor-pointer dark:text-white">

    <input
      type="checkbox"
      {...props}
      className="w-5 h-5 accent-blue-600"
    />

    {label}

  </label>

);

export default AppearanceSettings;