const TrackingInfo = () => {

    const tracking = {

        document: "Employment Agreement.pdf",

        workflow: "Employment Workflow",

        owner: "Abhinav Singh",

        created: "29 Jun 2026",

        currentSigner: "HR Manager",

        status: "In Progress",

    };

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

            <h2 className="text-2xl font-semibold dark:text-white mb-6">

                Document Information

            </h2>

            <div className="grid md:grid-cols-2 gap-8">

                <Info
                    title="Document"
                    value={tracking.document}
                />

                <Info
                    title="Workflow"
                    value={tracking.workflow}
                />

                <Info
                    title="Owner"
                    value={tracking.owner}
                />

                <Info
                    title="Created"
                    value={tracking.created}
                />

                <Info
                    title="Current Signer"
                    value={tracking.currentSigner}
                />

                <div>

                    <p className="text-gray-500 dark:text-gray-400">

                        Status

                    </p>

                    <span className="inline-block mt-2 px-4 py-1 rounded-full bg-blue-100 text-blue-700">

                        {tracking.status}

                    </span>

                </div>

            </div>

        </div>

    );

};

const Info = ({ title, value }) => (

    <div>

        <p className="text-gray-500 dark:text-gray-400">

            {title}

        </p>

        <h3 className="mt-1 text-lg font-semibold dark:text-white">

            {value}

        </h3>

    </div>

);

export default TrackingInfo;