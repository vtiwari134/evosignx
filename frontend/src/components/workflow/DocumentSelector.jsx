import { useEffect, useMemo, useState } from "react";

import { getDocuments } from "../../api/documentApi";

import DocumentSearch from "./DocumentSearch";
import DocumentCard from "./DocumentCard";
import DocumentEmptyState from "./DocumentEmptyState";

const DocumentSelector = ({
  selectedDocument,
  setSelectedDocument,
}) => {

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {

    loadDocuments();

  }, []);

  const loadDocuments = async () => {

    try {

      const response = await getDocuments();

      console.log("Workflow Documents:", response);

      setDocuments(response.data || []);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  const filteredDocuments = useMemo(() => {

    return documents.filter((document) => {

      const title =
        document.title?.toLowerCase() || "";

      const fileName =
        document.file_name?.toLowerCase() || "";

      return (
        title.includes(search.toLowerCase()) ||
        fileName.includes(search.toLowerCase())
      );

    });

  }, [documents, search]);

  if (loading) {

    return (

      <div className="py-20 text-center">

        Loading Documents...

      </div>

    );

  }

  return (

    <div className="space-y-6">

      <div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">

          Select Document

        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">

          Choose an uploaded document for this workflow.

        </p>

      </div>

      <DocumentSearch
        search={search}
        setSearch={setSearch}
      />

      {filteredDocuments.length === 0 ? (

        <DocumentEmptyState />

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {filteredDocuments.map((document) => (

            <DocumentCard
              key={document.id}
              document={document}
              selected={
                selectedDocument?.id === document.id
              }
              onSelect={setSelectedDocument}
            />

          ))}

        </div>

      )}

    </div>

  );

};

export default DocumentSelector;