import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import UploadForm from "../components/document/UploadForm";
import UploadProgress from "../components/document/UploadProgress";

import { uploadDocument } from "../api/documentApi";

const UploadDocument = () => {

  const navigate = useNavigate();

  const [uploading, setUploading] = useState(false);

  const [progress, setProgress] = useState(0);

  const handleUpload = async (formData, file) => {

    try {

      setUploading(true);

      const payload = new FormData();

      payload.append("file", file);

      payload.append("title", formData.title);

      payload.append(
        "description",
        formData.description
      );

      await uploadDocument(
        payload,
        (event) => {

          const percent = Math.round(
            (event.loaded * 100) /
            event.total
          );

          setProgress(percent);

        }
      );

      alert("Document uploaded successfully.");

      navigate("/documents");

    } catch (error) {

      console.error(error);

      alert("Upload failed.");

    } finally {

      setUploading(false);

    }

  };

  return (

    <DashboardLayout>

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">

          Upload Document

        </h1>

        {uploading && (

          <UploadProgress
            progress={progress}
          />

        )}

        <UploadForm
          onSubmit={handleUpload}
        />

      </div>

    </DashboardLayout>

  );

};

export default UploadDocument;