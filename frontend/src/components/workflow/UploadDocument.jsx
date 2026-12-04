import { Upload } from "lucide-react";
import { useRef, useState } from "react";

const UploadDocument = () => {
  const fileRef = useRef();

  const [fileName, setFileName] =
    useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="mt-10">

      <div
        className="
        border-2
        border-dashed
        border-gray-300
        rounded-3xl
        bg-white
        dark:bg-[#252B3B]
        p-6
        md:p-12
        "
      >
        <div
          className="
          flex
          flex-col
          items-center
          justify-center
          text-center
          "
        >
          <div
            className="
            w-24
            h-24
            bg-blue-50
            rounded-2xl
            flex
            items-center
            justify-center
            "
          >
            <Upload
              size={42}
              className="text-blue-600"
            />
          </div>

          <h2
            className="
            text-2xl
            md:text-4xl
            font-bold
            mt-8
            dark:text-white
            "
          >
            Drag and drop your document here
          </h2>

          <p
            className="
            text-gray-500
            mt-4
            max-w-xl
            "
          >
            Support PDF, DOCX and JPG files
            up to 25MB for secure electronic
            signing.
          </p>

          {fileName && (
            <div className="mt-4 text-green-600 font-medium">
              Selected: {fileName}
            </div>
          )}

          <input
            ref={fileRef}
            type="file"
            hidden
            onChange={handleFile}
          />

          <button
            onClick={() =>
              fileRef.current.click()
            }
            className="
            mt-8
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-8
            py-4
            rounded-xl
            shadow-lg
            "
          >
            Choose File
          </button>
        </div>
      </div>

      <div
        className="
        flex
        justify-center
        lg:justify-end
        mt-8
        "
      >
        <button
          className="
          w-full
          lg:w-auto
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-10
          py-4
          rounded-xl
          shadow-lg
          "
        >
          Next: Add Signatories
        </button>
      </div>

    </div>
  );
};

export default UploadDocument;