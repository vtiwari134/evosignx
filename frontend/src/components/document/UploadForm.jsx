

import { useState, useEffect } from "react";
import { Upload, FileText } from "lucide-react";

const UploadForm = ({
  initialData = {},
  onSubmit,
  isEdit = false,
}) => {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [file, setFile] = useState(null);

  useEffect(() => {

    if (isEdit) {

      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
      });

    }

  }, [initialData, isEdit]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleFileChange = (e) => {

    setFile(e.target.files[0]);

  };

  // const handleSubmit = (e) => {

  //   e.preventDefault();

  //   if (onSubmit) {

  //     onSubmit(formData, file);

  //   }

  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file && !isEdit) {
      alert("Please select a PDF file.");
      return;
    }

    if (onSubmit) {
      await onSubmit(formData, file);
    }
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#252B3B] p-8 rounded-xl shadow space-y-6"
    >

      <div>

        <label className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">

          Title

        </label>

        <input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
          className="w-full 
                     border
                    border-gray-300
                    dark:border-gray-700
                    rounded-lg
                    p-3
                    bg-white
                    dark:bg-[#1A1F2E]
                    text-gray-900
                    dark:text-white
                    placeholder:text-gray-400
                    dark:placeholder:text-gray-500
                    outline-none
          "
        />

      </div>

      <div>

        <label className="block font-semibold mb-2  text-gray-700 dark:text-gray-300">

          Description

        </label>

        <textarea
          rows={4}
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 dark:bg-[#1A1F2E]
                    
                    border-gray-300
                    dark:border-gray-700
                    bg-white
                    text-gray-900
                    dark:text-white
                    placeholder:text-gray-400
                    dark:placeholder:text-gray-500
                    outline-none
          
          
          "
        />

      </div>

      {!isEdit && (

        <>

          <label className="block font-semibold  text-gray-700 dark:text-gray-300">

            Upload PDF

          </label>

          <label
            className="
            border-2
            border-dashed
            border-gray-300
            dark:border-gray-700

            bg-gray-50
            dark:bg-[#1A1F2E]

            text-gray-700
            dark:text-gray-300
            rounded-xl
            h-52
            flex
            flex-col
            items-center
            justify-center
            cursor-pointer
            hover:border-blue-500
            "
          >

            <Upload
              size={45}
              className="text-blue-600"
            />

            <p className="mt-4">

              Click to Upload PDF

            </p>

            <input
              hidden
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
            />

          </label>

        </>

      )}

      {file && (

        <div className="bg-gray-100 dark:bg-[#1A1F2E] text-gray-800 dark:text-gray-300 rounded-lg p-3 flex gap-3">

          <FileText />

          {file.name}

        </div>

      )}

      <button
        className="
        w-full
        bg-blue-600
        hover:bg-blue-700
        text-white
        py-3
        rounded-lg
        "
      >

        {isEdit
          ? "Update Document"
          : "Upload Document"}

      </button>

    </form>

  );

};

export default UploadForm;