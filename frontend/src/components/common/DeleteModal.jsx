const DeleteModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  loading = false,
}) => {

  if (!isOpen) return null;

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/50
      flex
      items-center
      justify-center
      z-50
      "
    >

      <div
        className="
        bg-white
        dark:bg-[#252B3B]
        rounded-xl
        shadow-lg
        w-full
        max-w-md
        p-6
        "
      >

        <h2 className="text-2xl font-bold">

          {title}

        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-300">

          {message}

        </p>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onCancel}
            className="
            px-5
            py-2
            rounded-lg
            border
            "
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={onConfirm}
            className="
            bg-red-600
            hover:bg-red-700
            text-white
            px-5
            py-2
            rounded-lg
            "
          >
            {
              loading
                ? "Deleting..."
                : "Delete"
            }

          </button>

        </div>

      </div>

    </div>

  );

};

export default DeleteModal;