import { FileText, CheckCircle } from "lucide-react";

const DocumentCard = ({
  document,
  selected,
  onSelect,
}) => {
  return (
    <div
      onClick={() => onSelect(document)}
      className={`
        cursor-pointer
        rounded-xl
        border-2
        transition-all
        duration-300
        p-5

        ${
          selected
            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-200 dark:border-gray-700 hover:border-blue-400"
        }

        bg-white
        dark:bg-[#252B3B]
      `}
    >
      <div className="flex justify-between">

        <div className="flex gap-4">

          <div
            className="
              w-12
              h-12
              rounded-lg
              bg-blue-100
              flex
              items-center
              justify-center
            "
          >
            <FileText className="text-blue-600" />
          </div>

          <div>

            <h3 className="font-semibold text-gray-900 dark:text-white">

              {document.title}

            </h3>

            <p className="text-sm text-gray-500">

              {document.file_name}

            </p>

            <div className="flex gap-2 mt-3">

              <span
                className="
                  text-xs
                  px-2
                  py-1
                  rounded-full
                  bg-yellow-100
                  text-yellow-700
                "
              >
                {document.status}
              </span>

              <span
                className="
                  text-xs
                  px-2
                  py-1
                  rounded-full
                  bg-gray-100
                  dark:bg-[#31384B]
                "
              >
                {document.page_count} Pages
              </span>

            </div>

          </div>

        </div>

        {selected && (

          <CheckCircle
            className="text-blue-600"
          />

        )}

      </div>

    </div>
  );
};

export default DocumentCard;