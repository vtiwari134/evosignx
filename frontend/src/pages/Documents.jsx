import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import DocumentTable from "../components/document/DocumentTable";

import { getDocuments } from "../api/documentApi";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);

      const response = await getDocuments();

      // console.log("Documents API:", response);

      console.log(response.data);
      console.table(response.data);

      // Handle different response structures
      // const docs =
      //   response?.data?.items ||
      //   response?.data ||
      //   response?.items ||
      //   [];

      // setDocuments(docs);
      setDocuments(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDocuments = documents.filter((doc) =>
    (doc.title || doc.file_name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Documents
          </h1>

          <Link
            to="/documents/upload"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            Upload Document
          </Link>
        </div>

        <input
          type="text"
          placeholder="Search document..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            p-3
            rounded-lg
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-[#252B3B]
            text-gray-900
            dark:text-white
            outline-none
          "
        />

        {loading ? (
          <div className="bg-white dark:bg-[#252B3B] rounded-xl p-10 text-center">
            Loading documents...
          </div>
        ) : (
          <DocumentTable documents={filteredDocuments} 
                        loadDocuments={loadDocuments}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default Documents;