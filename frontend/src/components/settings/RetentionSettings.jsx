import { useState } from "react";
import { Save, Archive, FileCheck, ShieldCheck } from "lucide-react";

const RetentionSettings = () => {

  const [settings, setSettings] = useState({
    documentRetention: "365",
    auditRetention: "1825",
    workflowRetention: "730",
    backupFrequency: "Daily",
    exportFormat: "PDF",
    autoArchive: true,
    autoDelete: false,
    compliance: "ISO 27001",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Retention Settings API will be integrated later.");
  };

  return (

    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          Audit & Retention
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Configure document lifecycle, audit retention and compliance policies.
        </p>

      </div>

      {/* Body */}

      <div className="p-8 space-y-8">

        <div className="grid md:grid-cols-2 gap-6">

          <Input
            label="Document Retention (Days)"
            name="documentRetention"
            value={settings.documentRetention}
            onChange={handleChange}
          />

          <Input
            label="Audit Log Retention (Days)"
            name="auditRetention"
            value={settings.auditRetention}
            onChange={handleChange}
          />

          <Input
            label="Workflow Retention (Days)"
            name="workflowRetention"
            value={settings.workflowRetention}
            onChange={handleChange}
          />

          <Select
            label="Backup Frequency"
            name="backupFrequency"
            value={settings.backupFrequency}
            onChange={handleChange}
            options={[
              "Daily",
              "Weekly",
              "Monthly",
            ]}
          />

          <Select
            label="Export Format"
            name="exportFormat"
            value={settings.exportFormat}
            onChange={handleChange}
            options={[
              "PDF",
              "CSV",
              "Excel",
            ]}
          />

          <Select
            label="Compliance"
            name="compliance"
            value={settings.compliance}
            onChange={handleChange}
            options={[
              "ISO 27001",
              "SOC 2",
              "GDPR",
              "HIPAA",
            ]}
          />

        </div>

        {/* Switches */}

        <div className="space-y-4">

          <Toggle
            label="Automatically Archive Completed Workflows"
            name="autoArchive"
            checked={settings.autoArchive}
            onChange={handleChange}
          />

          <Toggle
            label="Automatically Delete Expired Documents"
            name="autoDelete"
            checked={settings.autoDelete}
            onChange={handleChange}
          />

        </div>

        {/* Summary */}

        <div className="grid md:grid-cols-3 gap-6">

          <InfoCard
            icon={<Archive className="text-blue-600" size={28} />}
            title="Document Policy"
            value="365 Days"
          />

          <InfoCard
            icon={<FileCheck className="text-green-600" size={28} />}
            title="Audit Policy"
            value="5 Years"
          />

          <InfoCard
            icon={<ShieldCheck className="text-purple-600" size={28} />}
            title="Compliance"
            value={settings.compliance}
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

          Save Retention Policy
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
      className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
    />

  </div>

);

const Select = ({ label, options, ...props }) => (

  <div>

    <label className="block mb-2 font-medium dark:text-white">
      {label}
    </label>

    <select
      {...props}
      className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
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

const Toggle = ({ label, ...props }) => (

  <label className="flex items-center gap-3 dark:text-white cursor-pointer">

    <input
      type="checkbox"
      {...props}
      className="w-5 h-5 accent-blue-600"
    />

    {label}

  </label>

);

const InfoCard = ({ icon, title, value }) => (

  <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1A1F2E] p-5">

    {icon}

    <h3 className="mt-4 text-gray-500 dark:text-gray-400">
      {title}
    </h3>

    <p className="mt-2 text-xl font-bold dark:text-white">
      {value}
    </p>

  </div>

);

export default RetentionSettings;