import { FileSearch } from "lucide-react";

const DocumentEmptyState = () => {

  return (

    <div className="py-20 text-center">

      <FileSearch
        size={50}
        className="mx-auto text-gray-400"
      />

      <h2
        className="
          mt-4
          text-xl
          font-semibold
          dark:text-white
        "
      >
        No Documents Found
      </h2>

      <p className="text-gray-500 mt-2">

        Upload a document before creating a workflow.

      </p>

    </div>

  );

};

export default DocumentEmptyState;