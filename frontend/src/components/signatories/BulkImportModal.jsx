import { useState } from "react";
import toast from "react-hot-toast";

import { parseCSV } from "../../utils/csvParser";
import { bulkImportSignatories } from "../../api/signatoryApi";
import BulkImportPreview from "./BulkImportPreview";

const BulkImportModal = ({ onClose, onSuccess }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.name.endsWith(".csv")) {
      toast.error("Please upload a CSV file.");
      return;
    }

    try {
      const data = await parseCSV(file);

      const cleaned = data.map((row) => ({
        email: row.email?.trim(),
        name: row.name?.trim(),
        signatory_type:
          row.signatory_type?.trim() || "INTERNAL",
        phone: row.phone?.trim(),
        company: row.company?.trim(),
      }));

      setRows(cleaned);
      setFileName(file.name);

      toast.success(
        `${cleaned.length} signatories loaded`
      );
    } catch (err) {
      console.log(err);
      toast.error("Unable to parse CSV.");
    }
  };

  const handleImport = async () => {
    if (!rows.length) {
      toast.error("Upload a CSV first.");
      return;
    }

    try {
      setLoading(true);

      console.log("Bulk Payload:", rows);

      await bulkImportSignatories(rows);

      toast.success(
        "Signatories imported successfully."
      );

      onSuccess();

      onClose();
    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
          "Bulk import failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
fixed
inset-0
bg-black/50
flex
items-center
justify-center
z-50
p-4
"
    >
      <div
        className="
bg-white
dark:bg-[#252B3B]
rounded-xl
shadow-xl
w-full
max-w-4xl
"
      >
        {/* Header */}

        <div
          className="
border-b
border-gray-200
dark:border-gray-700
p-6
"
        >
          <h2 className="text-2xl font-bold dark:text-white">
            Bulk Import Signatories
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Upload a CSV containing your signatories.
          </p>
        </div>

        {/* Body */}

        <div className="p-6 space-y-6">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="
block
w-full
border
border-gray-300
dark:border-gray-700
rounded-lg
p-3
dark:text-white
"
          />

          {fileName && (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Selected File:
              <strong> {fileName}</strong>
            </div>
          )}

          {rows.length > 0 && (
            <BulkImportPreview rows={rows} />
          )}
        </div>

        {/* Footer */}

        <div
          className="
flex
justify-end
gap-4
border-t
border-gray-200
dark:border-gray-700
p-6
"
        >
          <button
            onClick={onClose}
            className="
px-6
py-3
rounded-lg
border
dark:text-white
"
          >
            Cancel
          </button>

          <button
            onClick={handleImport}
            disabled={loading}
            className="
bg-blue-600
hover:bg-blue-700
text-white
px-6
py-3
rounded-lg
disabled:opacity-50
"
          >
            {loading
              ? "Importing..."
              : `Import ${rows.length} Signatories`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkImportModal;