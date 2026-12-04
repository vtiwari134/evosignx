const TrackingProgress = () => {

    const percentage = 67;

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-semibold dark:text-white">

                    Signing Progress

                </h2>

                <span className="text-2xl font-bold text-blue-600">

                    {percentage}%

                </span>

            </div>

            <div className="w-full h-4 rounded-full bg-gray-200 dark:bg-gray-700">

                <div
                    style={{ width: `${percentage}%` }}
                    className="h-4 rounded-full bg-blue-600"
                />

            </div>

            <div className="grid grid-cols-3 gap-6 mt-8 text-center">

                <div>

                    <h3 className="text-3xl font-bold text-green-600">

                        2

                    </h3>

                    <p className="dark:text-gray-300">

                        Completed

                    </p>

                </div>

                <div>

                    <h3 className="text-3xl font-bold text-yellow-500">

                        1

                    </h3>

                    <p className="dark:text-gray-300">

                        Pending

                    </p>

                </div>

                <div>

                    <h3 className="text-3xl font-bold text-gray-500">

                        0

                    </h3>

                    <p className="dark:text-gray-300">

                        Rejected

                    </p>

                </div>

            </div>

        </div>

    );

};

export default TrackingProgress;