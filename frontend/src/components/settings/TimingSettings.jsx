import { useState } from "react";
import { Save } from "lucide-react";

const TimingSettings = () => {

  const [settings, setSettings] = useState({
    startTime: "09:00",
    endTime: "18:00",
    timezone: "Asia/Kolkata",
    sessionTimeout: "30",
    workingDays: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const toggleDay = (day) => {
    if (settings.workingDays.includes(day)) {
      setSettings({
        ...settings,
        workingDays: settings.workingDays.filter(
          (d) => d !== day
        ),
      });
    } else {
      setSettings({
        ...settings,
        workingDays: [...settings.workingDays, day],
      });
    }
  };

  const handleSave = () => {
    alert("Working Hours API will be integrated later.");
  };

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          Working Hours
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Configure business hours and application timing.
        </p>

      </div>

      {/* Body */}

      <div className="p-8 space-y-8">

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Office Start Time
            </label>

            <input
              type="time"
              name="startTime"
              value={settings.startTime}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Office End Time
            </label>

            <input
              type="time"
              name="endTime"
              value={settings.endTime}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
            />

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Timezone
            </label>

            <select
              name="timezone"
              value={settings.timezone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
            >
              <option>Asia/Kolkata</option>
              <option>UTC</option>
              <option>Europe/London</option>
              <option>America/New_York</option>
            </select>

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Session Timeout (Minutes)
            </label>

            <select
              name="sessionTimeout"
              value={settings.sessionTimeout}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
            >
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="60">60 Minutes</option>
              <option value="120">120 Minutes</option>
            </select>

          </div>

        </div>

        {/* Working Days */}

        <div>

          <label className="block mb-4 font-medium dark:text-white">
            Working Days
          </label>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">

            {days.map((day) => (

              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`rounded-lg border p-3 transition
                  ${
                    settings.workingDays.includes(day)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white dark:bg-[#1A1F2E] border-gray-300 dark:border-gray-700 dark:text-white"
                  }`}
              >
                {day.slice(0, 3)}
              </button>

            ))}

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          <Save size={18} />
          Save Working Hours
        </button>

      </div>

    </div>
  );
};

export default TimingSettings;