import {
  Eye,
  Pencil,
  Trash2,
  Download,
} from "lucide-react";
import { Link } from "react-router-dom";
import { downloadDocument } from "../../api/documentApi";
import { useState } from "react";
import DeleteModal from "./DeleteModal";
import { deleteDocument } from "../../api/documentApi";


const handleDownload = async (id, fileName) => {
  try {

    const response = await downloadDocument(id);

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.download = fileName || "document.pdf";

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);

  } catch (error) {

    console.error(error);

    alert("Unable to download document.");

  }
};



const DocumentTable = ({ documents, loadDocuments, }) => {


  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedDocument, setSelectedDocument] =
      useState(null);

      const handleDelete = async () => {

          try {

              await deleteDocument(
                  selectedDocument.id
              );

              alert("Document deleted successfully.");

              setShowDeleteModal(false);

              loadDocuments();

          }

          catch(error){

              console.log(error);

              alert("Unable to delete document.");

          }

      };

  return (
    <div className="overflow-x-auto bg-white dark:bg-[#252B3B] rounded-xl shadow">

      <table className="w-full">

        <thead className="bg-gray-100 dark:bg-[#1A1F2E] text-gray-800 dark:text-white">

          <tr>

            <th className="p-4 text-left">
              Title
            </th>

            <th className="p-4 text-left">
              File Name
            </th>

            <th className="p-4 text-left">
              Status
            </th>

            <th className="p-4 text-left">
              Pages
            </th>

            <th className="p-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {documents.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="p-10 text-center text-gray-500"
              >
                No Documents Found
              </td>

            </tr>

          ) : (

            documents.map((doc) => (

              <tr
                key={doc.id}
                className="
                  border-t
                  border-gray-200
                  dark:border-gray-700
                  hover:bg-gray-50
                  dark:hover:bg-[#31384B]
                "
              >

                <td className="p-4 font-semibold">

                  {doc.title}

                </td>

                <td className="p-4">

                  {doc.file_name}

                </td>

                <td className="p-4">

                  <span
                    className="
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      bg-yellow-100
                      text-yellow-700
                    "
                  >
                    {doc.status}
                  </span>

                </td>

                <td className="p-4">

                  {doc.page_count}

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() =>
                        handleDownload(doc.id, doc.file_name)
                      }
                      className="text-indigo-600 hover:text-indigo-800"
                      title="Download"
                    >
                      <Download size={18} />
                    </button>

                    <Link
                      to={`/documents/${doc.id}`}
                      className="text-blue-600 hover:text-blue-800"
                      title="View"
                    >
                      <Eye size={18} />
                    </Link>

                    <button
                      className="text-green-600 hover:text-green-800"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* <button
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button> */}

                    <button
                        onClick={()=>{
                            setSelectedDocument(doc);
                            setShowDeleteModal(true);
                        }}
                        className="text-red-600 hover:text-red-800"
                    >
                        <Trash2 size={18}/>
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

      <DeleteModal
        open={showDeleteModal}
        onClose={() =>
          setShowDeleteModal(false)
        }
        onConfirm={handleDelete}
        title={selectedDocument?.title}
      />

    </div>
  );
};

export default DocumentTable;


