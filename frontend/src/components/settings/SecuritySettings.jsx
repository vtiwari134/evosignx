import { useState } from "react";
import { Save } from "lucide-react";

const SecuritySettings = () => {
  const [settings, setSettings] = useState({
    passwordLength: 12,
    passwordExpiry: 90,
    loginAttempts: 5,
    sessionTimeout: 30,
    uppercase: true,
    lowercase: true,
    number: true,
    special: true,
    twoFactor: true,
    autoLogout: true,
    ipWhitelist: "192.168.1.0/24",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Security API will be integrated later.");
  };

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          Security Settings
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Configure password policies, authentication and session security.
        </p>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 gap-6">

          <Input
            label="Minimum Password Length"
            name="passwordLength"
            value={settings.passwordLength}
            onChange={handleChange}
          />

          <Input
            label="Password Expiry (Days)"
            name="passwordExpiry"
            value={settings.passwordExpiry}
            onChange={handleChange}
          />

          <Input
            label="Maximum Login Attempts"
            name="loginAttempts"
            value={settings.loginAttempts}
            onChange={handleChange}
          />

          <Input
            label="Session Timeout (Minutes)"
            name="sessionTimeout"
            value={settings.sessionTimeout}
            onChange={handleChange}
          />

        </div>

        <div className="mt-8">

          <h3 className="text-lg font-semibold dark:text-white mb-4">
            Password Requirements
          </h3>

          <div className="grid md:grid-cols-2 gap-4">

            <Checkbox
              label="Require Uppercase Letter"
              name="uppercase"
              checked={settings.uppercase}
              onChange={handleChange}
            />

            <Checkbox
              label="Require Lowercase Letter"
              name="lowercase"
              checked={settings.lowercase}
              onChange={handleChange}
            />

            <Checkbox
              label="Require Number"
              name="number"
              checked={settings.number}
              onChange={handleChange}
            />

            <Checkbox
              label="Require Special Character"
              name="special"
              checked={settings.special}
              onChange={handleChange}
            />

          </div>

        </div>

        <div className="mt-8">

          <h3 className="text-lg font-semibold dark:text-white mb-4">
            Authentication
          </h3>

          <div className="grid md:grid-cols-2 gap-4">

            <Checkbox
              label="Enable Two-Factor Authentication"
              name="twoFactor"
              checked={settings.twoFactor}
              onChange={handleChange}
            />

            <Checkbox
              label="Enable Auto Logout"
              name="autoLogout"
              checked={settings.autoLogout}
              onChange={handleChange}
            />

          </div>

        </div>

        <div className="mt-8">

          <label className="block mb-2 font-medium dark:text-white">
            IP Whitelist
          </label>

          <textarea
            rows="4"
            name="ipWhitelist"
            value={settings.ipWhitelist}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
          />

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Enter one IP or CIDR block per line.
          </p>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <Save size={18} />
          Save Security Settings
        </button>

      </div>

    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="block mb-2 font-medium dark:text-white">
      {label}
    </label>

    <input
      {...props}
      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
    />
  </div>
);

const Checkbox = ({ label, ...props }) => (
  <label className="flex items-center gap-3 cursor-pointer dark:text-white">
    <input
      type="checkbox"
      {...props}
      className="w-5 h-5 accent-blue-600"
    />
    {label}
  </label>
);

export default SecuritySettings;