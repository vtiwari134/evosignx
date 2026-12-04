const DeleteModal = ({
    open,
    onClose,
    onConfirm,
    title,
}) => {

    if(!open) return null;

    return(

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white dark:bg-[#252B3B] rounded-xl w-[420px] p-6">

                <h2 className="text-xl font-semibold mb-4">

                    Delete Document

                </h2>

                <p className="text-gray-500">

                    Are you sure you want to delete

                    <span className="font-semibold">

                        {" "} {title}

                    </span>

                    ?

                </p>

                <div className="flex justify-end gap-3 mt-8">

                    <button
                        onClick={onClose}
                        className="px-5 py-2 rounded-lg border"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-5 py-2 rounded-lg bg-red-600 text-white"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteModal;