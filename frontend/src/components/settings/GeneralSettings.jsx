import { Save } from "lucide-react";
import { useState } from "react";

const GeneralSettings = () => {

  const [settings, setSettings] = useState({
    applicationName: "eSign Enterprise",
    organizationName: "Alpha Corporation",
    timezone: "Asia/Kolkata",
    language: "English",
    dateFormat: "DD/MM/YYYY",
    currency: "INR",
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("General Settings API will be integrated later.");
  };

  return (

    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="border-b border-gray-200 dark:border-gray-700 px-8 py-6">

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          General Settings
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Configure general application preferences.
        </p>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 gap-6">

          {/* Application */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Application Name
            </label>

            <input
              type="text"
              name="applicationName"
              value={settings.applicationName}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          {/* Organization */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Organization Name
            </label>

            <input
              type="text"
              name="organizationName"
              value={settings.organizationName}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          {/* Timezone */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Timezone
            </label>

            <select
              name="timezone"
              value={settings.timezone}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            >

              <option>Asia/Kolkata</option>
              <option>UTC</option>
              <option>America/New_York</option>
              <option>Europe/London</option>

            </select>

          </div>

          {/* Language */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Language
            </label>

            <select
              name="language"
              value={settings.language}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            >

              <option>English</option>
              <option>Hindi</option>

            </select>

          </div>

          {/* Date */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Date Format
            </label>

            <select
              name="dateFormat"
              value={settings.dateFormat}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            >

              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>

            </select>

          </div>

          {/* Currency */}

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Currency
            </label>

            <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            >

              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>

            </select>

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >

          <Save size={18} />

          Save Changes

        </button>

      </div>

    </div>

  );

};

export default GeneralSettings;