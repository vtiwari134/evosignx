
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import { getDocument } from "../api/documentApi";

const DocumentDetails = () => {

  const { id } = useParams();

  const [document, setDocument] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadDocument();

  }, []);

//   const loadDocument = async () => {

//     try {

//       const response =
//         await getDocument(id);

//       setDocument(response.data);

//     }

//     catch (error) {

//       console.log(error);

//     }

//     finally {

//       setLoading(false);

//     }

//   };

    const loadDocument = async () => {
        try {

            const response = await getDocument(id);

            console.log("Document Details Response:", response);

            setDocument(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }
        };

  if (loading) {

    return (
      <DashboardLayout>

        <div className="p-10">

          Loading...

        </div>

      </DashboardLayout>
    );

  }

  return (

    <DashboardLayout>

      <div className="max-w-5xl mx-auto space-y-6">

        <BackButton />

        <div>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                Document Details

            </h1>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
            View complete document information.
            </p>

        </div>

        

        <div
            className="
            bg-white
            dark:bg-[#252B3B]
            rounded-xl
            shadow
            border
            border-gray-200
            dark:border-gray-700
            p-8
            "
            >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Title
                </p>

                <h2 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                    {document.title}
                </h2>

                </div>

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    File Name
                </p>

                <h2 className="mt-2 text-gray-900 dark:text-white">
                    {document.file_name}
                </h2>

                </div>

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Status
                </p>

                <span
                    className="
                    mt-2
                    inline-block
                    px-3
                    py-1
                    rounded-full
                    bg-yellow-100
                    text-yellow-700
                    dark:bg-yellow-900/30
                    dark:text-yellow-300
                "
                >
                    {document.status}
                </span>

                </div>

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Pages
                </p>

                <h2 className="mt-2 text-gray-900 dark:text-white">
                    {document.page_count}
                </h2>

                </div>

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Created At
                </p>

                <h2 className="mt-2 text-gray-900 dark:text-white">
                    {document.created_at || "-"}
                </h2>

                </div>

                <div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Updated At
                </p>

                <h2 className="mt-2 text-gray-900 dark:text-white">
                    {document.updated_at || "-"}
                </h2>

                </div>

            </div>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default DocumentDetails;