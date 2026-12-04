const WorkflowStats = ({ workflows }) => {

    const total = workflows.length;

    const draft = workflows.filter(
        (workflow) => workflow.status === "DRAFT"
    ).length;

    const active = workflows.filter(
        (workflow) => workflow.status === "ACTIVE"
    ).length;

    const completed = workflows.filter(
        (workflow) => workflow.status === "COMPLETED"
    ).length;

    const cancelled = workflows.filter(
        (workflow) => workflow.status === "CANCELLED"
    ).length;

    const cards = [

        {
            title: "Total Workflows",
            value: total,
            color: "text-blue-600",
        },

        {
            title: "Draft",
            value: draft,
            color: "text-yellow-600",
        },

        {
            title: "Active",
            value: active,
            color: "text-green-600",
        },

        {
            title: "Completed",
            value: completed,
            color: "text-indigo-600",
        },

        {
            title: "Cancelled",
            value: cancelled,
            color: "text-red-600",
        },

    ];

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 mb-6">

            {cards.map((card, index) => (

                <div
                    key={index}
                    className="
                        bg-white
                        dark:bg-[#252B3B]
                        border
                        border-gray-200
                        dark:border-gray-700
                        rounded-xl
                        p-5
                    "
                >

                    <p className="text-sm text-gray-500 dark:text-gray-400">

                        {card.title}

                    </p>

                    <h2
                        className={`mt-3 text-3xl font-bold ${card.color}`}
                    >

                        {card.value}

                    </h2>

                </div>

            ))}

        </div>

    );

};

export default WorkflowStats;