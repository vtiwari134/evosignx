import { useParams } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";
import UploadForm from "../components/document/UploadForm";
import documentMock from "../mock/documentMock";
import BackButton from "../components/common/BackButton";


const EditDocument = () => {

  const { id } = useParams();

  const document = documentMock.find(
    (doc) => doc.id === Number(id)
  );

  const handleUpdate = (formData) => {

    console.log("Updated");

    console.log(formData);

    alert(
      "Update API will be connected once backend is fixed."
    );

  };

  return (

    <DashboardLayout>

      <div className="max-w-4xl mx-auto">

        <BackButton />

        <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">

          Edit Document

        </h1>

        <UploadForm
          initialData={document}
          onSubmit={handleUpdate}
          isEdit={true}
        />

      </div>

    </DashboardLayout>

  );

};

export default EditDocument;