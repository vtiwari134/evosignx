import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import TrackingInfo from "../components/tracking/TrackingInfo";
import TrackingProgress from "../components/tracking/TrackingProgress";
import TrackingTimeline from "../components/tracking/TrackingTimeline";

const TrackingDetails = () => {

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                <BackButton />

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                        Tracking Details

                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mt-2">

                        Monitor the signing progress of this document.

                    </p>

                </div>

                <TrackingInfo />

                <div className="mt-8">

                    <TrackingProgress />

                </div>

                <div className="mt-8">

                    <TrackingTimeline />

                </div>

            </div>

        </DashboardLayout>

    );

};

export default TrackingDetails;