const WorkflowReview = ({
    selectedDocument,
    selectedSignatories,
    settings,
}) => {

    return (

        <div className="space-y-8">

            <div>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">

                    Review Workflow

                </h2>

                <p className="text-gray-500 dark:text-gray-400 mt-2">

                    Please verify everything before creating the workflow.

                </p>

            </div>

            {/* Document */}

            <div className="bg-white dark:bg-[#1A1F2E] rounded-xl border dark:border-gray-700 p-6">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Selected Document

                </h3>

                <div className="space-y-2">

                    <p className="dark:text-white">

                        <span className="font-medium">
                            Title :
                        </span>{" "}

                        {selectedDocument?.title || "-"}

                    </p>

                    <p className="text-gray-500">

                        File :

                        {" "}

                        {selectedDocument?.file_name || "-"}

                    </p>

                </div>

            </div>

            {/* Signatories */}

            <div className="bg-white dark:bg-[#1A1F2E] rounded-xl border dark:border-gray-700 p-6">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Signatories

                </h3>

                <div className="space-y-3">

                    {selectedSignatories.length > 0 ? (

                        selectedSignatories.map((signatory) => (

                            <div
                                key={signatory.id}
                                className="flex justify-between items-center border-b dark:border-gray-700 pb-3"
                            >

                                <div>

                                    <p className="font-medium dark:text-white">

                                        {signatory.name}

                                    </p>

                                    <p className="text-sm text-gray-500">

                                        {signatory.email}

                                    </p>

                                </div>

                                <span
                                    className="
                                        px-3
                                        py-1
                                        rounded-full
                                        bg-blue-100
                                        text-blue-700
                                        text-xs
                                    "
                                >

                                    {signatory.signatory_type}

                                </span>

                            </div>

                        ))

                    ) : (

                        <p className="text-gray-500">

                            No Signatories Selected

                        </p>

                    )}

                </div>

            </div>

            {/* Settings */}

            <div className="bg-white dark:bg-[#1A1F2E] rounded-xl border dark:border-gray-700 p-6">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Workflow Settings

                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>

                        <p className="text-gray-500">

                            Workflow Name

                        </p>

                        <p className="dark:text-white">

                            {settings.workflowName || "-"}

                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">

                            Expiry

                        </p>

                        <p className="dark:text-white">

                            {settings.expiryDays} Days

                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">

                            Reminder

                        </p>

                        <p className="dark:text-white">

                            Every {settings.reminderDays} Days

                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">

                            OTP

                        </p>

                        <p className="dark:text-white">

                            {settings.otpRequired
                                ? "Enabled"
                                : "Disabled"}

                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">

                            Email Notification

                        </p>

                        <p className="dark:text-white">

                            {settings.emailNotification
                                ? "Enabled"
                                : "Disabled"}

                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500">

                            SMS Notification

                        </p>

                        <p className="dark:text-white">

                            {settings.smsNotification
                                ? "Enabled"
                                : "Disabled"}

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default WorkflowReview;