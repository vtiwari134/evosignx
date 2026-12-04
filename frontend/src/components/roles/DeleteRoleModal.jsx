const DeleteRoleModal = ({
    open,
    role,
    onClose,
    onConfirm
}) => {

    if (!open) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-96">

                <h2 className="text-xl font-bold mb-3">
                    Delete Role
                </h2>

                <p className="mb-6">

                    Are you sure you want to delete

                    <span className="font-semibold">
                        {" "}
                        {role?.name}
                    </span>

                    ?

                </p>

                <div className="flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        className="px-4 py-2 border rounded"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteRoleModal;