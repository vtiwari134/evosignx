import {
    CheckCircle,
    Clock,
    FileText,
} from "lucide-react";

const timeline = [

    {
        title: "Workflow Created",
        date: "29 Jun 2026 10:30 AM",
        icon: FileText,
        color: "text-blue-600",
    },

    {
        title: "HR Signed",
        date: "29 Jun 2026 11:45 AM",
        icon: CheckCircle,
        color: "text-green-600",
    },

    {
        title: "CEO Pending",
        date: "Waiting...",
        icon: Clock,
        color: "text-yellow-500",
    },

];

const TrackingTimeline = () => {

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

            <h2 className="text-2xl font-semibold dark:text-white mb-8">

                Timeline

            </h2>

            <div className="space-y-8">

                {timeline.map((item, index) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={index}
                            className="flex gap-5"
                        >

                            <div className="flex flex-col items-center">

                                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-[#1A1F2E] flex items-center justify-center">

                                    <Icon
                                        size={22}
                                        className={item.color}
                                    />

                                </div>

                                {index !== timeline.length - 1 && (

                                    <div className="w-1 flex-1 bg-gray-300 dark:bg-gray-700 mt-2"></div>

                                )}

                            </div>

                            <div>

                                <h3 className="font-semibold text-lg dark:text-white">

                                    {item.title}

                                </h3>

                                <p className="text-gray-500 dark:text-gray-400 mt-1">

                                    {item.date}

                                </p>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

};

export default TrackingTimeline;